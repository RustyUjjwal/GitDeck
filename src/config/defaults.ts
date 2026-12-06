import {
  CustomFontConfig,
  CustomFontScope,
  MixtapeConfig,
  ReadmeTemplateId,
} from '../types/studio';

export const STORAGE_KEY = 'mixtape-readme-studio-v2';

export const LANGUAGE_COLOR_MAP: Record<string, string> = {
  TypeScript: '#3178c6',
  MATLAB: '#e16737',
  JavaScript: '#f1e05a',
  CSS: '#563d7c',
  Java: '#b07219',
  Python: '#3572a5',
  Rust: '#dea584',
  Go: '#00add8',
  HTML: '#e34c26',
  'C++': '#f34b7d',
  C: '#555555',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
};

export const DEFAULT_MIXTAPE_CONFIG: MixtapeConfig = {
  templateId: 'mixtape',
  username: 'rustyujjwal',
  displayName: 'Ujjwal Keshri',
  tapeEdition: 'Greatest Hits, 2026',
  bio: 'TypeScript developer. Working on anilist-bio right now.',
  location: 'India',
  role: 'Student',
  website: 'https://github.com/rustyujjwal',
  linkedin: '',
  twitter: '',
  email: '',
  followers: 1,
  repoCount: 9,
  totalStars: 0,
  yearsActive: 10,
  avatarDataUri: '',
  nowPlayingIndex: 0,
  tracks: [
    {
      id: 'track-1',
      name: 'AniTube',
      description: 'Scrobbles anime from official YouTube channels to AniList automatically',
      stars: 0,
      language: 'TypeScript',
      languageColor: '#3178c6',
      url: 'https://github.com/rustyujjwal/AniTube',
    },
    {
      id: 'track-2',
      name: 'koyomi',
      description: 'Turn your AniList watchlist into a live .ics calendar',
      stars: 0,
      language: 'TypeScript',
      languageColor: '#3178c6',
      url: 'https://github.com/rustyujjwal/koyomi',
    },
    {
      id: 'track-3',
      name: 'fault-detection-strategy',
      description: 'Signal analysis and automated fault detection modeling',
      stars: 0,
      language: 'MATLAB',
      languageColor: '#e16737',
      url: 'https://github.com/rustyujjwal/fault-detection-strategy',
    },
    {
      id: 'track-4',
      name: 'anilist-bio',
      description: 'Auto-update your AniList bio with GitHub Actions & live stats',
      stars: 0,
      language: 'TypeScript',
      languageColor: '#3178c6',
      url: 'https://github.com/rustyujjwal/anilist-bio',
    },
    {
      id: 'track-5',
      name: 'AniManga-Exporter-and-Scraper',
      description: 'Export, analyze and back up your public MyAnimeList & AniList library',
      stars: 0,
      language: 'Python',
      languageColor: '#3572a5',
      url: 'https://github.com/rustyujjwal/AniManga-Exporter-and-Scraper',
    },
    {
      id: 'track-6',
      name: 'Cyber-attack-and-physical-fault-differentiation',
      description: 'Physics-Based Intrusion Detection System (IDS) for cyber-physical grids',
      stars: 0,
      language: 'MATLAB',
      languageColor: '#e16737',
      url: 'https://github.com/rustyujjwal/Cyber-attack-and-physical-fault-differentiation',
    },
    {
      id: 'track-7',
      name: 'My-CV',
      description: 'Minimalist typographic curriculum vitae template',
      stars: 0,
      language: 'CSS',
      languageColor: '#563d7c',
      url: 'https://github.com/rustyujjwal/My-CV',
    },
    {
      id: 'track-8',
      name: 'Automated-Solar-Tracking-System',
      description: 'Dual-axis solar tracking controller simulation and firmware',
      stars: 0,
      language: 'JavaScript',
      languageColor: '#f1e05a',
      url: 'https://github.com/rustyujjwal/Automated-Solar-Tracking-System',
    },
  ],
  genres: [
    { name: 'TypeScript', percent: 50, color: '#3178c6' },
    { name: 'MATLAB', percent: 18, color: '#e16737' },
    { name: 'Python', percent: 16, color: '#3572a5' },
    { name: 'CSS', percent: 6, color: '#563d7c' },
    { name: 'JavaScript', percent: 5, color: '#f1e05a' },
  ],
  currentStreak: 0,
  longestStreak: 4,
  totalContributions: 121,
  pullRequests: 14,
  recentCommits: [
    'AniTube: feat(player): add sponsorblock skip hooks',
    'koyomi: fix(ics): handle timezone DST transitions',
    'anilist-bio: chore(ci): update workflow schedule',
    'AniTube: refactor(sync): batch channel playlist calls',
    'koyomi: feat(calendar): include episode air countdown',
    'fault-detection-strategy: docs: add matlab benchmark plots',
    'anilist-bio: feat(themes): add compact card variant',
    'My-CV: style(print): refine typographic margins',
  ],
  weeklyBars: [
    1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 2, 1, 0, 1, 1,
    0, 1, 2, 1, 1, 0, 1, 1, 2, 1, 0, 2, 1, 1, 2, 1,
    1, 2, 1, 2, 1, 2, 3, 2, 1, 2, 3, 2, 3, 2, 4, 2,
    8, 12, 6, 15,
  ],
  themeId: 'classic',
  circuitStyleId: 'cyberpunk',
  animeStyleId: 'sakura-night',
  valorantStyleId: 'protocol-crimson',
  valorantRankId: 'auto',
  valorantFontDataUri: '',
  valorantFontName: '',
  valorantFontScope: 'display',
  customFonts: {},
  accentOverrides: {},
  adaptiveColorScheme: false,
  gtaViStyleId: 'vice-sunset',
  f1StyleId: 'carbon-telemetry',
  classicOsStyleId: 'mac-classic',
  vinylStyleId: 'warm-walnut',
  grimoireStyleId: 'obsidian-slate',
  broadsheetStyleId: 'archival-newsprint',
  apolloStyleId: 'flight-deck',
  holoStyleId: 'prismatic-dark',
  metroStyleId: 'night-transit',
  solarStyleId: 'deep-space',
  galaxyStyleId: 'nebula-aurora',
  pixelStyleId: 'midnight-room',
  signalStyleId: 'midnight-blueprint',
  chronoStyleId: 'slate-steel',
  ukiyoeStyleId: 'washi-vermilion',
  cadStyleId: 'prussian-blue',
  botanicalStyleId: 'archival-linen',
  cinemaStyleId: 'noir-silver',
  aviationStyleId: 'terminal-dark',
  hiddenCards: {},
  cardOrder: {},
  workflow: {
    enabled: true,
    schedule: 'daily',
    syncStats: true,
    syncTracks: true,
    syncLanguages: true,
    syncCommits: true,
    useGraphQL: true,
    usePinnedRepos: true,
    syncAvatar: true,
    rotateThemes: false,
    rotationPool: ['mixtape', 'valorant', 'circuit'],
    branch: 'main',
    commitMessage: 'chore(readme): refresh live GitHub stats & SVGs',
    showLastUpdated: false,
  },
  animateReels: true,
  animateSpine: true,
  showSpine: true,
};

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
]);

function parseTemplateId(val: unknown): ReadmeTemplateId {
  return typeof val === 'string' && VALID_TEMPLATE_IDS.has(val)
    ? (val as ReadmeTemplateId)
    : 'mixtape';
}

const FONT_DATA_URI_RE =
  /^data:(?:font\/[a-z0-9.+-]+|application\/(?:x-font-[a-z0-9.+-]+|font-[a-z0-9.+-]+|octet-stream));base64,[A-Za-z0-9+/=]+$/i;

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

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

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

export function sanitizeConfig(parsed: Partial<MixtapeConfig>): MixtapeConfig {
  const sanitizedCustomFonts = sanitizeCustomFonts(parsed);
  const sanitizedAccentOverrides = sanitizeAccentOverrides(parsed);
  const valorantFont = sanitizedCustomFonts.valorant;
  return {
    ...DEFAULT_MIXTAPE_CONFIG,
    ...parsed,
    templateId: parseTemplateId(parsed.templateId),
    adaptiveColorScheme: Boolean(parsed.adaptiveColorScheme),
    accentOverrides: sanitizedAccentOverrides,
    linkedin: typeof parsed.linkedin === 'string' ? parsed.linkedin : '',
    twitter: typeof parsed.twitter === 'string' ? parsed.twitter : '',
    email: typeof parsed.email === 'string' ? parsed.email : '',
    hiddenCards:
      parsed.hiddenCards && typeof parsed.hiddenCards === 'object' && !Array.isArray(parsed.hiddenCards)
        ? Object.fromEntries(
            Object.entries(parsed.hiddenCards).filter(([, v]) => v === true)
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
      enabled:
        typeof parsed.workflow?.enabled === 'boolean'
          ? parsed.workflow.enabled
          : DEFAULT_MIXTAPE_CONFIG.workflow.enabled,
      schedule:
        parsed.workflow?.schedule === '6h' ||
        parsed.workflow?.schedule === '12h' ||
        parsed.workflow?.schedule === 'daily' ||
        parsed.workflow?.schedule === 'weekly'
          ? parsed.workflow.schedule
          : DEFAULT_MIXTAPE_CONFIG.workflow.schedule,
      syncStats:
        typeof parsed.workflow?.syncStats === 'boolean'
          ? parsed.workflow.syncStats
          : DEFAULT_MIXTAPE_CONFIG.workflow.syncStats,
      syncTracks:
        typeof parsed.workflow?.syncTracks === 'boolean'
          ? parsed.workflow.syncTracks
          : DEFAULT_MIXTAPE_CONFIG.workflow.syncTracks,
      syncLanguages:
        typeof parsed.workflow?.syncLanguages === 'boolean'
          ? parsed.workflow.syncLanguages
          : DEFAULT_MIXTAPE_CONFIG.workflow.syncLanguages,
      syncCommits:
        typeof parsed.workflow?.syncCommits === 'boolean'
          ? parsed.workflow.syncCommits
          : DEFAULT_MIXTAPE_CONFIG.workflow.syncCommits,
      useGraphQL:
        typeof parsed.workflow?.useGraphQL === 'boolean'
          ? parsed.workflow.useGraphQL
          : DEFAULT_MIXTAPE_CONFIG.workflow.useGraphQL,
      usePinnedRepos:
        typeof parsed.workflow?.usePinnedRepos === 'boolean'
          ? parsed.workflow.usePinnedRepos
          : DEFAULT_MIXTAPE_CONFIG.workflow.usePinnedRepos,
      syncAvatar:
        typeof parsed.workflow?.syncAvatar === 'boolean'
          ? parsed.workflow.syncAvatar
          : DEFAULT_MIXTAPE_CONFIG.workflow.syncAvatar,
      rotateThemes:
        typeof parsed.workflow?.rotateThemes === 'boolean'
          ? parsed.workflow.rotateThemes
          : DEFAULT_MIXTAPE_CONFIG.workflow.rotateThemes,
      rotationPool: Array.isArray(parsed.workflow?.rotationPool)
        ? Array.from(
            new Set(
              parsed.workflow.rotationPool.filter(
                (id): id is ReadmeTemplateId =>
                  typeof id === 'string' && VALID_TEMPLATE_IDS.has(id)
              )
            )
          )
        : DEFAULT_MIXTAPE_CONFIG.workflow.rotationPool,
      branch:
        typeof parsed.workflow?.branch === 'string' && parsed.workflow.branch.trim()
          ? parsed.workflow.branch.trim().replace(/[^a-zA-Z0-9._/-]/g, '') || 'main'
          : DEFAULT_MIXTAPE_CONFIG.workflow.branch,
      commitMessage:
        typeof parsed.workflow?.commitMessage === 'string' && parsed.workflow.commitMessage.trim()
          ? parsed.workflow.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 120)
          : DEFAULT_MIXTAPE_CONFIG.workflow.commitMessage,
      showLastUpdated:
        typeof parsed.workflow?.showLastUpdated === 'boolean'
          ? parsed.workflow.showLastUpdated
          : DEFAULT_MIXTAPE_CONFIG.workflow.showLastUpdated,
    },
    tracks:
      Array.isArray(parsed.tracks) && parsed.tracks.length > 0
        ? parsed.tracks
        : DEFAULT_MIXTAPE_CONFIG.tracks,
    genres:
      Array.isArray(parsed.genres) && parsed.genres.length > 0
        ? parsed.genres
        : DEFAULT_MIXTAPE_CONFIG.genres,
    weeklyBars:
      Array.isArray(parsed.weeklyBars) && parsed.weeklyBars.length === 52
        ? parsed.weeklyBars
        : DEFAULT_MIXTAPE_CONFIG.weeklyBars,
    recentCommits:
      Array.isArray(parsed.recentCommits) && parsed.recentCommits.length > 0
        ? parsed.recentCommits
        : DEFAULT_MIXTAPE_CONFIG.recentCommits,
    pullRequests:
      typeof parsed.pullRequests === 'number'
        ? parsed.pullRequests
        : DEFAULT_MIXTAPE_CONFIG.pullRequests,
    circuitStyleId:
      parsed.circuitStyleId === 'obsidian' || parsed.circuitStyleId === 'cyberpunk'
        ? parsed.circuitStyleId
        : DEFAULT_MIXTAPE_CONFIG.circuitStyleId,
    animeStyleId:
      parsed.animeStyleId === 'sakura-night' || parsed.animeStyleId === 'manga-ink'
        ? parsed.animeStyleId
        : DEFAULT_MIXTAPE_CONFIG.animeStyleId,
    valorantStyleId:
      parsed.valorantStyleId === 'protocol-crimson' ||
      parsed.valorantStyleId === 'radianite-light' ||
      parsed.valorantStyleId === 'rank-edition'
        ? parsed.valorantStyleId
        : DEFAULT_MIXTAPE_CONFIG.valorantStyleId,
    valorantRankId:
      parsed.valorantRankId === 'auto' ||
      parsed.valorantRankId === 'iron' ||
      parsed.valorantRankId === 'bronze' ||
      parsed.valorantRankId === 'silver' ||
      parsed.valorantRankId === 'gold' ||
      parsed.valorantRankId === 'platinum' ||
      parsed.valorantRankId === 'diamond' ||
      parsed.valorantRankId === 'ascendant' ||
      parsed.valorantRankId === 'immortal' ||
      parsed.valorantRankId === 'radiant'
        ? parsed.valorantRankId
        : DEFAULT_MIXTAPE_CONFIG.valorantRankId,
    valorantFontDataUri: valorantFont?.dataUri ?? '',
    valorantFontName: valorantFont?.name ?? '',
    valorantFontScope: valorantFont?.scope ?? 'display',
    customFonts: sanitizedCustomFonts,
    gtaViStyleId:
      parsed.gtaViStyleId === 'vice-sunset' || parsed.gtaViStyleId === 'leonida-night'
        ? parsed.gtaViStyleId
        : DEFAULT_MIXTAPE_CONFIG.gtaViStyleId,
    f1StyleId:
      parsed.f1StyleId === 'carbon-telemetry' || parsed.f1StyleId === 'heritage-racing'
        ? parsed.f1StyleId
        : DEFAULT_MIXTAPE_CONFIG.f1StyleId,
    classicOsStyleId:
      parsed.classicOsStyleId === 'mac-classic' || parsed.classicOsStyleId === 'phosphor-crt'
        ? parsed.classicOsStyleId
        : DEFAULT_MIXTAPE_CONFIG.classicOsStyleId,
    vinylStyleId:
      parsed.vinylStyleId === 'warm-walnut' || parsed.vinylStyleId === 'midnight-pressing'
        ? parsed.vinylStyleId
        : DEFAULT_MIXTAPE_CONFIG.vinylStyleId,
    grimoireStyleId:
      parsed.grimoireStyleId === 'obsidian-slate' || parsed.grimoireStyleId === 'parchment-ink'
        ? parsed.grimoireStyleId
        : DEFAULT_MIXTAPE_CONFIG.grimoireStyleId,
    broadsheetStyleId:
      parsed.broadsheetStyleId === 'archival-newsprint' ||
      parsed.broadsheetStyleId === 'noir-edition'
        ? parsed.broadsheetStyleId
        : DEFAULT_MIXTAPE_CONFIG.broadsheetStyleId,
    apolloStyleId:
      parsed.apolloStyleId === 'flight-deck' || parsed.apolloStyleId === 'blueprint'
        ? parsed.apolloStyleId
        : DEFAULT_MIXTAPE_CONFIG.apolloStyleId,
    holoStyleId:
      parsed.holoStyleId === 'prismatic-dark' || parsed.holoStyleId === 'pearl-foil'
        ? parsed.holoStyleId
        : DEFAULT_MIXTAPE_CONFIG.holoStyleId,
    metroStyleId:
      parsed.metroStyleId === 'night-transit' || parsed.metroStyleId === 'daylight-map'
        ? parsed.metroStyleId
        : DEFAULT_MIXTAPE_CONFIG.metroStyleId,
    solarStyleId:
      parsed.solarStyleId === 'deep-space' || parsed.solarStyleId === 'observatory-chart'
        ? parsed.solarStyleId
        : DEFAULT_MIXTAPE_CONFIG.solarStyleId,
    galaxyStyleId:
      parsed.galaxyStyleId === 'nebula-aurora' || parsed.galaxyStyleId === 'solar-dust'
        ? parsed.galaxyStyleId
        : DEFAULT_MIXTAPE_CONFIG.galaxyStyleId,
    pixelStyleId:
      parsed.pixelStyleId === 'midnight-room' || parsed.pixelStyleId === 'amber-crt'
        ? parsed.pixelStyleId
        : DEFAULT_MIXTAPE_CONFIG.pixelStyleId,
    signalStyleId:
      parsed.signalStyleId === 'midnight-blueprint' || parsed.signalStyleId === 'radar-emerald'
        ? parsed.signalStyleId
        : DEFAULT_MIXTAPE_CONFIG.signalStyleId,
    chronoStyleId:
      parsed.chronoStyleId === 'slate-steel' || parsed.chronoStyleId === 'ivory-dial'
        ? parsed.chronoStyleId
        : DEFAULT_MIXTAPE_CONFIG.chronoStyleId,
    ukiyoeStyleId:
      parsed.ukiyoeStyleId === 'washi-vermilion' || parsed.ukiyoeStyleId === 'sumi-indigo'
        ? parsed.ukiyoeStyleId
        : DEFAULT_MIXTAPE_CONFIG.ukiyoeStyleId,
    cadStyleId:
      parsed.cadStyleId === 'prussian-blue' || parsed.cadStyleId === 'graphite-vellum'
        ? parsed.cadStyleId
        : DEFAULT_MIXTAPE_CONFIG.cadStyleId,
    botanicalStyleId:
      parsed.botanicalStyleId === 'archival-linen' || parsed.botanicalStyleId === 'night-conservatory'
        ? parsed.botanicalStyleId
        : DEFAULT_MIXTAPE_CONFIG.botanicalStyleId,
    cinemaStyleId:
      parsed.cinemaStyleId === 'noir-silver' || parsed.cinemaStyleId === 'warm-kodak'
        ? parsed.cinemaStyleId
        : DEFAULT_MIXTAPE_CONFIG.cinemaStyleId,
    aviationStyleId:
      parsed.aviationStyleId === 'terminal-dark' || parsed.aviationStyleId === 'lounge-cream'
        ? parsed.aviationStyleId
        : DEFAULT_MIXTAPE_CONFIG.aviationStyleId,
  };
}

export function encodeConfigToShareUrl(config: MixtapeConfig): string {
  const {
    avatarDataUri: _omitAvatar,
    valorantFontDataUri: _omitFont,
    customFonts: _omitCustomFonts,
    ...shareable
  } = config;
  const json = JSON.stringify(shareable);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  const base64Url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#preset=${base64Url}`;
}

export function decodeConfigFromHash(hash: string): MixtapeConfig | null {
  try {
    const match = hash.match(/preset=([A-Za-z0-9_-]+)/);
    if (!match) return null;
    const base64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<MixtapeConfig>;
    return sanitizeConfig(parsed);
  } catch {
    return null;
  }
}

export function isCardVisible(config: MixtapeConfig, filename: string): boolean {
  if (config.templateId === 'mixtape' && filename === 'spine.svg' && !config.showSpine) {
    return false;
  }
  return !config.hiddenCards?.[filename];
}

export function getOrderedCardFilenames(
  config: MixtapeConfig,
  defaultOrder: string[]
): string[] {
  const custom = config.cardOrder?.[config.templateId];
  if (!Array.isArray(custom) || custom.length === 0) {
    return defaultOrder;
  }
  const validSet = new Set(defaultOrder);
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const filename of custom) {
    if (validSet.has(filename) && !seen.has(filename)) {
      ordered.push(filename);
      seen.add(filename);
    }
  }
  for (const filename of defaultOrder) {
    if (!seen.has(filename)) {
      ordered.push(filename);
    }
  }
  return ordered;
}

export function formatLastUpdatedLabel(config: MixtapeConfig): string {
  const parsed = config.lastUpdatedAt ? new Date(config.lastUpdatedAt) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  const isoDate = date.toISOString().slice(0, 10);
  const isoTime = date.toISOString().slice(11, 16);
  return `${isoDate} ${isoTime} UTC`;
}

export function formatSocialLinks(config: MixtapeConfig): {
  kind: 'github' | 'website' | 'linkedin' | 'twitter' | 'email';
  filename:
    | 'link-github.svg'
    | 'link-website.svg'
    | 'link-linkedin.svg'
    | 'link-twitter.svg'
    | 'link-email.svg';
  label: string;
  href: string;
}[] {
  const username = config.username.trim() || 'username';
  const links: {
    kind: 'github' | 'website' | 'linkedin' | 'twitter' | 'email';
    filename:
      | 'link-github.svg'
      | 'link-website.svg'
      | 'link-linkedin.svg'
      | 'link-twitter.svg'
      | 'link-email.svg';
    label: string;
    href: string;
  }[] = [
    {
      kind: 'github',
      filename: 'link-github.svg',
      label: 'GitHub',
      href: `https://github.com/${username}`,
    },
  ];

  const website = config.website.trim();
  if (website) {
    links.push({
      kind: 'website',
      filename: 'link-website.svg',
      label: 'Website',
      href: /^https?:\/\//i.test(website) ? website : `https://${website}`,
    });
  }

  const linkedin = config.linkedin.trim();
  if (linkedin) {
    const href = /^https?:\/\//i.test(linkedin)
      ? linkedin
      : `https://linkedin.com/in/${linkedin.replace(/^@/, '').replace(/^in\//, '')}`;
    links.push({
      kind: 'linkedin',
      filename: 'link-linkedin.svg',
      label: 'LinkedIn',
      href,
    });
  }

  const twitter = config.twitter.trim();
  if (twitter) {
    const href = /^https?:\/\//i.test(twitter)
      ? twitter
      : `https://x.com/${twitter.replace(/^@/, '')}`;
    links.push({
      kind: 'twitter',
      filename: 'link-twitter.svg',
      label: 'X / Twitter',
      href,
    });
  }

  const email = config.email.trim();
  if (email) {
    links.push({
      kind: 'email',
      filename: 'link-email.svg',
      label: 'Email',
      href: email.startsWith('mailto:') ? email : `mailto:${email}`,
    });
  }

  return links;
}

export function loadInitialConfig(): MixtapeConfig {
  try {
    if (typeof window !== 'undefined' && window.location.hash.includes('preset=')) {
      const fromHash = decodeConfigFromHash(window.location.hash);
      if (fromHash) return fromHash;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MIXTAPE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<MixtapeConfig>;
    return sanitizeConfig(parsed);
  } catch {
    return DEFAULT_MIXTAPE_CONFIG;
  }
}

export function saveConfig(config: MixtapeConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota issues when large custom avatar data URIs are set
  }
}

export function clearSavedConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
