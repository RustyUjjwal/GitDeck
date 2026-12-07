import { LANGUAGE_COLOR_MAP } from '../../src/config/languageColors.ts';
import { fetchAvatarAsDataUri } from './avatar.ts';
import { InMemoryTtlCache } from './cache.ts';
import { parseGitHubContributionsHtml, type ParsedContributions } from './contributions.ts';
import { fetchGitHubGraphQLStats } from './graphql.ts';

const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const GITHUB_FETCH_TIMEOUT_MS = 8000;
const EMPTY_WEEKLY_BARS = Array<number>(52).fill(0);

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

export type ContributionsSource = 'graphql' | 'html' | 'unavailable';

export interface SyncProfileResult {
  status: number;
  body: Record<string, unknown>;
  cached?: boolean;
  retryAfterSeconds?: number;
}

export interface SyncProfileOptions {
  bypassCache?: boolean;
}

interface RateLimitInspection {
  isRateLimit: boolean;
  retryAfterSeconds?: number;
  detailMessage?: string;
}

const syncProfileCache = new InMemoryTtlCache<SyncProfileResult>({
  ttlMs: 5 * 60_000,
  maxEntries: 250,
});

export function clearGitHubSyncCache(): void {
  syncProfileCache.clear();
}

function normalizeGitHubToken(token?: string): string {
  const cleaned = (token || '').trim();
  if (!cleaned || /^your[_-]/i.test(cleaned) || cleaned === 'MY_GITHUB_TOKEN') {
    return '';
  }
  return cleaned;
}

async function inspectRateLimitResponse(res: Response): Promise<RateLimitInspection> {
  const remaining = res.headers?.get('x-ratelimit-remaining');
  const resetHeader = res.headers?.get('x-ratelimit-reset');
  const retryAfterHeader = res.headers?.get('retry-after');

  let message = '';
  try {
    const body = (await res.clone().json()) as { message?: unknown };
    if (typeof body?.message === 'string') {
      message = body.message;
    }
  } catch {
    // Response may not be JSON
  }

  const isRateLimit =
    res.status === 429 ||
    remaining === '0' ||
    Boolean(retryAfterHeader) ||
    /rate limit/i.test(message);

  let retryAfterSeconds: number | undefined;
  if (retryAfterHeader) {
    const parsed = parseInt(retryAfterHeader, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      retryAfterSeconds = parsed;
    }
  } else if (resetHeader) {
    const resetEpochSec = parseInt(resetHeader, 10);
    if (Number.isFinite(resetEpochSec)) {
      const diff = Math.ceil(resetEpochSec - Date.now() / 1000);
      if (diff > 0) retryAfterSeconds = diff;
    }
  }

  return {
    isRateLimit,
    retryAfterSeconds,
    detailMessage: message || undefined,
  };
}

function formatRateLimitError(retryAfterSeconds?: number): string {
  if (retryAfterSeconds && retryAfterSeconds > 0) {
    const minutes = Math.max(1, Math.ceil(retryAfterSeconds / 60));
    return `GitHub API rate limit reached. Try again in about ${minutes} minute${minutes === 1 ? '' : 's'} or edit fields manually.`;
  }
  return 'GitHub API rate limit reached. Try again in a few minutes or edit fields manually.';
}

async function fetchUncachedGitHubProfile(
  username: string,
  token: string
): Promise<SyncProfileResult> {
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
    const fetchCoreBundle = (useToken: boolean) => {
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
        fetch(`https://api.github.com/users/${encoded}/events/public?per_page=30`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
        }).catch(() => null),
        useToken && token
          ? fetchGitHubGraphQLStats(username, token, GITHUB_FETCH_TIMEOUT_MS)
          : Promise.resolve(null),
      ]);
    };

    let usedToken = Boolean(token);
    let [userRes, reposRes, eventsRes, graphqlStats] = await fetchCoreBundle(usedToken);

    // If a configured token is invalid/expired (401) or denied due to token scopes/SSO (non-rate-limit 403),
    // automatically roll back to GitHub's public unauthenticated API.
    if (usedToken && (userRes.status === 401 || userRes.status === 403)) {
      const shouldRollback =
        userRes.status === 401 || !(await inspectRateLimitResponse(userRes)).isRateLimit;
      if (shouldRollback) {
        usedToken = false;
        [userRes, reposRes, eventsRes, graphqlStats] = await fetchCoreBundle(false);
      }
    }

    if (userRes.status === 404) {
      return {
        status: 404,
        body: { error: `GitHub user "@${username}" was not found.` },
      };
    }

    if (userRes.status === 403 || userRes.status === 429) {
      const inspection = await inspectRateLimitResponse(userRes);
      if (inspection.isRateLimit) {
        return {
          status: 429,
          retryAfterSeconds: inspection.retryAfterSeconds,
          body: {
            error: formatRateLimitError(inspection.retryAfterSeconds),
          },
        };
      }
      return {
        status: 403,
        body: {
          error:
            'GitHub denied access to this profile (HTTP 403). Check permissions or edit fields manually.',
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

    // Contributions: prefer official GraphQL API when a token is active; otherwise fall back to
    // best-effort HTML parsing. Never fabricate synthetic stats if both fail.
    let contributions: ParsedContributions = {
      available: false,
      totalContributions: 0,
      currentStreak: 0,
      longestStreak: 0,
      weeklyBars: [...EMPTY_WEEKLY_BARS],
    };
    let contributionsSource: ContributionsSource = 'unavailable';

    if (graphqlStats?.contributions.available) {
      contributions = graphqlStats.contributions;
      contributionsSource = 'graphql';
    } else {
      const contribRes = await fetch(`https://github.com/users/${encoded}/contributions`, {
        headers: { 'User-Agent': 'gitdeck' },
        signal: AbortSignal.timeout(GITHUB_FETCH_TIMEOUT_MS),
      }).catch(() => null);

      if (contribRes && contribRes.ok) {
        const html = await contribRes.text();
        const parsed = parseGitHubContributionsHtml(html);
        if (parsed.available) {
          contributions = parsed;
          contributionsSource = 'html';
        }
      }
    }

    const recentCommits: string[] = [];
    let prEventCount = 0;
    const eventsAvailable = Boolean(eventsRes && eventsRes.ok);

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

    const pullRequestsAvailable = graphqlStats?.pullRequests !== null && graphqlStats?.pullRequests !== undefined
      ? true
      : eventsAvailable;
    const pullRequests =
      typeof graphqlStats?.pullRequests === 'number'
        ? graphqlStats.pullRequests
        : prEventCount;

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
        pullRequests,
        pullRequestsAvailable,
        recentCommits,
        avatarDataUri,
        tracks,
        genres,
        contributionsAvailable: contributions.available,
        contributionsSource,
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

/**
 * Runtime-agnostic GitHub profile sync service used by Express (`server/github/syncRoute.ts`).
 * Includes bounded TTL caching + in-flight deduplication, GraphQL-first contributions when a token is
 * present, accurate 403 vs 429 error classification, and honest unavailable flags instead of fake data.
 */
export async function fetchSyncedGitHubProfile(
  rawUsername: string,
  githubToken?: string,
  options: SyncProfileOptions = {}
): Promise<SyncProfileResult> {
  const username = (rawUsername || '').trim();
  if (!GITHUB_USERNAME_RE.test(username)) {
    return {
      status: 400,
      body: { error: 'Please enter a valid GitHub username.' },
    };
  }

  const token = normalizeGitHubToken(githubToken);
  if (options.bypassCache) {
    return fetchUncachedGitHubProfile(username, token);
  }

  const cacheKey = `${username.toLowerCase()}:${token ? 'auth' : 'pub'}`;
  const { value, cached } = await syncProfileCache.getOrFetch(
    cacheKey,
    () => fetchUncachedGitHubProfile(username, token),
    (res) => res.status === 200
  );

  return {
    ...value,
    cached,
  };
}
