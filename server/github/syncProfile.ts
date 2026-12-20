import { LANGUAGE_COLOR_MAP } from '../../src/config/languageColors.ts';
import { fetchAvatarAsDataUri } from './avatar.ts';
import { InMemoryTtlCache } from './cache.ts';
import { parseGitHubContributionsHtml, type ParsedContributions } from './contributions.ts';
import { fetchGitHubGraphQLStats, type GraphQLPinnedTrack } from './graphql.ts';

export const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
export const GITHUB_FETCH_TIMEOUT_MS = 8000;
const EMPTY_WEEKLY_BARS = Array<number>(52).fill(0);

interface GitHubUserResponse {
  login: string;
  name?: string | null;
  bio?: string | null;
  location?: string | null;
  company?: string | null;
  blog?: string | null;
  twitter_username?: string | null;
  email?: string | null;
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

export interface SyncedTrack {
  id: string;
  name: string;
  description: string;
  stars: number;
  language: string;
  languageColor: string;
  url: string;
}

export interface SyncedGenre {
  name: string;
  percent: number;
  color: string;
}

export interface PublicProfileFields {
  displayName: string;
  bio: string;
  location: string;
  role: string;
  website: string;
  twitter: string;
  linkedin: string;
  email: string;
}

export interface SyncedProfilePayload {
  username: string;
  displayName: string;
  bio: string;
  location: string;
  role: string;
  website: string;
  twitter: string;
  linkedin: string;
  email: string;
  followers: number;
  repoCount: number;
  totalStars: number;
  yearsActive: number;
  pullRequests: number;
  pullRequestsAvailable: boolean;
  recentCommits: string[];
  avatarDataUri: string;
  tracks: SyncedTrack[];
  genres: SyncedGenre[];
  contributionsAvailable: boolean;
  contributionsSource: ContributionsSource;
  contributions: ParsedContributions;
}

export interface SyncProfileMeta {
  /** Lowercased repo name -> star count across all fetched repos & pinned repos. */
  repoStars: Record<string, number>;
  /** True when pullRequests came from exact GraphQL totalCount rather than recent public events. */
  usedGraphQLPullRequests: boolean;
  /** Exact non-fallback public profile values returned by GitHub REST/GraphQL APIs. */
  publicProfile: PublicProfileFields;
}

export interface SyncProfileResult {
  status: number;
  body: SyncedProfilePayload | { error: string };
  cached?: boolean;
  retryAfterSeconds?: number;
  meta?: SyncProfileMeta;
}

export interface SyncProfileOptions {
  bypassCache?: boolean;
  /** Whether to query GitHub GraphQL when a token is provided (defaults to true). */
  useGraphQL?: boolean;
  /** Whether to request and prioritize pinned repos via GraphQL (defaults to false). */
  includePinnedRepos?: boolean;
  /** Whether to fetch and base64-encode the user's avatar (defaults to true). */
  fetchAvatar?: boolean;
  /** Custom User-Agent header for upstream GitHub API requests. */
  userAgent?: string;
  /** Per-request fetch timeout in milliseconds (defaults to 8000). */
  timeoutMs?: number;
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

export function normalizeGitHubToken(token?: string): string {
  const cleaned = (token || '').trim();
  if (!cleaned || /^your[_-]/i.test(cleaned) || cleaned === 'MY_GITHUB_TOKEN') {
    return '';
  }
  return cleaned;
}

function isTimeoutError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = 'name' in err ? String((err as { name?: unknown }).name) : '';
  return name === 'TimeoutError' || name === 'AbortError';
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

function buildTracksAndGenres(
  login: string,
  rawRepos: GitHubRepoResponse[],
  pinnedRepos: GraphQLPinnedTrack[],
  prioritizePinned: boolean
): {
  tracks: SyncedTrack[];
  genres: SyncedGenre[];
  totalStars: number;
  repoStars: Record<string, number>;
} {
  const validRepos = rawRepos.filter(
    (r): r is GitHubRepoResponse => Boolean(r && typeof r === 'object' && typeof r.name === 'string' && r.name)
  );
  const ownRepos = validRepos.filter(
    (r) => !r.fork && r.name.toLowerCase() !== login.toLowerCase()
  );
  const sourceRepos = ownRepos.length > 0 ? ownRepos : validRepos;
  const totalStars = validRepos.reduce(
    (sum, r) => sum + (Number.isFinite(r.stargazers_count) ? Math.max(0, r.stargazers_count) : 0),
    0
  );

  const sortedRepos = [...sourceRepos].sort((a, b) => {
    const bStars = Number.isFinite(b.stargazers_count) ? b.stargazers_count : 0;
    const aStars = Number.isFinite(a.stargazers_count) ? a.stargazers_count : 0;
    if (bStars !== aStars) {
      return bStars - aStars;
    }
    return (b.pushed_at || '').localeCompare(a.pushed_at || '');
  });

  const topTracks: SyncedTrack[] = sortedRepos.slice(0, 8).map((r, idx) => ({
    id: `track-${idx + 1}`,
    name: r.name,
    description: r.description || `${r.language || 'Code'} repository by @${login}`,
    stars: r.stargazers_count || 0,
    language: r.language || 'Other',
    languageColor: LANGUAGE_COLOR_MAP[r.language || ''] || '#8b949e',
    url: r.html_url,
  }));

  let tracks = topTracks;
  if (prioritizePinned && pinnedRepos.length > 0) {
    const seen = new Set(pinnedRepos.map((t) => t.name.toLowerCase()));
    const combined: SyncedTrack[] = [...pinnedRepos];
    for (const track of topTracks) {
      if (combined.length >= 8) break;
      if (!seen.has(track.name.toLowerCase())) {
        seen.add(track.name.toLowerCase());
        combined.push(track);
      }
    }
    tracks = combined.map((t, idx) => ({ ...t, id: `track-${idx + 1}` }));
  }

  const repoStars: Record<string, number> = {};
  for (const r of validRepos) {
    repoStars[r.name.toLowerCase()] = Number.isFinite(r.stargazers_count)
      ? Math.max(0, r.stargazers_count)
      : 0;
  }
  for (const p of pinnedRepos) {
    repoStars[p.name.toLowerCase()] = Number.isFinite(p.stars) ? Math.max(0, p.stars) : 0;
  }

  const langWeights = new Map<string, number>();
  for (const r of sourceRepos) {
    if (!r.language) continue;
    const weight = Math.max(1, Math.round(Math.sqrt(Math.max(1, r.size || 1))));
    langWeights.set(r.language, (langWeights.get(r.language) || 0) + weight);
  }

  const sortedLangs = [...langWeights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const totalLangWeight = sortedLangs.reduce((s, [, w]) => s + w, 0) || 1;
  const genres: SyncedGenre[] = sortedLangs.map(([name, w]) => ({
    name,
    percent: Math.max(1, Math.round((w / totalLangWeight) * 100)),
    color: LANGUAGE_COLOR_MAP[name] || '#64748b',
  }));

  return { tracks, genres, totalStars, repoStars };
}

async function parsePublicEvents(eventsRes: Response | null): Promise<{
  recentCommits: string[];
  prEventCount: number;
  eventsAvailable: boolean;
}> {
  const recentCommits: string[] = [];
  let prEventCount = 0;
  const eventsAvailable = Boolean(eventsRes && eventsRes.ok);

  if (!eventsRes || !eventsRes.ok) {
    return { recentCommits, prEventCount, eventsAvailable };
  }

  try {
    const events = (await eventsRes.json()) as GitHubEventResponse[];
    if (Array.isArray(events)) {
      for (const ev of events) {
        if (!ev || typeof ev !== 'object') continue;
        const fullRepo = ev.repo?.name || '';
        const shortRepo = fullRepo.includes('/')
          ? fullRepo.split('/').pop() || fullRepo
          : fullRepo;
        if (ev.type === 'PushEvent' && Array.isArray(ev.payload?.commits)) {
          for (const c of ev.payload.commits) {
            if (!c || typeof c !== 'object') continue;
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

  return { recentCommits, prEventCount, eventsAvailable };
}

async function fetchUncachedGitHubProfile(
  username: string,
  token: string,
  options: SyncProfileOptions
): Promise<SyncProfileResult> {
  const timeoutMs = options.timeoutMs ?? GITHUB_FETCH_TIMEOUT_MS;
  const userAgent = options.userAgent || 'gitdeck';
  const useGraphQL = options.useGraphQL !== false;
  const includePinnedRepos = Boolean(options.includePinnedRepos);
  const shouldFetchAvatar = options.fetchAvatar !== false;

  const buildApiHeaders = (useToken: boolean): Record<string, string> => {
    const base: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': userAgent,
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
          signal: AbortSignal.timeout(timeoutMs),
        }),
        fetch(`https://api.github.com/users/${encoded}/repos?sort=updated&per_page=100&type=owner`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(timeoutMs),
        }),
        fetch(`https://api.github.com/users/${encoded}/events/public?per_page=30`, {
          headers: apiHeaders,
          signal: AbortSignal.timeout(timeoutMs),
        }).catch(() => null),
        useToken && token && useGraphQL
          ? fetchGitHubGraphQLStats(username, token, {
              timeoutMs,
              includePinnedRepos,
              userAgent,
            })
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
        body: {
          error: `Could not fetch profile from GitHub right now (HTTP ${userRes.status}).`,
        },
      };
    }

    const user = (await userRes.json()) as GitHubUserResponse;
    let rawRepos: GitHubRepoResponse[] = [];
    if (reposRes.ok) {
      try {
        const parsedRepos: unknown = await reposRes.json();
        if (Array.isArray(parsedRepos)) {
          rawRepos = parsedRepos as GitHubRepoResponse[];
        }
      } catch {
        rawRepos = [];
      }
    }

    const { tracks, genres, totalStars, repoStars } = buildTracksAndGenres(
      user.login,
      rawRepos,
      graphqlStats?.pinnedRepos ?? [],
      includePinnedRepos
    );

    // Contributions: prefer official GraphQL API when active; otherwise fall back to strict
    // HTML parsing (no guessed counts). Never fabricate synthetic stats if both fail.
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
        headers: { 'User-Agent': userAgent },
        signal: AbortSignal.timeout(timeoutMs),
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

    const { recentCommits, prEventCount, eventsAvailable } = await parsePublicEvents(eventsRes);

    const usedGraphQLPullRequests =
      graphqlStats?.pullRequests !== null && graphqlStats?.pullRequests !== undefined;
    const pullRequestsAvailable = usedGraphQLPullRequests || eventsAvailable;
    const pullRequests =
      typeof graphqlStats?.pullRequests === 'number'
        ? graphqlStats.pullRequests
        : prEventCount;

    const avatarDataUri = shouldFetchAvatar
      ? await fetchAvatarAsDataUri(graphqlStats?.avatarUrl || user.avatar_url || '', user.login)
      : '';
    const createdYear = new Date(user.created_at).getFullYear();
    const yearsOnGithub = Number.isFinite(createdYear)
      ? Math.max(1, new Date().getFullYear() - createdYear)
      : 1;

    const rawDisplayName = (user.name || '').trim();
    const rawBio = (user.bio || '').trim();
    const rawLocation = (user.location || '').trim();
    const rawCompany = (user.company || '').trim().replace(/^@/, '').trim();
    const rawStatus = (graphqlStats?.statusMessage || '').trim();
    const rawRole = rawCompany || rawStatus;
    const rawBlog = (user.blog || '').trim();
    const compactBlog = rawBlog.replace(/[\x00-\x20\x7f]+/g, '');
    const hasUnsafeBlogScheme = /^(?:javascript|vbscript|data|file):/i.test(compactBlog);
    const rawWebsite =
      rawBlog && !hasUnsafeBlogScheme
        ? /^https?:\/\//i.test(rawBlog)
          ? rawBlog
          : /^[a-z][a-z0-9+.-]*:/i.test(compactBlog)
            ? ''
            : `https://${rawBlog}`
        : '';
    const rawTwitterHandle = (user.twitter_username || '').trim().replace(/^@/, '');
    const rawTwitter = rawTwitterHandle
      ? `@${rawTwitterHandle}`
      : (graphqlStats?.twitter || '').trim();
    const rawLinkedin = (graphqlStats?.linkedin || '').trim();
    const rawEmail = (user.email || '').trim();

    const publicProfile: PublicProfileFields = {
      displayName: rawDisplayName,
      bio: rawBio,
      location: rawLocation,
      role: rawRole,
      website: rawWebsite,
      twitter: rawTwitter,
      linkedin: rawLinkedin,
      email: rawEmail,
    };

    const topLang = genres[0]?.name || 'Software';
    const defaultBio =
      rawBio ||
      `${topLang} developer.${tracks[0] ? ` Working on ${tracks[0].name} right now.` : ''}`;

    return {
      status: 200,
      body: {
        username: user.login,
        displayName: rawDisplayName || user.login,
        bio: defaultBio,
        location: rawLocation || 'Earth',
        role: rawRole || 'Developer',
        website: rawWebsite,
        twitter: rawTwitter,
        linkedin: rawLinkedin,
        email: rawEmail,
        followers:
          typeof graphqlStats?.followers === 'number' && Number.isFinite(graphqlStats.followers)
            ? Math.max(0, Math.round(graphqlStats.followers))
            : Number.isFinite(user.followers)
              ? Math.max(0, Math.round(user.followers))
              : 0,
        repoCount: Number.isFinite(user.public_repos)
          ? Math.max(0, Math.round(user.public_repos))
          : 0,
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
      meta: {
        repoStars,
        usedGraphQLPullRequests,
        publicProfile,
      },
    };
  } catch (err) {
    if (isTimeoutError(err)) {
      return {
        status: 504,
        body: {
          error: `GitHub API request timed out after ${Math.round(timeoutMs / 1000)}s. Please try again later.`,
        },
      };
    }
    console.error('GitHub sync error:', err);
    return {
      status: 500,
      body: { error: 'Unexpected error while syncing GitHub profile.' },
    };
  }
}

/**
 * Shared GitHub profile sync service used by both Express (`server/github/syncRoute.ts`)
 * and the standalone GitHub Actions updater (`scripts/github-action-entry.ts`).
 *
 * Includes per-request fetch timeouts, bounded TTL caching + in-flight deduplication,
 * GraphQL-first contributions & pinned repos, accurate 403/429/504 error classification,
 * and honest unavailable flags instead of guessed or synthetic data.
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
    return fetchUncachedGitHubProfile(username, token, options);
  }

  const avatarFlag = options.fetchAvatar === false ? 'noav' : 'av';
  const cacheKey = `${username.toLowerCase()}:${token ? 'auth' : 'pub'}:${options.includePinnedRepos ? 'pin' : 'std'}:${avatarFlag}`;
  const { value, cached } = await syncProfileCache.getOrFetch(
    cacheKey,
    () => fetchUncachedGitHubProfile(username, token, options),
    (res) => res.status === 200
  );

  return {
    ...value,
    cached,
  };
}
