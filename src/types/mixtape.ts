export interface TrackItem {
  id: string;
  name: string;
  description: string;
  stars: number;
  language: string;
  languageColor: string;
  url: string;
}

export interface GenreItem {
  name: string;
  percent: number;
  color: string;
}

export type ReadmeTemplateId = 'mixtape' | 'holo' | 'metro' | 'solar' | 'galaxy' | 'pixel' | 'signal' | 'circuit';

export type CircuitStyleId = 'cyberpunk' | 'obsidian';

export interface CircuitStylePreset {
  id: CircuitStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export const CIRCUIT_STYLE_PRESETS: Record<CircuitStyleId, CircuitStylePreset> = {
  cyberpunk: {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    description:
      'High-voltage neon-noir chassis with electric cyan, hot magenta, violet, and acid-yellow accents across every card',
    swatches: ['#080614', '#42e8e0', '#ff2e97', '#facc15'],
  },
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian PCB',
    description:
      'Clean dark-silicon default circuit theme with precision cyan traces, steel-teal rails, and zero neon noise',
    swatches: ['#070b12', '#0d1522', '#1c3b4a', '#42e8e0'],
  },
};

export type ThemePresetId = 'classic' | 'chrome' | 'crimson' | 'studio-mono';

export interface ThemePalette {
  id: ThemePresetId;
  label: string;
  description: string;
  deckBg: string;
  deckBorder: string;
  shellColor: string;
  labelBg: string;
  stripe1: string;
  stripe2: string;
  stripe3: string;
  spectrumColor: string;
  spectrumAccent: string;
  cardPaper: string;
  cardInk: string;
  cardMuted: string;
  cardDivider: string;
  headerBand: string;
  headerPinstripe: string;
  barFill: string;
  barTrack: string;
  eqBarPrimary: string;
  eqBarPeak: string;
}

export interface MixtapeConfig {
  templateId: ReadmeTemplateId;
  username: string;
  displayName: string;
  tapeEdition: string;
  bio: string;
  location: string;
  role: string;
  website: string;
  followers: number;
  repoCount: number;
  totalStars: number;
  yearsActive: number;
  avatarDataUri: string;
  nowPlayingIndex: number;
  tracks: TrackItem[];
  genres: GenreItem[];
  currentStreak: number;
  longestStreak: number;
  totalContributions: number;
  pullRequests: number;
  recentCommits: string[];
  weeklyBars: number[];
  themeId: ThemePresetId;
  circuitStyleId: CircuitStyleId;
  animateReels: boolean;
  animateSpine: boolean;
  showSpine: boolean;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePalette> = {
  classic: {
    id: 'classic',
    label: 'Classic C-90',
    description: 'Exact video look — dark graphite deck, archival cream paper, steel blue headers, retro multi-color VU blocks',
    deckBg: '#12171e',
    deckBorder: '#242c37',
    shellColor: '#1b222c',
    labelBg: '#f3efe6',
    stripe1: '#4a7fb5',
    stripe2: '#e5a93b',
    stripe3: '#d66b47',
    spectrumColor: '#4882bc',
    spectrumAccent: '#5ea0e0',
    cardPaper: '#f3efe6',
    cardInk: '#171b20',
    cardMuted: '#656c76',
    cardDivider: '#dfd9cc',
    headerBand: '#467ab0',
    headerPinstripe: '#467ab0',
    barFill: '#4a7fb5',
    barTrack: '#e4dfd2',
    eqBarPrimary: '#467ab0',
    eqBarPeak: '#e5a93b',
  },
  chrome: {
    id: 'chrome',
    label: 'Chrome Type II',
    description: 'Cool archival stock with deep slate bands and cyan equalizer bars',
    deckBg: '#0f1318',
    deckBorder: '#242c37',
    shellColor: '#1a212a',
    labelBg: '#edf1f5',
    stripe1: '#233b5d',
    stripe2: '#38bdf8',
    stripe3: '#6366f1',
    spectrumColor: '#38bdf8',
    spectrumAccent: '#818cf8',
    cardPaper: '#f0f3f7',
    cardInk: '#111827',
    cardMuted: '#526071',
    cardDivider: '#d8e0e8',
    headerBand: '#233b5d',
    headerPinstripe: '#233b5d',
    barFill: '#3b82f6',
    barTrack: '#dce3eb',
    eqBarPrimary: '#233b5d',
    eqBarPeak: '#0ea5e9',
  },
  crimson: {
    id: 'crimson',
    label: 'TDK Crimson',
    description: 'Warm newsprint stock with vermilion headers and copper VU meters',
    deckBg: '#151212',
    deckBorder: '#2e2626',
    shellColor: '#221c1c',
    labelBg: '#f5efe6',
    stripe1: '#b83d32',
    stripe2: '#e5a93b',
    stripe3: '#4a7fb5',
    spectrumColor: '#e0664a',
    spectrumAccent: '#f59e0b',
    cardPaper: '#f5efe6',
    cardInk: '#1b1716',
    cardMuted: '#635956',
    cardDivider: '#e3dad0',
    headerBand: '#b83d32',
    headerPinstripe: '#b83d32',
    barFill: '#d96b38',
    barTrack: '#e6ddd2',
    eqBarPrimary: '#b83d32',
    eqBarPeak: '#e5a93b',
  },
  'studio-mono': {
    id: 'studio-mono',
    label: 'Studio Mono',
    description: 'High-contrast graphite and bone editorial edition',
    deckBg: '#111214',
    deckBorder: '#27292e',
    shellColor: '#1c1e23',
    labelBg: '#f0efe9',
    stripe1: '#1e2126',
    stripe2: '#646972',
    stripe3: '#a3a8b0',
    spectrumColor: '#cbd5e1',
    spectrumAccent: '#94a3b8',
    cardPaper: '#f2f1ec',
    cardInk: '#141517',
    cardMuted: '#5d6067',
    cardDivider: '#dcdad3',
    headerBand: '#1e2126',
    headerPinstripe: '#1e2126',
    barFill: '#2c3038',
    barTrack: '#e1dfd8',
    eqBarPrimary: '#2c3038',
    eqBarPeak: '#64748b',
  },
};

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

// Default profile faithfully matching the exact cassette mixtape layout in the reference video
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
