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

export type ReadmeTemplateId =
  | 'mixtape'
  | 'holo'
  | 'metro'
  | 'solar'
  | 'galaxy'
  | 'pixel'
  | 'signal'
  | 'circuit'
  | 'anime'
  | 'valorant'
  | 'gtavi'
  | 'f1'
  | 'classicos'
  | 'vinyl'
  | 'grimoire'
  | 'broadsheet'
  | 'apollo'
  | 'chrono'
  | 'ukiyoe'
  | 'cad'
  | 'botanical'
  | 'cinema'
  | 'aviation'
  | 'bento'
  | 'dossier'
  | 'horizon'
  | 'matrix'
  | 'sketchbook'
  | 'squares'
  | 'terminal'
  | 'aurora'
  | 'commitcity';

export type CircuitStyleId = 'cyberpunk' | 'obsidian' | 'ceramic-pcb';

export interface CircuitStylePreset {
  id: CircuitStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export type AnimeStyleId = 'sakura-night' | 'manga-ink';

export interface AnimeStylePreset {
  id: AnimeStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export type ValorantStyleId = 'protocol-crimson' | 'radianite-light' | 'rank-edition';

export type ValorantRankId =
  | 'auto'
  | 'iron'
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'diamond'
  | 'ascendant'
  | 'immortal'
  | 'radiant';

export type ConcreteValorantRankId = Exclude<ValorantRankId, 'auto'>;

export interface ValorantRankMeta {
  id: ConcreteValorantRankId;
  label: string;
  title: string;
  tier: string;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  gridLine: string;
  watermark: string;
  primary: string;
  primaryDim: string;
  secondary: string;
  secondaryDim: string;
  gold: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

export interface ValorantStylePreset {
  id: ValorantStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export type GtaViStyleId = 'vice-sunset' | 'leonida-night' | 'ocean-drive-day';

export interface GtaViStylePreset {
  id: GtaViStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export interface DualStylePreset<T extends string> {
  id: T;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

export type F1StyleId = 'carbon-telemetry' | 'heritage-racing' | 'paddock-white';
export type ClassicOsStyleId = 'mac-classic' | 'phosphor-crt';
export type VinylStyleId = 'warm-walnut' | 'midnight-pressing' | 'studio-ivory';
export type GrimoireStyleId = 'obsidian-slate' | 'parchment-ink';
export type BroadsheetStyleId = 'archival-newsprint' | 'noir-edition';
export type ApolloStyleId = 'flight-deck' | 'blueprint' | 'mission-manual';
export type HoloStyleId = 'prismatic-dark' | 'pearl-foil';
export type MetroStyleId = 'night-transit' | 'daylight-map';
export type SolarStyleId = 'deep-space' | 'observatory-chart';
export type GalaxyStyleId = 'nebula-aurora' | 'solar-dust' | 'celestial-ivory';
export type PixelStyleId = 'midnight-room' | 'amber-crt' | 'sunlit-studio';
export type SignalStyleId = 'midnight-blueprint' | 'radar-emerald' | 'daylight-telemetry';
export type ChronoStyleId = 'slate-steel' | 'ivory-dial';
export type UkiyoeStyleId = 'washi-vermilion' | 'sumi-indigo';
export type CadStyleId = 'prussian-blue' | 'graphite-vellum';
export type BotanicalStyleId = 'archival-linen' | 'night-conservatory';
export type CinemaStyleId = 'noir-silver' | 'warm-kodak' | 'daylight-contact';
export type AviationStyleId = 'terminal-dark' | 'lounge-cream';
export type BentoStyleId = 'midnight-dark' | 'clean-light';
export type DossierStyleId = 'midnight-radar' | 'daylight-blueprint';
export type HorizonStyleId = 'twilight-alpine' | 'alpine-sunrise';
export type MatrixStyleId = 'obsidian-matrix' | 'prism-blueprint';
export type SketchStyleId = 'dot-grid-paper' | 'chalkboard-dark';
export type SquaresStyleId = 'crimson-dark' | 'crimson-light';
export type TerminalStyleId = 'crt-dark' | 'paper-tty';
export type AuroraStyleId = 'midnight-glass' | 'pearl-glass';
export type CommitCityStyleId = 'night-skyline' | 'daylight-skyline';

export type ThemePresetId = 'classic' | 'chrome' | 'crimson' | 'studio-mono' | 'daylight-deck';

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

export type CustomFontScope = 'display' | 'all' | 'full';

export type AdaptiveColorStrategy = 'github-toggle' | 'os-picture';

export interface CustomFontConfig {
  dataUri: string;
  name: string;
  scope: CustomFontScope;
  skipLinkButtons?: boolean;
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
  linkedin: string;
  twitter: string;
  email: string;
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
  animeStyleId: AnimeStyleId;
  valorantStyleId: ValorantStyleId;
  valorantRankId: ValorantRankId;
  valorantFontDataUri?: string;
  valorantFontName?: string;
  valorantFontScope?: CustomFontScope;
  customFonts?: Partial<Record<ReadmeTemplateId | 'global', CustomFontConfig>>;
  accentOverrides?: Partial<Record<ReadmeTemplateId | 'global', string>>;
  adaptiveColorScheme?: boolean;
  adaptiveColorStrategy?: AdaptiveColorStrategy;
  gtaViStyleId: GtaViStyleId;
  f1StyleId: F1StyleId;
  classicOsStyleId: ClassicOsStyleId;
  vinylStyleId: VinylStyleId;
  grimoireStyleId: GrimoireStyleId;
  broadsheetStyleId: BroadsheetStyleId;
  apolloStyleId: ApolloStyleId;
  holoStyleId: HoloStyleId;
  metroStyleId: MetroStyleId;
  solarStyleId: SolarStyleId;
  galaxyStyleId: GalaxyStyleId;
  pixelStyleId: PixelStyleId;
  signalStyleId: SignalStyleId;
  chronoStyleId: ChronoStyleId;
  ukiyoeStyleId: UkiyoeStyleId;
  cadStyleId: CadStyleId;
  botanicalStyleId: BotanicalStyleId;
  cinemaStyleId: CinemaStyleId;
  aviationStyleId: AviationStyleId;
  bentoStyleId: BentoStyleId;
  dossierStyleId: DossierStyleId;
  horizonStyleId: HorizonStyleId;
  matrixStyleId: MatrixStyleId;
  sketchStyleId: SketchStyleId;
  squaresStyleId: SquaresStyleId;
  terminalStyleId: TerminalStyleId;
  auroraStyleId: AuroraStyleId;
  commitCityStyleId: CommitCityStyleId;
  hiddenCards: Record<string, boolean>;
  cardOrder: Partial<Record<ReadmeTemplateId, string[]>>;
  lastUpdatedAt?: string;
  workflow: WorkflowSettings;
  animateReels: boolean;
  animateSpine: boolean;
  showSpine: boolean;
}

export type WorkflowSchedule = '6h' | '12h' | 'daily' | 'weekly';

export interface WorkflowSettings {
  enabled: boolean;
  schedule: WorkflowSchedule;
  syncProfile: boolean;
  syncStats: boolean;
  syncTracks: boolean;
  syncLanguages: boolean;
  syncCommits: boolean;
  useGraphQL: boolean;
  usePinnedRepos: boolean;
  syncAvatar: boolean;
  rotateThemes: boolean;
  rotationPool: ReadmeTemplateId[];
  branch: string;
  commitMessage: string;
  showLastUpdated: boolean;
}

export type WorkspaceView = 'preview' | 'markdown' | 'svgs' | 'workflow';

export type EditorTab = 'profile' | 'tracks' | 'genres' | 'activity' | 'style' | 'presets';

export type GeneratedSvgMap = Record<string, string>;

export interface GeneratedLinkButtonsBundle {
  'link-github.svg': string;
  'link-website.svg': string;
  'link-linkedin.svg': string;
  'link-twitter.svg': string;
  'link-email.svg': string;
}

export interface TemplateSvgFileMeta {
  title: string;
  subtitle: string;
  halfWidth?: boolean;
}

export interface TemplateUiMeta {
  tabs: { id: EditorTab; label: string }[];
  bioLabel: string;
  avatarLabel: string;
  avatarHelp: string;
  showTapeEdition: boolean;
  showYearsActive: boolean;
  showLocationRole: boolean;
  showAvatar: boolean;
  showWeeklyCurve: boolean;
  tracksHint: string;
  addTrackLabel: string;
  trackPrefix: string;
  showNowSpinning: boolean;
  addGenreLabel: string;
  streakLabel: string;
  longestLabel: string;
  totalLabel: string;
  curveLabel: string;
  motionLabel: string;
}
