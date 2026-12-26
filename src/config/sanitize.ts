import {
  CustomFontConfig,
  CustomFontScope,
  GenreItem,
  MixtapeConfig,
  ReadmeTemplateId,
  TrackItem,
} from '../types/studio';
import { FONT_DATA_URI_RE } from '../templates/shared/customFont';
import { sanitizeSvgAvatarDataUri, sanitizeSvgColor } from '../templates/shared/svgUtils';
import { DEFAULT_MIXTAPE_CONFIG } from './defaultConfig';

const VALID_TEMPLATE_IDS: ReadonlySet<string> = new Set<ReadmeTemplateId>([
  'mixtape',
  'holo',
  'metro',
  'solar',
  'galaxy',
  'pixel',
  'signal',
  'circuit',
  'anime',
  'valorant',
  'gtavi',
  'f1',
  'classicos',
  'vinyl',
  'grimoire',
  'broadsheet',
  'apollo',
  'chrono',
  'ukiyoe',
  'cad',
  'botanical',
  'cinema',
  'aviation',
  'bento',
  'dossier',
  'horizon',
  'matrix',
  'sketchbook',
  'squares',
  'terminal',
  'aurora',
  'commitcity',
]);

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

export function sanitizeGitBranch(branch: unknown): string {
  if (typeof branch !== 'string') return 'main';
  let cleaned = branch.trim().replace(/[^a-zA-Z0-9._/-]/g, '');
  cleaned = cleaned.replace(/\.{2,}/g, '.').replace(/\/{2,}/g, '/');
  cleaned = cleaned.replace(/^[-/]+/, '');
  cleaned = cleaned.replace(/\.lock$/i, '');
  return cleaned || 'main';
}

function toSafeString(val: unknown, fallback: string): string {
  return typeof val === 'string' ? val : fallback;
}

function toSafeBoolean(val: unknown, fallback: boolean): boolean {
  return typeof val === 'boolean' ? val : fallback;
}

function toSafeNonNegInt(val: unknown, fallback: number): number {
  return typeof val === 'number' && Number.isFinite(val)
    ? Math.max(0, Math.round(val))
    : fallback;
}

function sanitizeTracks(raw: unknown, fallback: TrackItem[]): TrackItem[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned: TrackItem[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const t = item as Partial<TrackItem>;
    cleaned.push({
      id: toSafeString(t.id, `track-${i + 1}`),
      name: toSafeString(t.name, ''),
      description: toSafeString(t.description, ''),
      language: toSafeString(t.language, 'Other'),
      languageColor: sanitizeSvgColor(t.languageColor, '#8b949e'),
      stars: toSafeNonNegInt(t.stars, 0),
      url: toSafeString(t.url, ''),
    });
  }
  return cleaned.length > 0 ? cleaned : fallback;
}

function sanitizeGenres(raw: unknown, fallback: GenreItem[]): GenreItem[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned: GenreItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const g = item as Partial<GenreItem>;
    cleaned.push({
      name: toSafeString(g.name, ''),
      percent: toSafeNonNegInt(g.percent, 0),
      color: sanitizeSvgColor(g.color, '#64748b'),
    });
  }
  return cleaned.length > 0 ? cleaned : fallback;
}

function sanitizeWeeklyBars(raw: unknown, fallback: number[]): number[] {
  if (!Array.isArray(raw) || raw.length !== 52) return fallback;
  return raw.map((v) => toSafeNonNegInt(v, 0));
}

function sanitizeRecentCommits(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned = raw.filter((item): item is string => typeof item === 'string');
  return cleaned.length > 0 ? cleaned : fallback;
}

function parseTemplateId(val: unknown): ReadmeTemplateId {
  return typeof val === 'string' && VALID_TEMPLATE_IDS.has(val)
    ? (val as ReadmeTemplateId)
    : 'mixtape';
}

function parseCustomFontScope(val: unknown): CustomFontScope {
  if (val === 'all' || val === 'full') return val;
  return 'display';
}

function sanitizeFontName(val: unknown): string {
  return typeof val === 'string'
    ? val.replace(/[\r\n<>"]/g, '').trim().slice(0, 80)
    : '';
}

function sanitizeFontDataUri(val: unknown): string {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  return FONT_DATA_URI_RE.test(trimmed) ? trimmed : '';
}

function sanitizeCustomFonts(
  parsed: Partial<MixtapeConfig>
): Partial<Record<ReadmeTemplateId | 'global', CustomFontConfig>> {
  const result: Partial<Record<ReadmeTemplateId | 'global', CustomFontConfig>> = {};
  if (
    parsed.customFonts &&
    typeof parsed.customFonts === 'object' &&
    !Array.isArray(parsed.customFonts)
  ) {
    for (const [key, entry] of Object.entries(parsed.customFonts)) {
      if (key !== 'global' && !VALID_TEMPLATE_IDS.has(key)) continue;
      if (!entry || typeof entry !== 'object') continue;
      const dataUri = sanitizeFontDataUri((entry as Partial<CustomFontConfig>).dataUri);
      if (!dataUri) continue;
      result[key as ReadmeTemplateId | 'global'] = {
        dataUri,
        name: sanitizeFontName((entry as Partial<CustomFontConfig>).name) || 'Custom Font',
        scope: parseCustomFontScope((entry as Partial<CustomFontConfig>).scope),
        skipLinkButtons: Boolean((entry as Partial<CustomFontConfig>).skipLinkButtons),
      };
    }
  }

  // Migrate legacy Valorant-only custom font fields seamlessly
  const legacyValorantUri = sanitizeFontDataUri(parsed.valorantFontDataUri);
  if (legacyValorantUri && !result.valorant) {
    result.valorant = {
      dataUri: legacyValorantUri,
      name: sanitizeFontName(parsed.valorantFontName) || 'Custom Valorant Font',
      scope: parseCustomFontScope(parsed.valorantFontScope),
    };
  }

  return result;
}

function sanitizeAccentOverrides(
  parsed: Partial<MixtapeConfig>
): Partial<Record<ReadmeTemplateId | 'global', string>> {
  const result: Partial<Record<ReadmeTemplateId | 'global', string>> = {};
  if (
    parsed.accentOverrides &&
    typeof parsed.accentOverrides === 'object' &&
    !Array.isArray(parsed.accentOverrides)
  ) {
    for (const [key, val] of Object.entries(parsed.accentOverrides)) {
      if (key !== 'global' && !VALID_TEMPLATE_IDS.has(key)) continue;
      if (typeof val !== 'string') continue;
      const trimmed = val.trim().toLowerCase();
      if (HEX_COLOR_RE.test(trimmed)) {
        result[key as ReadmeTemplateId | 'global'] = trimmed;
      }
    }
  }
  return result;
}

function pickValid<T extends string>(val: unknown, allowed: readonly T[], fallback: T): T {
  return typeof val === 'string' && (allowed as readonly string[]).includes(val)
    ? (val as T)
    : fallback;
}

export function sanitizeConfig(rawInput: Partial<MixtapeConfig> | null | undefined): MixtapeConfig {
  const defaults = DEFAULT_MIXTAPE_CONFIG;
  const parsed: Partial<MixtapeConfig> =
    rawInput && typeof rawInput === 'object' && !Array.isArray(rawInput) ? rawInput : {};
  const sanitizedCustomFonts = sanitizeCustomFonts(parsed);
  const sanitizedAccentOverrides = sanitizeAccentOverrides(parsed);
  const valorantFont = sanitizedCustomFonts.valorant;
  const wf = parsed.workflow && typeof parsed.workflow === 'object' && !Array.isArray(parsed.workflow)
    ? parsed.workflow
    : undefined;
  const tracks = sanitizeTracks(parsed.tracks, defaults.tracks);
  const nowPlayingIndex = Math.min(
    toSafeNonNegInt(parsed.nowPlayingIndex, defaults.nowPlayingIndex),
    Math.max(0, tracks.length - 1)
  );

  return {
    ...defaults,
    ...parsed,
    username: toSafeString(parsed.username, defaults.username),
    displayName: toSafeString(parsed.displayName, defaults.displayName),
    bio: toSafeString(parsed.bio, defaults.bio),
    location: toSafeString(parsed.location, defaults.location),
    role: toSafeString(parsed.role, defaults.role),
    website: toSafeString(parsed.website, defaults.website),
    avatarDataUri: sanitizeSvgAvatarDataUri(
      typeof parsed.avatarDataUri === 'string' ? parsed.avatarDataUri : ''
    ),
    showSpine: toSafeBoolean(parsed.showSpine, defaults.showSpine),
    animateReels: toSafeBoolean(parsed.animateReels, defaults.animateReels),
    animateSpine: toSafeBoolean(parsed.animateSpine, defaults.animateSpine),
    followers: toSafeNonNegInt(parsed.followers, defaults.followers),
    repoCount: toSafeNonNegInt(parsed.repoCount, defaults.repoCount),
    totalStars: toSafeNonNegInt(parsed.totalStars, defaults.totalStars),
    yearsActive: toSafeNonNegInt(parsed.yearsActive, defaults.yearsActive),
    totalContributions: toSafeNonNegInt(parsed.totalContributions, defaults.totalContributions),
    currentStreak: toSafeNonNegInt(parsed.currentStreak, defaults.currentStreak),
    longestStreak: toSafeNonNegInt(parsed.longestStreak, defaults.longestStreak),
    nowPlayingIndex,
    templateId: parseTemplateId(parsed.templateId),
    adaptiveColorScheme: Boolean(parsed.adaptiveColorScheme),
    adaptiveColorStrategy: pickValid(
      parsed.adaptiveColorStrategy,
      ['github-toggle', 'os-picture'] as const,
      'github-toggle'
    ),
    accentOverrides: sanitizedAccentOverrides,
    linkedin: typeof parsed.linkedin === 'string' ? parsed.linkedin : '',
    twitter: typeof parsed.twitter === 'string' ? parsed.twitter : '',
    email: typeof parsed.email === 'string' ? parsed.email : '',
    hiddenCards:
      parsed.hiddenCards && typeof parsed.hiddenCards === 'object' && !Array.isArray(parsed.hiddenCards)
        ? Object.fromEntries(
            Object.entries(parsed.hiddenCards).filter(([k, v]) => k !== '__proto__' && v === true)
          )
        : {},
    cardOrder:
      parsed.cardOrder && typeof parsed.cardOrder === 'object' && !Array.isArray(parsed.cardOrder)
        ? Object.fromEntries(
            Object.entries(parsed.cardOrder)
              .filter(([k, v]) => VALID_TEMPLATE_IDS.has(k) && Array.isArray(v))
              .map(([k, v]) => [
                k,
                (v as unknown[]).filter((item): item is string => typeof item === 'string'),
              ])
          )
        : {},
    lastUpdatedAt:
      typeof parsed.lastUpdatedAt === 'string' && parsed.lastUpdatedAt.trim()
        ? parsed.lastUpdatedAt.trim()
        : undefined,
    workflow: {
      enabled: typeof wf?.enabled === 'boolean' ? wf.enabled : defaults.workflow.enabled,
      schedule: pickValid(wf?.schedule, ['6h', '12h', 'daily', 'weekly'] as const, defaults.workflow.schedule),
      syncProfile: typeof wf?.syncProfile === 'boolean' ? wf.syncProfile : defaults.workflow.syncProfile,
      syncStats: typeof wf?.syncStats === 'boolean' ? wf.syncStats : defaults.workflow.syncStats,
      syncTracks: typeof wf?.syncTracks === 'boolean' ? wf.syncTracks : defaults.workflow.syncTracks,
      syncLanguages: typeof wf?.syncLanguages === 'boolean' ? wf.syncLanguages : defaults.workflow.syncLanguages,
      syncCommits: typeof wf?.syncCommits === 'boolean' ? wf.syncCommits : defaults.workflow.syncCommits,
      useGraphQL: typeof wf?.useGraphQL === 'boolean' ? wf.useGraphQL : defaults.workflow.useGraphQL,
      usePinnedRepos: typeof wf?.usePinnedRepos === 'boolean' ? wf.usePinnedRepos : defaults.workflow.usePinnedRepos,
      syncAvatar: typeof wf?.syncAvatar === 'boolean' ? wf.syncAvatar : defaults.workflow.syncAvatar,
      rotateThemes: typeof wf?.rotateThemes === 'boolean' ? wf.rotateThemes : defaults.workflow.rotateThemes,
      rotationPool: Array.isArray(wf?.rotationPool)
        ? Array.from(
            new Set(
              wf.rotationPool.filter(
                (id): id is ReadmeTemplateId =>
                  typeof id === 'string' && VALID_TEMPLATE_IDS.has(id)
              )
            )
          )
        : defaults.workflow.rotationPool,
      branch:
        typeof wf?.branch === 'string' && wf.branch.trim()
          ? sanitizeGitBranch(wf.branch)
          : defaults.workflow.branch,
      commitMessage:
        typeof wf?.commitMessage === 'string' && wf.commitMessage.trim()
          ? wf.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 120)
          : defaults.workflow.commitMessage,
      showLastUpdated:
        typeof wf?.showLastUpdated === 'boolean'
          ? wf.showLastUpdated
          : defaults.workflow.showLastUpdated,
    },
    tracks,
    genres: sanitizeGenres(parsed.genres, defaults.genres),
    weeklyBars: sanitizeWeeklyBars(parsed.weeklyBars, defaults.weeklyBars),
    recentCommits: sanitizeRecentCommits(parsed.recentCommits, defaults.recentCommits),
    pullRequests: toSafeNonNegInt(parsed.pullRequests, defaults.pullRequests),
    themeId: pickValid(
      parsed.themeId,
      ['classic', 'chrome', 'crimson', 'studio-mono', 'daylight-deck'] as const,
      defaults.themeId
    ),
    circuitStyleId: pickValid(
      parsed.circuitStyleId,
      ['obsidian', 'cyberpunk', 'ceramic-pcb'] as const,
      defaults.circuitStyleId
    ),
    animeStyleId: pickValid(parsed.animeStyleId, ['sakura-night', 'manga-ink'] as const, defaults.animeStyleId),
    valorantStyleId: pickValid(
      parsed.valorantStyleId,
      ['protocol-crimson', 'radianite-light', 'rank-edition'] as const,
      defaults.valorantStyleId
    ),
    valorantRankId: pickValid(
      parsed.valorantRankId,
      ['auto', 'iron', 'bronze', 'silver', 'gold', 'platinum', 'diamond', 'ascendant', 'immortal', 'radiant'] as const,
      defaults.valorantRankId
    ),
    valorantFontDataUri: valorantFont?.dataUri ?? '',
    valorantFontName: valorantFont?.name ?? '',
    valorantFontScope: valorantFont?.scope ?? 'display',
    customFonts: sanitizedCustomFonts,
    gtaViStyleId: pickValid(
      parsed.gtaViStyleId,
      ['vice-sunset', 'leonida-night', 'ocean-drive-day'] as const,
      defaults.gtaViStyleId
    ),
    f1StyleId: pickValid(
      parsed.f1StyleId,
      ['carbon-telemetry', 'heritage-racing', 'paddock-white'] as const,
      defaults.f1StyleId
    ),
    classicOsStyleId: pickValid(parsed.classicOsStyleId, ['mac-classic', 'phosphor-crt'] as const, defaults.classicOsStyleId),
    vinylStyleId: pickValid(
      parsed.vinylStyleId,
      ['warm-walnut', 'midnight-pressing', 'studio-ivory'] as const,
      defaults.vinylStyleId
    ),
    grimoireStyleId: pickValid(parsed.grimoireStyleId, ['obsidian-slate', 'parchment-ink'] as const, defaults.grimoireStyleId),
    broadsheetStyleId: pickValid(parsed.broadsheetStyleId, ['archival-newsprint', 'noir-edition'] as const, defaults.broadsheetStyleId),
    apolloStyleId: pickValid(
      parsed.apolloStyleId,
      ['flight-deck', 'blueprint', 'mission-manual'] as const,
      defaults.apolloStyleId
    ),
    holoStyleId: pickValid(parsed.holoStyleId, ['prismatic-dark', 'pearl-foil'] as const, defaults.holoStyleId),
    metroStyleId: pickValid(parsed.metroStyleId, ['night-transit', 'daylight-map'] as const, defaults.metroStyleId),
    solarStyleId: pickValid(parsed.solarStyleId, ['deep-space', 'observatory-chart'] as const, defaults.solarStyleId),
    galaxyStyleId: pickValid(
      parsed.galaxyStyleId,
      ['nebula-aurora', 'solar-dust', 'celestial-ivory'] as const,
      defaults.galaxyStyleId
    ),
    pixelStyleId: pickValid(
      parsed.pixelStyleId,
      ['midnight-room', 'amber-crt', 'sunlit-studio'] as const,
      defaults.pixelStyleId
    ),
    signalStyleId: pickValid(
      parsed.signalStyleId,
      ['midnight-blueprint', 'radar-emerald', 'daylight-telemetry'] as const,
      defaults.signalStyleId
    ),
    chronoStyleId: pickValid(parsed.chronoStyleId, ['slate-steel', 'ivory-dial'] as const, defaults.chronoStyleId),
    ukiyoeStyleId: pickValid(parsed.ukiyoeStyleId, ['washi-vermilion', 'sumi-indigo'] as const, defaults.ukiyoeStyleId),
    cadStyleId: pickValid(parsed.cadStyleId, ['prussian-blue', 'graphite-vellum'] as const, defaults.cadStyleId),
    botanicalStyleId: pickValid(parsed.botanicalStyleId, ['archival-linen', 'night-conservatory'] as const, defaults.botanicalStyleId),
    cinemaStyleId: pickValid(
      parsed.cinemaStyleId,
      ['noir-silver', 'warm-kodak', 'daylight-contact'] as const,
      defaults.cinemaStyleId
    ),
    aviationStyleId: pickValid(parsed.aviationStyleId, ['terminal-dark', 'lounge-cream'] as const, defaults.aviationStyleId),
    bentoStyleId: pickValid(parsed.bentoStyleId, ['midnight-dark', 'clean-light'] as const, defaults.bentoStyleId),
    dossierStyleId: pickValid(parsed.dossierStyleId, ['midnight-radar', 'daylight-blueprint'] as const, defaults.dossierStyleId),
    horizonStyleId: pickValid(parsed.horizonStyleId, ['twilight-alpine', 'alpine-sunrise'] as const, defaults.horizonStyleId),
    matrixStyleId: pickValid(parsed.matrixStyleId, ['obsidian-matrix', 'prism-blueprint'] as const, defaults.matrixStyleId),
    sketchStyleId: pickValid(parsed.sketchStyleId, ['dot-grid-paper', 'chalkboard-dark'] as const, defaults.sketchStyleId),
    squaresStyleId: pickValid(parsed.squaresStyleId, ['crimson-dark', 'crimson-light'] as const, defaults.squaresStyleId),
    terminalStyleId: pickValid(parsed.terminalStyleId, ['crt-dark', 'paper-tty'] as const, defaults.terminalStyleId),
    auroraStyleId: pickValid(parsed.auroraStyleId, ['midnight-glass', 'pearl-glass'] as const, defaults.auroraStyleId),
    commitCityStyleId: pickValid(parsed.commitCityStyleId, ['night-skyline', 'daylight-skyline'] as const, defaults.commitCityStyleId),
  };
}
