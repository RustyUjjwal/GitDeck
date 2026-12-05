import { MixtapeConfig, ReadmeTemplateId } from '../types/studio';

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
]);

function parseTemplateId(val: unknown): ReadmeTemplateId {
  return typeof val === 'string' && VALID_TEMPLATE_IDS.has(val)
    ? (val as ReadmeTemplateId)
    : 'mixtape';
}

export function loadInitialConfig(): MixtapeConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MIXTAPE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<MixtapeConfig>;
    return {
      ...DEFAULT_MIXTAPE_CONFIG,
      ...parsed,
      templateId: parseTemplateId(parsed.templateId),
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
    };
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
