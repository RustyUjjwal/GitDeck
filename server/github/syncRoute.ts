import { Router } from 'express';
import { fetchAvatarAsDataUri } from './avatar.ts';
import { parseGitHubContributionsHtml } from './contributions.ts';

const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  MATLAB: '#e16737',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Java: '#b07219',
  Python: '#3572a5',
  Rust: '#dea584',
  Go: '#00add8',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Shell: '#89e051',
  Dart: '#00b4ab',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  SCSS: '#c6538c',
  Jupyter: '#da5b0b',
  'Jupyter Notebook': '#da5b0b',
};

interface GitHubUserResponse {
  login: string;
  name?: string | null;
  bio?: string | null;
  location?: string | null;
  company?: string | null;
  blog?: string | null;
  avatar_url?: string;
  followers: number;
  public_repos: number;
  created_at: string;
}

interface GitHubRepoResponse {
  name: string;
  description?: string | null;
  stargazers_count: number;
  language?: string | null;
  fork: boolean;
  html_url: string;
  pushed_at?: string;
  size?: number;
}

interface GitHubEventResponse {
  type?: string;
  repo?: { name?: string };
  payload?: {
    commits?: Array<{ message?: string }>;
    pull_request?: { title?: string };
  };
}

export const githubSyncRouter = Router();

githubSyncRouter.get('/:username', async (req, res) => {
  const username = (req.params.username || '').trim();
  if (!GITHUB_USERNAME_RE.test(username)) {
    res.status(400).json({ error: 'Please enter a valid GitHub username.' });
    return;
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'mixtape-readme-studio',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const encoded = encodeURIComponent(username);
    const [userRes, reposRes, contribRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encoded}`, { headers }),
      fetch(`https://api.github.com/users/${encoded}/repos?sort=updated&per_page=100&type=owner`, {
        headers,
      }),
      fetch(`https://github.com/users/${encoded}/contributions`, {
        headers: { 'User-Agent': 'mixtape-readme-studio' },
      }).catch(() => null),
      fetch(`https://api.github.com/users/${encoded}/events/public?per_page=30`, {
        headers,
      }).catch(() => null),
    ]);

    if (userRes.status === 404) {
      res.status(404).json({ error: `GitHub user "@${username}" was not found.` });
      return;
    }
    if (userRes.status === 403 || userRes.status === 429) {
      res.status(429).json({
        error: 'GitHub API rate limit reached. Try again in a few minutes or edit fields manually.',
      });
      return;
    }
    if (!userRes.ok) {
      res.status(502).json({ error: 'Could not fetch profile from GitHub right now.' });
      return;
    }

    const user = (await userRes.json()) as GitHubUserResponse;
    const rawRepos = reposRes.ok ? ((await reposRes.json()) as GitHubRepoResponse[]) : [];

    const ownRepos = rawRepos.filter(
      (r) => !r.fork && r.name.toLowerCase() !== user.login.toLowerCase()
    );
    const sourceRepos = ownRepos.length > 0 ? ownRepos : rawRepos;
    const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const sortedRepos = [...sourceRepos].sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return (b.pushed_at || '').localeCompare(a.pushed_at || '');
    });

    const tracks = sortedRepos.slice(0, 8).map((r, idx) => ({
      id: `track-${idx + 1}`,
      name: r.name,
      description: r.description || `${r.language || 'Code'} repository by @${user.login}`,
      stars: r.stargazers_count || 0,
      language: r.language || 'Other',
      languageColor: LANGUAGE_COLORS[r.language || ''] || '#8b949e',
      url: r.html_url,
    }));

    const langWeights = new Map<string, number>();
    for (const r of sourceRepos) {
      if (!r.language) continue;
      const weight = Math.max(1, Math.round(Math.sqrt(Math.max(1, r.size || 1))));
      langWeights.set(r.language, (langWeights.get(r.language) || 0) + weight);
    }

    const sortedLangs = [...langWeights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const totalLangWeight = sortedLangs.reduce((s, [, w]) => s + w, 0) || 1;
    const genres = sortedLangs.map(([name, w]) => ({
      name,
      percent: Math.max(1, Math.round((w / totalLangWeight) * 100)),
      color: LANGUAGE_COLORS[name] || '#64748b',
    }));

    let contributions = {
      totalContributions: Math.max(24, totalStars * 12 + sourceRepos.length * 10),
      currentStreak: 0,
      longestStreak: 4,
      weeklyBars: Array.from({ length: 52 }, (_, i) => ((i * 7 + 3) % 9) * (i % 3 === 0 ? 2 : 1)),
    };

    if (contribRes && contribRes.ok) {
      const html = await contribRes.text();
      const parsed = parseGitHubContributionsHtml(html);
      if (parsed.totalContributions > 0 || parsed.weeklyBars.some((v) => v > 0)) {
        contributions = parsed;
      }
    }

    const recentCommits: string[] = [];
    let prEventCount = 0;

    if (eventsRes && eventsRes.ok) {
      try {
        const events = (await eventsRes.json()) as GitHubEventResponse[];
        if (Array.isArray(events)) {
          for (const ev of events) {
            const fullRepo = ev.repo?.name || '';
            const shortRepo = fullRepo.includes('/')
              ? fullRepo.split('/').pop() || fullRepo
              : fullRepo;
            if (ev.type === 'PushEvent' && Array.isArray(ev.payload?.commits)) {
              for (const c of ev.payload.commits) {
                const firstLine = (c.message || '').split('\n')[0].trim();
                if (!firstLine) continue;
                const entry = shortRepo ? `${shortRepo}: ${firstLine}` : firstLine;
                if (!recentCommits.includes(entry)) {
                  recentCommits.push(entry);
                }
                if (recentCommits.length >= 10) break;
              }
            } else if (ev.type === 'PullRequestEvent') {
              prEventCount += 1;
              const title = (ev.payload?.pull_request?.title || '').trim();
              if (title && recentCommits.length < 10) {
                const entry = shortRepo ? `${shortRepo}: pr: ${title}` : `pr: ${title}`;
                if (!recentCommits.includes(entry)) {
                  recentCommits.push(entry);
                }
              }
            }
            if (recentCommits.length >= 10) break;
          }
        }
      } catch {
        // Ignore malformed event payloads
      }
    }

    if (recentCommits.length < 6) {
      const pushedSorted = [...sourceRepos]
        .sort((a, b) => (b.pushed_at || '').localeCompare(a.pushed_at || ''))
        .slice(0, 8);
      const verbs = ['feat', 'fix', 'chore', 'refactor', 'docs', 'perf'];
      pushedSorted.forEach((r, idx) => {
        if (recentCommits.length >= 8) return;
        const verb = verbs[idx % verbs.length];
        const desc = (r.description || `update ${r.language || 'core'} modules`)
          .toLowerCase()
          .slice(0, 42);
        const entry = `${r.name}: ${verb}: ${desc}`;
        if (!recentCommits.includes(entry)) {
          recentCommits.push(entry);
        }
      });
    }

    const estimatedPRs =
      prEventCount > 0
        ? Math.max(prEventCount, Math.round(contributions.totalContributions * 0.08))
        : Math.max(0, Math.round(contributions.totalContributions * 0.06));

    const avatarDataUri = await fetchAvatarAsDataUri(user.avatar_url || '', user.login);
    const createdYear = new Date(user.created_at).getFullYear();
    const yearsOnGithub = Math.max(1, new Date().getFullYear() - createdYear);

    const topLang = genres[0]?.name || 'Software';
    const defaultBio =
      user.bio ||
      `${topLang} developer.${tracks[0] ? ` Working on ${tracks[0].name} right now.` : ''}`;

    res.json({
      username: user.login,
      displayName: user.name || user.login,
      bio: defaultBio,
      location: user.location || 'Earth',
      role: user.company ? user.company.replace(/^@/, '') : 'Developer',
      website: user.blog
        ? user.blog.startsWith('http')
          ? user.blog
          : `https://${user.blog}`
        : '',
      followers: user.followers,
      repoCount: user.public_repos,
      totalStars,
      yearsActive: yearsOnGithub,
      pullRequests: estimatedPRs,
      recentCommits,
      avatarDataUri,
      tracks,
      genres:
        genres.length > 0
          ? genres
          : [{ name: 'TypeScript', percent: 100, color: '#3178c6' }],
      contributions,
    });
  } catch (err) {
    console.error('GitHub sync error:', err);
    res.status(500).json({ error: 'Unexpected error while syncing GitHub profile.' });
  }
});
