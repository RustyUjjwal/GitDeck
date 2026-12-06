import { LANGUAGE_COLOR_MAP } from '../../src/config/languageColors.ts';
import { fetchAvatarAsDataUri } from './avatar.ts';
import { parseGitHubContributionsHtml } from './contributions.ts';

const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const GITHUB_FETCH_TIMEOUT_MS = 8000;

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

export interface SyncProfileResult {
  status: number;
  body: Record<string, unknown>;
}

function normalizeGitHubToken(token?: string): string {
  const cleaned = (token || '').trim();
  if (!cleaned || /^your[_-]/i.test(cleaned) || cleaned === 'MY_GITHUB_TOKEN') {
    return '';
  }
  return cleaned;
}

/**
 * Runtime-agnostic GitHub profile sync service shared by both
 * Express (`server/github/syncRoute.ts`) and Netlify Functions (`netlify/functions/github-sync.ts`).
 * Works with or without a GITHUB_TOKEN, automatically falling back to public unauthenticated requests.
 */
export async function fetchSyncedGitHubProfile(
  rawUsername: string,
  githubToken?: string
): Promise<SyncProfileResult> {
  const username = (rawUsername || '').trim();
  if (!GITHUB_USERNAME_RE.test(username)) {
    return {
      status: 400,
      body: { error: 'Please enter a valid GitHub username.' },
    };
  }

  const token = normalizeGitHubToken(githubToken);
  const buildApiHeaders = (useToken: boolean): Record<string, string> => {
    const base: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'gitdeck',
    };
    if (useToken && token) {
      base.Authorization = `Bearer ${token}`;
    }
    return base;
  };

  try {
    const encoded = encodeURIComponent(username);
    const fetchBundle = (useToken: boolean) => {
      const apiHeaders = buildApiHeaders(useToken);
      return Promise.all([
        fetch(`https://api.github.com/users/${encoded}`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        }),
        fetch(`https://api.github.com/users/${encoded}/repos?sort=updated&per_page=100&type=owner`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        }),
        fetch(`https://github.com/users/${encoded}/contributions`, {
          headers: { 'User-Agent': 'gitdeck' },
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        }).catch(() => null),
        fetch(`https://api.github.com/users/${encoded}/events/public?per_page=30`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        }).catch(() => null),
      ]);
    };

    let [userRes, reposRes, contribRes, eventsRes] = await fetchBundle(Boolean(token));

    // If a configured token is invalid or expired (401), automatically roll back to public API
    if (token && userRes.status === 401) {
      [userRes, reposRes, contribRes, eventsRes] = await fetchBundle(false);
    }

    if (userRes.status === 404) {
      return {
        status: 404,
        body: { error: `GitHub user "@${username}" was not found.` },
      };
    }
    if (userRes.status === 403 || userRes.status === 429) {
      return {
        status: 429,
        body: {
          error:
            'GitHub API rate limit reached. Try again in a few minutes or edit fields manually.',
        },
      };
    }
    if (!userRes.ok) {
      return {
        status: 502,
        body: { error: 'Could not fetch profile from GitHub right now.' },
      };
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
      languageColor: LANGUAGE_COLOR_MAP[r.language || ''] || '#8b949e',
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
      color: LANGUAGE_COLOR_MAP[name] || '#64748b',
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

    return {
      status: 200,
      body: {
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
      },
    };
  } catch (err) {
    console.error('GitHub sync error:', err);
    return {
      status: 500,
      body: { error: 'Unexpected error while syncing GitHub profile.' },
    };
  }
}
