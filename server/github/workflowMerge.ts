import type { MixtapeConfig } from '../../src/types/studio';
import type { SyncedProfilePayload, SyncProfileMeta } from './syncProfile';

export interface WorkflowMergeOptions {
  onMissingContributions?: (username: string, source: SyncedProfilePayload['contributionsSource']) => void;
}

/**
 * Applies a freshly fetched GitHub profile snapshot onto an existing MixtapeConfig
 * according to the user's WorkflowSettings toggles.
 *
 * When `workflow.syncProfile` is enabled, every public profile field returned by
 * GitHub (display name, bio, location, role/status, website, twitter, linkedin, email)
 * is refreshed automatically while preserving custom studio values whenever GitHub
 * returns no public value for a field.
 */
export function applySyncedProfileToWorkflowConfig(
  config: MixtapeConfig,
  synced: SyncedProfilePayload,
  meta?: SyncProfileMeta,
  options: WorkflowMergeOptions = {}
): MixtapeConfig {
  const wf = config.workflow;
  const repoStars = meta?.repoStars ?? {};
  const usedGraphQLPullRequests = Boolean(meta?.usedGraphQLPullRequests);
  const publicProfile = meta?.publicProfile;

  const next: MixtapeConfig = {
    ...config,
    username: synced.username,
    avatarDataUri:
      wf.syncAvatar || !config.avatarDataUri
        ? synced.avatarDataUri || config.avatarDataUri
        : config.avatarDataUri,
  };

  if (wf.syncProfile) {
    const pickPublicField = (
      rawPublic: string | undefined,
      payloadFallback: string | undefined,
      existing: string,
      allowFallbackWhenExistingEmpty = false
    ): string => {
      if (rawPublic && rawPublic.trim()) return rawPublic.trim();
      if (!publicProfile && payloadFallback && payloadFallback.trim()) return payloadFallback.trim();
      if (existing.trim()) return existing;
      if (allowFallbackWhenExistingEmpty && payloadFallback && payloadFallback.trim()) {
        return payloadFallback.trim();
      }
      return existing;
    };

    next.displayName = pickPublicField(
      publicProfile?.displayName,
      synced.displayName,
      config.displayName,
      true
    );
    next.bio = pickPublicField(publicProfile?.bio, synced.bio, config.bio, true);
    next.location = pickPublicField(
      publicProfile?.location,
      synced.location,
      config.location,
      true
    );
    next.role = pickPublicField(publicProfile?.role, synced.role, config.role, true);
    next.website = pickPublicField(publicProfile?.website, synced.website, config.website);
    next.twitter = pickPublicField(publicProfile?.twitter, synced.twitter, config.twitter);
    next.linkedin = pickPublicField(publicProfile?.linkedin, synced.linkedin, config.linkedin);
    next.email = pickPublicField(publicProfile?.email, synced.email, config.email);
  }

  if (wf.syncStats) {
    next.followers = synced.followers;
    next.repoCount = synced.repoCount;
    next.totalStars = synced.totalStars;
    next.yearsActive = synced.yearsActive;
    next.pullRequests = usedGraphQLPullRequests
      ? synced.pullRequests
      : Math.max(config.pullRequests || 0, synced.pullRequests);

    if (synced.contributionsAvailable && synced.contributions.available) {
      next.totalContributions = synced.contributions.totalContributions;
      next.currentStreak = synced.contributions.currentStreak;
      next.longestStreak = synced.contributions.longestStreak;
      next.weeklyBars = synced.contributions.weeklyBars;
    } else {
      options.onMissingContributions?.(synced.username, synced.contributionsSource);
    }
  }

  if (wf.syncTracks && synced.tracks.length > 0) {
    next.tracks = synced.tracks;
    next.nowPlayingIndex = Math.min(next.nowPlayingIndex, Math.max(0, synced.tracks.length - 1));
  } else if (wf.syncStats) {
    next.tracks = config.tracks.map((track) => {
      const liveStars = repoStars[track.name.toLowerCase()];
      return typeof liveStars === 'number' ? { ...track, stars: liveStars } : track;
    });
  }

  if (wf.syncLanguages && synced.genres.length > 0) {
    next.genres = synced.genres;
  }

  if (wf.syncCommits && synced.recentCommits.length > 0) {
    next.recentCommits = synced.recentCommits;
  }

  return next;
}
