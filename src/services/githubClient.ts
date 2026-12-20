import type { GenreItem, MixtapeConfig, TrackItem } from '../types/studio';

export interface GitHubSyncResponse {
  username: string;
  displayName: string;
  bio: string;
  location: string;
  role: string;
  website: string;
  twitter?: string;
  linkedin?: string;
  email?: string;
  followers: number;
  repoCount: number;
  totalStars: number;
  yearsActive: number;
  pullRequests?: number;
  pullRequestsAvailable?: boolean;
  recentCommits?: string[];
  avatarDataUri?: string;
  tracks: TrackItem[];
  genres: GenreItem[];
  contributionsAvailable?: boolean;
  contributionsSource?: 'graphql' | 'html' | 'unavailable';
  contributions?: {
    available?: boolean;
    currentStreak?: number;
    longestStreak?: number;
    totalContributions?: number;
    weeklyBars?: number[];
  };
}

export async function fetchGitHubProfile(username: string): Promise<GitHubSyncResponse> {
  const cleaned = username.trim();
  if (!cleaned) {
    throw new Error('Please enter a valid GitHub username.');
  }
  const res = await fetch(`/api/github/${encodeURIComponent(cleaned)}`);
  let data: (GitHubSyncResponse & { error?: string }) | null = null;
  try {
    data = (await res.json()) as GitHubSyncResponse & { error?: string };
  } catch {
    data = null;
  }
  if (!res.ok) {
    throw new Error(data?.error || `Could not sync GitHub profile (HTTP ${res.status}).`);
  }
  if (!data || typeof data !== 'object' || typeof data.username !== 'string') {
    throw new Error('Received an unexpected response from the GitHub sync service.');
  }
  return data;
}

export function mergeGitHubSyncIntoConfig(
  prev: MixtapeConfig,
  data: GitHubSyncResponse
): MixtapeConfig {
  const isSameUser =
    prev.username.trim().toLowerCase() === data.username.trim().toLowerCase();
  const contributionsAvailable =
    data.contributionsAvailable !== false && data.contributions?.available !== false;
  const pullRequestsAvailable = data.pullRequestsAvailable !== false;

  const fallbackBars =
    isSameUser && Array.isArray(prev.weeklyBars) && prev.weeklyBars.length === 52
      ? prev.weeklyBars
      : Array<number>(52).fill(0);

  const weeklyBars = contributionsAvailable
    ? Array.isArray(data.contributions?.weeklyBars) && data.contributions.weeklyBars.length === 52
      ? data.contributions.weeklyBars
      : fallbackBars
    : fallbackBars;

  const pullRequests = pullRequestsAvailable
    ? typeof data.pullRequests === 'number'
      ? data.pullRequests
      : isSameUser
        ? prev.pullRequests
        : 0
    : isSameUser
      ? prev.pullRequests
      : 0;

  return {
    ...prev,
    username: data.username,
    displayName: data.displayName,
    bio: data.bio,
    location: data.location,
    role: data.role,
    website: data.website || (isSameUser && prev.website ? prev.website : `https://github.com/${data.username}`),
    twitter: data.twitter || (isSameUser ? prev.twitter || '' : ''),
    linkedin: data.linkedin || (isSameUser ? prev.linkedin || '' : ''),
    email: data.email || (isSameUser ? prev.email || '' : ''),
    followers: data.followers,
    repoCount: data.repoCount,
    totalStars: data.totalStars,
    yearsActive: data.yearsActive,
    pullRequests,
    recentCommits: Array.isArray(data.recentCommits) ? data.recentCommits : [],
    avatarDataUri: data.avatarDataUri || '',
    nowPlayingIndex: 0,
    tracks: Array.isArray(data.tracks) && data.tracks.length > 0 ? data.tracks : prev.tracks,
    genres: Array.isArray(data.genres) && data.genres.length > 0 ? data.genres : prev.genres,
    currentStreak: contributionsAvailable
      ? (data.contributions?.currentStreak ?? 0)
      : isSameUser
        ? prev.currentStreak
        : 0,
    longestStreak: contributionsAvailable
      ? (data.contributions?.longestStreak ?? 0)
      : isSameUser
        ? prev.longestStreak
        : 0,
    totalContributions: contributionsAvailable
      ? (data.contributions?.totalContributions ?? 0)
      : isSameUser
        ? prev.totalContributions
        : 0,
    weeklyBars,
  };
}
