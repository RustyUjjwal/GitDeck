import { MixtapeConfig } from '../../types/studio';
import { applyAccentOverrideToSvg } from './accentOverride';
import { applyCustomFontToSvg, resolveActiveCustomFont } from './customFont';
import { sanitizeSvgAvatarDataUri, sanitizeSvgColor } from './svgUtils';

function toSafeNonNegInt(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.max(0, Math.round(value))
    : fallback;
}

export function sanitizeConfigForSvgRender(config: MixtapeConfig): MixtapeConfig {
  const safeTracks = Array.isArray(config.tracks)
    ? config.tracks
        .filter((track) => Boolean(track && typeof track === 'object'))
        .map((track) => ({
          ...track,
          name: typeof track.name === 'string' ? track.name : '',
          description: typeof track.description === 'string' ? track.description : '',
          language: typeof track.language === 'string' ? track.language : '',
          stars: toSafeNonNegInt(track.stars, 0),
          languageColor: sanitizeSvgColor(track.languageColor, '#38bdf8'),
        }))
    : [];

  const safeGenres = Array.isArray(config.genres)
    ? config.genres
        .filter((genre) => Boolean(genre && typeof genre === 'object'))
        .map((genre) => ({
          ...genre,
          name: typeof genre.name === 'string' ? genre.name : '',
          percent: toSafeNonNegInt(genre.percent, 0),
          color: sanitizeSvgColor(genre.color, '#38bdf8'),
        }))
    : [];

  const safeWeeklyBars = Array.isArray(config.weeklyBars) && config.weeklyBars.length === 52
    ? config.weeklyBars.map((bar) => toSafeNonNegInt(bar, 0))
    : Array<number>(52).fill(0);

  const safeCommits = Array.isArray(config.recentCommits)
    ? config.recentCommits.filter((c): c is string => typeof c === 'string')
    : [];

  const rawIndex = toSafeNonNegInt(config.nowPlayingIndex, 0);
  const safeIndex = safeTracks.length > 0 ? Math.min(rawIndex, safeTracks.length - 1) : 0;

  return {
    ...config,
    username: typeof config.username === 'string' ? config.username : '',
    displayName: typeof config.displayName === 'string' ? config.displayName : '',
    bio: typeof config.bio === 'string' ? config.bio : '',
    location: typeof config.location === 'string' ? config.location : '',
    role: typeof config.role === 'string' ? config.role : '',
    website: typeof config.website === 'string' ? config.website : '',
    followers: toSafeNonNegInt(config.followers, 0),
    repoCount: toSafeNonNegInt(config.repoCount, 0),
    totalStars: toSafeNonNegInt(config.totalStars, 0),
    yearsActive: toSafeNonNegInt(config.yearsActive, 1),
    pullRequests: toSafeNonNegInt(config.pullRequests, 0),
    totalContributions: toSafeNonNegInt(config.totalContributions, 0),
    currentStreak: toSafeNonNegInt(config.currentStreak, 0),
    longestStreak: toSafeNonNegInt(config.longestStreak, 0),
    nowPlayingIndex: safeIndex,
    avatarDataUri: sanitizeSvgAvatarDataUri(config.avatarDataUri),
    tracks: safeTracks,
    genres: safeGenres,
    weeklyBars: safeWeeklyBars,
    recentCommits: safeCommits,
  };
}

export function postProcessSvg(svg: string, config: MixtapeConfig): string {
  const tinted = applyAccentOverrideToSvg(svg, config);
  const resolved = resolveActiveCustomFont(config);
  if (!resolved) {
    return tinted;
  }
  // Valorant natively handles 'display' and 'all' with bespoke placement;
  // for 'full' (All Text) and all other 22 themes, apply universal font injection.
  if (config.templateId === 'valorant' && resolved.font.scope !== 'full') {
    return tinted;
  }
  return applyCustomFontToSvg(tinted, resolved.font);
}
