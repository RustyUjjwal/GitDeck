import type { ParsedContributions } from './contributions.ts';

const GITHUB_GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const GITHUB_GRAPHQL_TIMEOUT_MS = 8000;

interface GraphQLContributionDay {
  contributionCount: number;
  date: string;
}

interface GraphQLContributionsPayload {
  data?: {
    user?: {
      pullRequests?: { totalCount?: number };
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number;
          weeks?: Array<{
            contributionDays?: GraphQLContributionDay[];
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message?: string; type?: string }>;
}

export interface GraphQLProfileStats {
  contributions: ParsedContributions;
  pullRequests: number | null;
}

const CONTRIBUTIONS_QUERY = `
  query ($login: String!) {
    user(login: $login) {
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
 * Fetches official GitHub contribution calendar + total PR count via GitHub GraphQL API.
 * Requires a valid GITHUB_TOKEN. Returns null if the query fails so callers can fall back cleanly.
 */
export async function fetchGitHubGraphQLStats(
  username: string,
  token: string,
  timeoutMs: number = GITHUB_GRAPHQL_TIMEOUT_MS
): Promise<GraphQLProfileStats | null> {
  if (!token) return null;

  try {
    const res = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'gitdeck',
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { login: username },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json()) as GraphQLContributionsPayload;
    const gqlUser = json?.data?.user;
    const calendar = gqlUser?.contributionsCollection?.contributionCalendar;
    if (!gqlUser || !calendar || !Array.isArray(calendar.weeks)) {
      return null;
    }

    const allDays: Array<{ date: string; count: number }> = [];
    const rawWeeklyTotals: number[] = [];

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

    if (allDays.length === 0) {
      return null;
    }

    allDays.sort((a, b) => a.date.localeCompare(b.date));
    const streaks = computeStreaksFromContributionDays(allDays);
    const weeklyBars =
      rawWeeklyTotals.length >= 52
        ? rawWeeklyTotals.slice(rawWeeklyTotals.length - 52)
        : [...Array<number>(52 - rawWeeklyTotals.length).fill(0), ...rawWeeklyTotals];

    const totalContributions =
      typeof calendar.totalContributions === 'number' && Number.isFinite(calendar.totalContributions)
        ? Math.max(0, Math.round(calendar.totalContributions))
        : allDays.reduce((sum, d) => sum + d.count, 0);

    const pullRequests =
      typeof gqlUser.pullRequests?.totalCount === 'number' &&
      Number.isFinite(gqlUser.pullRequests.totalCount)
        ? Math.max(0, Math.round(gqlUser.pullRequests.totalCount))
        : null;

    return {
      contributions: {
        available: true,
        totalContributions,
        currentStreak: streaks.currentStreak,
        longestStreak: streaks.longestStreak,
        weeklyBars,
      },
      pullRequests,
    };
  } catch {
    return null;
  }
}
