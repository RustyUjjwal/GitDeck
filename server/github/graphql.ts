import { LANGUAGE_COLOR_MAP } from '../../src/config/languageColors.ts';
import type { ParsedContributions } from './contributions.ts';

const GITHUB_GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const GITHUB_GRAPHQL_TIMEOUT_MS = 8000;

interface GraphQLContributionDay {
  contributionCount: number;
  date: string;
}

interface GraphQLPinnedRepoNode {
  name?: string;
  description?: string | null;
  stargazerCount?: number;
  url?: string;
  primaryLanguage?: {
    name?: string | null;
    color?: string | null;
  } | null;
}

interface GraphQLSocialAccountNode {
  provider?: string | null;
  url?: string | null;
}

interface GraphQLContributionsPayload {
  data?: {
    user?: {
      avatarUrl?: string;
      status?: { message?: string | null } | null;
      socialAccounts?: {
        nodes?: Array<GraphQLSocialAccountNode | null>;
      } | null;
      followers?: { totalCount?: number };
      pullRequests?: { totalCount?: number };
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number;
          weeks?: Array<{
            contributionDays?: GraphQLContributionDay[];
          }>;
        };
      };
      pinnedItems?: {
        nodes?: Array<GraphQLPinnedRepoNode | null>;
      };
    } | null;
  };
  errors?: Array<{ message?: string; type?: string }>;
}

export interface GraphQLPinnedTrack {
  id: string;
  name: string;
  description: string;
  stars: number;
  language: string;
  languageColor: string;
  url: string;
}

export interface GraphQLProfileStats {
  avatarUrl?: string;
  statusMessage?: string;
  linkedin?: string;
  twitter?: string;
  followers?: number;
  contributions: ParsedContributions;
  pullRequests: number | null;
  pinnedRepos: GraphQLPinnedTrack[];
}

export interface GraphQLFetchOptions {
  timeoutMs?: number;
  includePinnedRepos?: boolean;
  userAgent?: string;
}

const CORE_CONTRIBUTIONS_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      avatarUrl
      status {
        message
      }
      socialAccounts(first: 10) {
        nodes {
          provider
          url
        }
      }
      followers {
        totalCount
      }
      pullRequests(states: [OPEN, MERGED, CLOSED]) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

const CONTRIBUTIONS_AND_PINNED_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      avatarUrl
      status {
        message
      }
      socialAccounts(first: 10) {
        nodes {
          provider
          url
        }
      }
      followers {
        totalCount
      }
      pullRequests(states: [OPEN, MERGED, CLOSED]) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            stargazerCount
            url
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  }
`;

export function computeStreaksFromContributionDays(
  days: ReadonlyArray<{ count: number }>
): { currentStreak: number; longestStreak: number } {
  let longestStreak = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    let idx = days.length - 1;
    // Allow today to still be 0 without breaking yesterday's active streak
    if (days[idx].count === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  return { currentStreak, longestStreak };
}

/**
 * Fetches official GitHub contribution calendar, total PR count, and optional pinned repositories
 * via the GitHub GraphQL API with an explicit fetch timeout.
 * Returns null if the request fails so callers can fall back cleanly.
 */
export async function fetchGitHubGraphQLStats(
  username: string,
  token: string,
  optionsOrTimeout: number | GraphQLFetchOptions = GITHUB_GRAPHQL_TIMEOUT_MS
): Promise<GraphQLProfileStats | null> {
  if (!token) return null;

  const opts: GraphQLFetchOptions =
    typeof optionsOrTimeout === 'number'
      ? { timeoutMs: optionsOrTimeout }
      : optionsOrTimeout;
  const timeoutMs = opts.timeoutMs ?? GITHUB_GRAPHQL_TIMEOUT_MS;
  const includePinnedRepos = Boolean(opts.includePinnedRepos);
  const userAgent = opts.userAgent || 'gitdeck';

  try {
    const res = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': userAgent,
      },
      body: JSON.stringify({
        query: includePinnedRepos ? CONTRIBUTIONS_AND_PINNED_QUERY : CORE_CONTRIBUTIONS_QUERY,
        variables: { login: username },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json()) as GraphQLContributionsPayload;
    const gqlUser = json?.data?.user;
    if (!gqlUser) {
      return null;
    }

    const calendar = gqlUser.contributionsCollection?.contributionCalendar;
    const allDays: Array<{ date: string; count: number }> = [];
    const rawWeeklyTotals: number[] = [];

    if (calendar && Array.isArray(calendar.weeks)) {
      for (const week of calendar.weeks) {
        const days = Array.isArray(week.contributionDays) ? week.contributionDays : [];
        let weekTotal = 0;
        for (const day of days) {
          const count = Number.isFinite(day.contributionCount)
            ? Math.max(0, Math.round(day.contributionCount))
            : 0;
          allDays.push({ date: day.date || '', count });
          weekTotal += count;
        }
        rawWeeklyTotals.push(weekTotal);
      }
    }

    const contributionsAvailable = allDays.length > 0;
    allDays.sort((a, b) => a.date.localeCompare(b.date));
    const streaks = contributionsAvailable
      ? computeStreaksFromContributionDays(allDays)
      : { currentStreak: 0, longestStreak: 0 };
    const weeklyBars = contributionsAvailable
      ? rawWeeklyTotals.length >= 52
        ? rawWeeklyTotals.slice(rawWeeklyTotals.length - 52)
        : [...Array<number>(52 - rawWeeklyTotals.length).fill(0), ...rawWeeklyTotals]
      : Array<number>(52).fill(0);

    const totalContributions = contributionsAvailable
      ? typeof calendar?.totalContributions === 'number' &&
        Number.isFinite(calendar.totalContributions)
        ? Math.max(0, Math.round(calendar.totalContributions))
        : allDays.reduce((sum, d) => sum + d.count, 0)
      : 0;

    const pullRequests =
      typeof gqlUser.pullRequests?.totalCount === 'number' &&
      Number.isFinite(gqlUser.pullRequests.totalCount)
        ? Math.max(0, Math.round(gqlUser.pullRequests.totalCount))
        : null;

    const pinnedNodes = (gqlUser.pinnedItems?.nodes ?? []).filter(
      (n): n is GraphQLPinnedRepoNode => Boolean(n && n.name)
    );
    const pinnedRepos: GraphQLPinnedTrack[] = pinnedNodes.map((node, idx) => {
      const lang = node.primaryLanguage?.name || 'Other';
      return {
        id: `track-pin-${idx + 1}`,
        name: node.name || 'repo',
        description: node.description || `${lang} repository by @${username}`,
        stars: node.stargazerCount || 0,
        language: lang,
        languageColor: node.primaryLanguage?.color || LANGUAGE_COLOR_MAP[lang] || '#8b949e',
        url: node.url || `https://github.com/${username}/${node.name}`,
      };
    });

    const followers =
      typeof gqlUser.followers?.totalCount === 'number' &&
      Number.isFinite(gqlUser.followers.totalCount)
        ? Math.max(0, Math.round(gqlUser.followers.totalCount))
        : undefined;

    const statusMessage = (gqlUser.status?.message || '').trim() || undefined;
    const socialNodes = (gqlUser.socialAccounts?.nodes ?? []).filter(
      (n): n is GraphQLSocialAccountNode => Boolean(n && typeof n.url === 'string' && n.url.trim())
    );
    let linkedin: string | undefined;
    let twitter: string | undefined;
    for (const node of socialNodes) {
      const provider = (node.provider || '').toUpperCase();
      const url = (node.url || '').trim();
      if (!linkedin && (provider === 'LINKEDIN' || /linkedin\.com/i.test(url))) {
        linkedin = url;
      } else if (!twitter && (provider === 'TWITTER' || /(?:twitter\.com|x\.com)/i.test(url))) {
        twitter = url;
      }
    }

    return {
      avatarUrl: gqlUser.avatarUrl,
      statusMessage,
      linkedin,
      twitter,
      followers,
      contributions: {
        available: contributionsAvailable,
        totalContributions,
        currentStreak: streaks.currentStreak,
        longestStreak: streaks.longestStreak,
        weeklyBars,
      },
      pullRequests,
      pinnedRepos,
    };
  } catch {
    return null;
  }
}
