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
  | 'circuit';

export type CircuitStyleId = 'cyberpunk' | 'obsidian';

export interface CircuitStylePreset {
  id: CircuitStyleId;
  label: string;
  description: string;
  swatches: [string, string, string, string];
}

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

export type WorkspaceView = 'preview' | 'markdown' | 'svgs';

export type EditorTab = 'profile' | 'tracks' | 'genres' | 'activity' | 'style';

export type GeneratedSvgMap = Record<string, string>;

export interface GeneratedLinkButtonsBundle {
  'link-github.svg': string;
  'link-website.svg': string;
}

export interface TemplateSvgFileMeta {
  title: string;
  subtitle: string;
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
