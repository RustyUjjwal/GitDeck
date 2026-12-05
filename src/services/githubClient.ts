import { GenreItem, MixtapeConfig, TrackItem } from '../types/studio';

export interface GitHubSyncResponse {
  username: string;
  displayName: string;
  bio: string;
  location: string;
  role: string;
  website: string;
  followers: number;
  repoCount: number;
  totalStars: number;
  yearsActive: number;
  pullRequests?: number;
  recentCommits?: string[];
  avatarDataUri?: string;
  tracks: TrackItem[];
  genres: GenreItem[];
  contributions?: {
    currentStreak?: number;
    longestStreak?: number;
    totalContributions?: number;
    weeklyBars?: number[];
  };
}

export async function fetchGitHubProfile(username: string): Promise<GitHubSyncResponse> {
  const res = await fetch(`/api/github/${encodeURIComponent(username)}`);
  const data = (await res.json()) as GitHubSyncResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Could not sync GitHub profile.');
  }
  return data;
}

export function mergeGitHubSyncIntoConfig(
  prev: MixtapeConfig,
  data: GitHubSyncResponse
): MixtapeConfig {
  return {
    ...prev,
    username: data.username,
    displayName: data.displayName,
    bio: data.bio,
    location: data.location,
    role: data.role,
    website: data.website || `https://github.com/${data.username}`,
    followers: data.followers,
    repoCount: data.repoCount,
    totalStars: data.totalStars,
    yearsActive: data.yearsActive,
    pullRequests:
      typeof data.pullRequests === 'number' ? data.pullRequests : prev.pullRequests,
    recentCommits:
      Array.isArray(data.recentCommits) && data.recentCommits.length > 0
        ? data.recentCommits
        : prev.recentCommits,
    avatarDataUri: data.avatarDataUri || '',
    nowPlayingIndex: 0,
    tracks: data.tracks.length > 0 ? data.tracks : prev.tracks,
    genres: data.genres.length > 0 ? data.genres : prev.genres,
    currentStreak: data.contributions?.currentStreak ?? prev.currentStreak,
    longestStreak: data.contributions?.longestStreak ?? prev.longestStreak,
    totalContributions: data.contributions?.totalContributions ?? prev.totalContributions,
    weeklyBars:
      Array.isArray(data.contributions?.weeklyBars) &&
      data.contributions.weeklyBars.length === 52
        ? data.contributions.weeklyBars
        : prev.weeklyBars,
  };
}
