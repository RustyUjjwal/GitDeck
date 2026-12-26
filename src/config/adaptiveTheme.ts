import { MixtapeConfig, ReadmeTemplateId } from '../types/studio';

export interface AdaptiveStylePair {
  styleKey: keyof MixtapeConfig;
  darkId: string;
  lightId: string;
  darkLabel: string;
  lightLabel: string;
  isTrueDarkLight: boolean;
}

export const ADAPTIVE_THEME_PAIRS: Record<ReadmeTemplateId, AdaptiveStylePair> = {
  mixtape: {
    styleKey: 'themeId',
    darkId: 'classic',
    lightId: 'daylight-deck',
    darkLabel: 'Classic C-90',
    lightLabel: 'Daylight Deck',
    isTrueDarkLight: true,
  },
  holo: {
    styleKey: 'holoStyleId',
    darkId: 'prismatic-dark',
    lightId: 'pearl-foil',
    darkLabel: 'Prismatic Obsidian',
    lightLabel: 'Pearl Edition',
    isTrueDarkLight: true,
  },
  metro: {
    styleKey: 'metroStyleId',
    darkId: 'night-transit',
    lightId: 'daylight-map',
    darkLabel: 'Night Transit',
    lightLabel: 'Daylight Map',
    isTrueDarkLight: true,
  },
  solar: {
    styleKey: 'solarStyleId',
    darkId: 'deep-space',
    lightId: 'observatory-chart',
    darkLabel: 'Deep Space',
    lightLabel: 'Celestial Atlas',
    isTrueDarkLight: true,
  },
  galaxy: {
    styleKey: 'galaxyStyleId',
    darkId: 'nebula-aurora',
    lightId: 'celestial-ivory',
    darkLabel: 'Nebula Aurora',
    lightLabel: 'Celestial Ivory',
    isTrueDarkLight: true,
  },
  pixel: {
    styleKey: 'pixelStyleId',
    darkId: 'midnight-room',
    lightId: 'sunlit-studio',
    darkLabel: 'Midnight Room',
    lightLabel: 'Sunlit Studio',
    isTrueDarkLight: true,
  },
  signal: {
    styleKey: 'signalStyleId',
    darkId: 'midnight-blueprint',
    lightId: 'daylight-telemetry',
    darkLabel: 'Midnight Blueprint',
    lightLabel: 'Daylight Telemetry',
    isTrueDarkLight: true,
  },
  circuit: {
    styleKey: 'circuitStyleId',
    darkId: 'obsidian',
    lightId: 'ceramic-pcb',
    darkLabel: 'Obsidian PCB',
    lightLabel: 'Ceramic PCB',
    isTrueDarkLight: true,
  },
  anime: {
    styleKey: 'animeStyleId',
    darkId: 'sakura-night',
    lightId: 'manga-ink',
    darkLabel: 'Sakura Night',
    lightLabel: 'Manga Ink',
    isTrueDarkLight: true,
  },
  valorant: {
    styleKey: 'valorantStyleId',
    darkId: 'protocol-crimson',
    lightId: 'radianite-light',
    darkLabel: 'Protocol Crimson',
    lightLabel: 'Radianite Light',
    isTrueDarkLight: true,
  },
  gtavi: {
    styleKey: 'gtaViStyleId',
    darkId: 'leonida-night',
    lightId: 'ocean-drive-day',
    darkLabel: 'Leonida Night',
    lightLabel: 'Ocean Drive Day',
    isTrueDarkLight: true,
  },
  f1: {
    styleKey: 'f1StyleId',
    darkId: 'carbon-telemetry',
    lightId: 'paddock-white',
    darkLabel: 'Carbon Telemetry',
    lightLabel: 'Paddock White',
    isTrueDarkLight: true,
  },
  classicos: {
    styleKey: 'classicOsStyleId',
    darkId: 'phosphor-crt',
    lightId: 'mac-classic',
    darkLabel: 'Phosphor CRT',
    lightLabel: 'Macintosh Classic',
    isTrueDarkLight: true,
  },
  vinyl: {
    styleKey: 'vinylStyleId',
    darkId: 'midnight-pressing',
    lightId: 'studio-ivory',
    darkLabel: 'Midnight Pressing',
    lightLabel: 'Studio Ivory',
    isTrueDarkLight: true,
  },
  grimoire: {
    styleKey: 'grimoireStyleId',
    darkId: 'obsidian-slate',
    lightId: 'parchment-ink',
    darkLabel: 'Obsidian Slate',
    lightLabel: 'Parchment Ink',
    isTrueDarkLight: true,
  },
  broadsheet: {
    styleKey: 'broadsheetStyleId',
    darkId: 'noir-edition',
    lightId: 'archival-newsprint',
    darkLabel: 'Noir Edition',
    lightLabel: 'Archival Newsprint',
    isTrueDarkLight: true,
  },
  apollo: {
    styleKey: 'apolloStyleId',
    darkId: 'flight-deck',
    lightId: 'mission-manual',
    darkLabel: 'Flight Deck',
    lightLabel: 'Mission Manual',
    isTrueDarkLight: true,
  },
  chrono: {
    styleKey: 'chronoStyleId',
    darkId: 'slate-steel',
    lightId: 'ivory-dial',
    darkLabel: 'Slate Steel',
    lightLabel: 'Ivory Dress Dial',
    isTrueDarkLight: true,
  },
  ukiyoe: {
    styleKey: 'ukiyoeStyleId',
    darkId: 'sumi-indigo',
    lightId: 'washi-vermilion',
    darkLabel: 'Sumi Indigo',
    lightLabel: 'Washi Vermilion',
    isTrueDarkLight: true,
  },
  cad: {
    styleKey: 'cadStyleId',
    darkId: 'prussian-blue',
    lightId: 'graphite-vellum',
    darkLabel: 'Prussian Blueprint',
    lightLabel: 'Graphite Vellum',
    isTrueDarkLight: true,
  },
  botanical: {
    styleKey: 'botanicalStyleId',
    darkId: 'night-conservatory',
    lightId: 'archival-linen',
    darkLabel: 'Night Conservatory',
    lightLabel: 'Archival Linen',
    isTrueDarkLight: true,
  },
  cinema: {
    styleKey: 'cinemaStyleId',
    darkId: 'noir-silver',
    lightId: 'daylight-contact',
    darkLabel: 'Noir Silver',
    lightLabel: 'Daylight Contact',
    isTrueDarkLight: true,
  },
  aviation: {
    styleKey: 'aviationStyleId',
    darkId: 'terminal-dark',
    lightId: 'lounge-cream',
    darkLabel: 'Terminal Dark',
    lightLabel: 'Lounge Cream',
    isTrueDarkLight: true,
  },
  bento: {
    styleKey: 'bentoStyleId',
    darkId: 'midnight-dark',
    lightId: 'clean-light',
    darkLabel: 'Midnight Dark',
    lightLabel: 'Clean Light',
    isTrueDarkLight: true,
  },
  dossier: {
    styleKey: 'dossierStyleId',
    darkId: 'midnight-radar',
    lightId: 'daylight-blueprint',
    darkLabel: 'Midnight Radar',
    lightLabel: 'Daylight Blueprint',
    isTrueDarkLight: true,
  },
  horizon: {
    styleKey: 'horizonStyleId',
    darkId: 'twilight-alpine',
    lightId: 'alpine-sunrise',
    darkLabel: 'Twilight Alpine',
    lightLabel: 'Alpine Sunrise',
    isTrueDarkLight: true,
  },
  matrix: {
    styleKey: 'matrixStyleId',
    darkId: 'obsidian-matrix',
    lightId: 'prism-blueprint',
    darkLabel: 'Obsidian Matrix',
    lightLabel: 'Prism Blueprint',
    isTrueDarkLight: true,
  },
  sketchbook: {
    styleKey: 'sketchStyleId',
    darkId: 'chalkboard-dark',
    lightId: 'dot-grid-paper',
    darkLabel: 'Chalkboard Dark',
    lightLabel: 'Dot-Grid Paper',
    isTrueDarkLight: true,
  },
  squares: {
    styleKey: 'squaresStyleId',
    darkId: 'crimson-dark',
    lightId: 'crimson-light',
    darkLabel: 'Crimson Dark',
    lightLabel: 'Crimson Light',
    isTrueDarkLight: true,
  },
  terminal: {
    styleKey: 'terminalStyleId',
    darkId: 'crt-dark',
    lightId: 'paper-tty',
    darkLabel: 'CRT Dark',
    lightLabel: 'Paper TTY',
    isTrueDarkLight: true,
  },
  aurora: {
    styleKey: 'auroraStyleId',
    darkId: 'midnight-glass',
    lightId: 'pearl-glass',
    darkLabel: 'Midnight Glass',
    lightLabel: 'Pearl Glass',
    isTrueDarkLight: true,
  },
  commitcity: {
    styleKey: 'commitCityStyleId',
    darkId: 'night-skyline',
    lightId: 'daylight-skyline',
    darkLabel: 'Night Skyline',
    lightLabel: 'Daylight Skyline',
    isTrueDarkLight: true,
  },
};

export function getAdaptiveThemePair(templateId: ReadmeTemplateId): AdaptiveStylePair {
  return ADAPTIVE_THEME_PAIRS[templateId];
}

export function getConfigForColorScheme(
  config: MixtapeConfig,
  scheme: 'dark' | 'light'
): MixtapeConfig {
  const pair = ADAPTIVE_THEME_PAIRS[config.templateId];
  const targetStyleId = scheme === 'dark' ? pair.darkId : pair.lightId;
  // For Valorant Rank Prestige in dark mode, preserve rank-edition if user chose it
  if (
    config.templateId === 'valorant' &&
    scheme === 'dark' &&
    config.valorantStyleId === 'rank-edition'
  ) {
    return config;
  }
  return {
    ...config,
    [pair.styleKey]: targetStyleId,
  };
}

export function resolveAdaptiveConfigs(config: MixtapeConfig): {
  pair: AdaptiveStylePair;
  darkConfig: MixtapeConfig;
  lightConfig: MixtapeConfig;
} {
  const pair = ADAPTIVE_THEME_PAIRS[config.templateId];
  return {
    pair,
    darkConfig: getConfigForColorScheme(config, 'dark'),
    lightConfig: getConfigForColorScheme(config, 'light'),
  };
}
