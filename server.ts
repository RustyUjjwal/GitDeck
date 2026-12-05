import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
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

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

function parseGitHubContributionsHtml(html: string): {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  weeklyBars: number[];
} {
  // Parse total contributions headline e.g. "121 contributions in the last year"
  let totalContributions = 0;
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  if (totalMatch) {
    totalContributions = parseInt(totalMatch[1].replace(/,/g, ''), 10) || 0;
  }

  // Parse tooltips mapping cell id -> exact count
  const tooltipCounts = new Map<string, number>();
  const tooltipRe = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let ttMatch: RegExpExecArray | null;
  while ((ttMatch = tooltipRe.exec(html)) !== null) {
    const cellId = ttMatch[1];
    const text = ttMatch[2].trim();
    const numMatch = text.match(/(\d+)\s+contribution/i);
    tooltipCounts.set(cellId, numMatch ? parseInt(numMatch[1], 10) : 0);
  }

  // Parse contribution calendar cells (<td ... data-date="YYYY-MM-DD" ... data-level="0..4" ... id="...">)
  const days: ContributionDay[] = [];
  const tdRe = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRe.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch) continue;

    const date = dateMatch[1];
    const level = levelMatch ? parseInt(levelMatch[1], 10) : 0;
    let count = 0;
    if (idMatch && tooltipCounts.has(idMatch[1])) {
      count = tooltipCounts.get(idMatch[1]) ?? 0;
    } else {
      // Fallback approximate count from intensity level if tooltip format varies
      count = level === 0 ? 0 : level === 1 ? 1 : level === 2 ? 3 : level === 3 ? 6 : 10;
    }
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  if (totalContributions === 0 && days.length > 0) {
    totalContributions = days.reduce((sum, d) => sum + d.count, 0);
  }

  // Compute longest streak & current streak
  let longestStreak = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0 || day.level > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    // Allow today to be 0 if yesterday had contributions
    let idx = days.length - 1;
    if (days[idx].count === 0 && days[idx].level === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && (days[idx].count > 0 || days[idx].level > 0)) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  // Group into 52 weekly buckets (7 days each from the end)
  const weeklyBars: number[] = [];
  if (days.length > 0) {
    const recentDays = days.slice(-364);
    const padCount = Math.max(0, 364 - recentDays.length);
    const padded: number[] = [
      ...Array(padCount).fill(0),
      ...recentDays.map((d) => d.count),
    ];
    for (let w = 0; w < 52; w++) {
      let sum = 0;
      for (let d = 0; d < 7; d++) {
        sum += padded[w * 7 + d] || 0;
      }
      weeklyBars.push(sum);
    }
  }

  return {
    totalContributions,
    currentStreak,
    longestStreak,
    weeklyBars: weeklyBars.length === 52 ? weeklyBars : Array(52).fill(0),
  };
}

async function fetchAvatarAsDataUri(avatarUrl: string, username?: string): Promise<string> {
  const candidates: string[] = [];
  if (avatarUrl) {
    try {
      const url = new URL(avatarUrl);
      if (url.hostname.endsWith('githubusercontent.com') || url.hostname === 'github.com') {
        url.searchParams.set('s', '200');
        candidates.push(url.toString());
      }
    } catch {
      // ignore invalid URL
    }
  }
  if (username) {
    candidates.push(`https://github.com/${encodeURIComponent(username)}.png?size=200`);
  }

  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, {
        redirect: 'follow',
        headers: { 'User-Agent': 'mixtape-readme-studio' },
      });
      if (!res.ok) continue;
      const contentType = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
      if (!contentType.startsWith('image/')) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 0) {
        return `data:${contentType};base64,${buf.toString('base64')}`;
      }
    } catch {
      // try next candidate
    }
  }
  return '';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/github/:username', async (req, res) => {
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
      const [userRes, reposRes, contribRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`,
          { headers }
        ),
        fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
          headers: { 'User-Agent': 'mixtape-readme-studio' },
        }).catch(() => null),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`,
          { headers }
        ).catch(() => null),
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

      const user = (await userRes.json()) as {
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
      };

      const rawRepos = reposRes.ok
        ? ((await reposRes.json()) as Array<{
            name: string;
            description?: string | null;
            stargazers_count: number;
            language?: string | null;
            fork: boolean;
            html_url: string;
            pushed_at?: string;
            size?: number;
          }>)
        : [];

      // Exclude the profile README repo itself and forks when picking featured tracks
      const ownRepos = rawRepos.filter(
        (r) => !r.fork && r.name.toLowerCase() !== user.login.toLowerCase()
      );
      const sourceRepos = ownRepos.length > 0 ? ownRepos : rawRepos;

      const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

      // Sort by stars desc, then recently pushed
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

      // Aggregate genres (languages) weighted by repo count + size
      const langWeights = new Map<string, number>();
      for (const r of sourceRepos) {
        if (!r.language) continue;
        const weight = Math.max(1, Math.round(Math.sqrt(Math.max(1, r.size || 1))));
        langWeights.set(r.language, (langWeights.get(r.language) || 0) + weight);
      }

      const sortedLangs = [...langWeights.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      const totalLangWeight = sortedLangs.reduce((s, [, w]) => s + w, 0) || 1;
      const genres = sortedLangs.map(([name, w]) => ({
        name,
        percent: Math.max(1, Math.round((w / totalLangWeight) * 100)),
        color: LANGUAGE_COLORS[name] || '#64748b',
      }));

      // Parse contributions HTML if available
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

      // Extract real recent commits & PR activity from public GitHub events
      const recentCommits: string[] = [];
      let prEventCount = 0;

      if (eventsRes && eventsRes.ok) {
        try {
          const events = (await eventsRes.json()) as Array<{
            type?: string;
            repo?: { name?: string };
            payload?: {
              commits?: Array<{ message?: string }>;
              pull_request?: { title?: string };
              action?: string;
            };
          }>;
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

      // Supplement with recently pushed repositories if public push events are sparse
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

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mixtape README Studio running on http://localhost:${PORT}`);
  });
}

startServer();
