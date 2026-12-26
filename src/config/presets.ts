import {
  AnimeStyleId,
  AnimeStylePreset,
  ApolloStyleId,
  AuroraStyleId,
  AviationStyleId,
  BentoStyleId,
  BotanicalStyleId,
  BroadsheetStyleId,
  CadStyleId,
  ChronoStyleId,
  CinemaStyleId,
  CircuitStyleId,
  CircuitStylePreset,
  ClassicOsStyleId,
  CommitCityStyleId,
  ConcreteValorantRankId,
  DossierStyleId,
  DualStylePreset,
  F1StyleId,
  GalaxyStyleId,
  GrimoireStyleId,
  GtaViStyleId,
  GtaViStylePreset,
  HoloStyleId,
  HorizonStyleId,
  MatrixStyleId,
  MetroStyleId,
  MixtapeConfig,
  PixelStyleId,
  SignalStyleId,
  SketchStyleId,
  SolarStyleId,
  SquaresStyleId,
  TerminalStyleId,
  ThemePalette,
  ThemePresetId,
  UkiyoeStyleId,
  ValorantRankMeta,
  ValorantStyleId,
  ValorantStylePreset,
  VinylStyleId,
} from '../types/studio';

export const CHRONO_STYLE_PRESETS: Record<ChronoStyleId, DualStylePreset<ChronoStyleId>> = {
  'slate-steel': {
    id: 'slate-steel',
    label: 'Slate Steel',
    description:
      'Brushed anthracite steel watch dial with champagne brass hands, machined subdials, and crisp silver indices',
    swatches: ['#101318', '#171c24', '#d4af70', '#8fa3b8'],
  },
  'ivory-dial': {
    id: 'ivory-dial',
    label: 'Ivory Dress Dial',
    description:
      'Warm enamel ivory horology dial with thermally blued steel hands, bronze tracks, and deep slate numerals',
    swatches: ['#f5f1e8', '#ece6d9', '#2b4d7d', '#9c6e3b'],
  },
};

export const UKIYOE_STYLE_PRESETS: Record<UkiyoeStyleId, DualStylePreset<UkiyoeStyleId>> = {
  'washi-vermilion': {
    id: 'washi-vermilion',
    label: 'Washi Vermilion',
    description:
      'Handmade archival washi paper with sumi-ink mountain lines, Prussian wave blue, and traditional hanko vermilion seals',
    swatches: ['#f4ede0', '#1d1c1a', '#b93b2f', '#31526d'],
  },
  'sumi-indigo': {
    id: 'sumi-indigo',
    label: 'Sumi Indigo',
    description:
      'Moonlit indigo woodblock print with mist-silver ink, muted persimmon seal accents, and calm sage-jade highlights',
    swatches: ['#101724', '#182234', '#c9654a', '#63a692'],
  },
};

export const CAD_STYLE_PRESETS: Record<CadStyleId, DualStylePreset<CadStyleId>> = {
  'prussian-blue': {
    id: 'prussian-blue',
    label: 'Prussian Blueprint',
    description:
      'Classic cyanotype architectural blueprint with chalk-white linework, orthographic grids, and amber dimension callouts',
    swatches: ['#0e2642', '#143356', '#72bde8', '#e2a656'],
  },
  'graphite-vellum': {
    id: 'graphite-vellum',
    label: 'Graphite Vellum',
    description:
      'Drafting-table vellum sheet with technical-pen charcoal lines, architectural slate blue, and subtle crimson revision marks',
    swatches: ['#f4f0e6', '#eae4d7', '#2b5582', '#b3433a'],
  },
};

export const BOTANICAL_STYLE_PRESETS: Record<
  BotanicalStyleId,
  DualStylePreset<BotanicalStyleId>
> = {
  'archival-linen': {
    id: 'archival-linen',
    label: 'Archival Linen',
    description:
      'Pressed herbarium journal on warm linen stock with botanical forest ink, sage washes, and dried ochre annotations',
    swatches: ['#f4efe3', '#ebe4d3', '#497354', '#b37a3a'],
  },
  'night-conservatory': {
    id: 'night-conservatory',
    label: 'Night Conservatory',
    description:
      'Botanical glasshouse at dusk with deep moss slate, soft fern green accents, warm bone ink, and muted marigold notes',
    swatches: ['#101915', '#17241e', '#6ea87e', '#d19854'],
  },
};

export const CINEMA_STYLE_PRESETS: Record<CinemaStyleId, DualStylePreset<CinemaStyleId>> = {
  'noir-silver': {
    id: 'noir-silver',
    label: 'Noir Silver',
    description:
      '35mm darkroom silver-gelatin film stock with sprocket perforations, studio slate frames, and projector amber highlights',
    swatches: ['#101216', '#181b21', '#d89b4e', '#94a0b2'],
  },
  'warm-kodak': {
    id: 'warm-kodak',
    label: 'Warm Kodak',
    description:
      'Vintage cinema print stock in rich espresso-charcoal with warm film gold, parchment captions, and muted cinema crimson',
    swatches: ['#181412', '#231d19', '#dfa44a', '#c25748'],
  },
  'daylight-contact': {
    id: 'daylight-contact',
    label: 'Daylight Contact',
    description:
      'Bright archival light-table contact sheet on warm ivory paper with charcoal sprocket frames, deep amber markers, and slate credits',
    swatches: ['#f5f1e8', '#eae3d5', '#b56e1e', '#8f3a2e'],
  },
};

export const AVIATION_STYLE_PRESETS: Record<AviationStyleId, DualStylePreset<AviationStyleId>> = {
  'terminal-dark': {
    id: 'terminal-dark',
    label: 'Terminal Dark',
    description:
      'Departure-lounge split-flap board in deep charcoal slate with warm boarding amber, runway teal, and crisp white flight codes',
    swatches: ['#0f141c', '#171f2b', '#e2a848', '#4faea8'],
  },
  'lounge-cream': {
    id: 'lounge-cream',
    label: 'Lounge Cream',
    description:
      'First-class archival paper boarding pass with deep aviation navy ink, boarding-gate crimson, and brushed brass trim',
    swatches: ['#f6f2e8', '#ebe5d7', '#1c314f', '#b84239'],
  },
};

export const HOLO_STYLE_PRESETS: Record<HoloStyleId, DualStylePreset<HoloStyleId>> = {
  'prismatic-dark': {
    id: 'prismatic-dark',
    label: 'Prismatic Obsidian',
    description:
      'Midnight obsidian collector card with iridescent rainbow foil borders, diagonal shimmer, and gem-lit power readouts',
    swatches: ['#0d0b18', '#131020', '#38bdf8', '#c084fc'],
  },
  'pearl-foil': {
    id: 'pearl-foil',
    label: 'Pearl Edition',
    description:
      'Gallery-grade pearl ivory collector stock with soft prismatic foil trim, crisp obsidian ink, and refined jewel accents',
    swatches: ['#f6f4ef', '#ffffff', '#0284c7', '#a855f7'],
  },
};

export const METRO_STYLE_PRESETS: Record<MetroStyleId, DualStylePreset<MetroStyleId>> = {
  'night-transit': {
    id: 'night-transit',
    label: 'Night Transit',
    description:
      'Dark underground transit schematic with glowing subway tracks, crisp station stops, and cool transit-blue timetables',
    swatches: ['#0b0f16', '#0e131b', '#3b82f6', '#38bdf8'],
  },
  'daylight-map': {
    id: 'daylight-map',
    label: 'Daylight Map',
    description:
      'Classic archival paper subway diagram in warm ivory stock, high-contrast charcoal stations, and crisp color-coded lines',
    swatches: ['#f6f3eb', '#fbfaf6', '#141923', '#2563eb'],
  },
};

export const SOLAR_STYLE_PRESETS: Record<SolarStyleId, DualStylePreset<SolarStyleId>> = {
  'deep-space': {
    id: 'deep-space',
    label: 'Deep Space',
    description:
      'Midnight cosmos starfield with glowing golden sun corona, orbiting language planets, and blue-to-gold orbit heatmap',
    swatches: ['#070a14', '#0a0f1c', '#fbbf24', '#38bdf8'],
  },
  'observatory-chart': {
    id: 'observatory-chart',
    label: 'Celestial Atlas',
    description:
      'Antique astronomical star chart on warm archival parchment with indigo ink orbits, antique brass sun rings, and slate stars',
    swatches: ['#f4efe2', '#faf7ef', '#162033', '#b87324'],
  },
};

export const GALAXY_STYLE_PRESETS: Record<GalaxyStyleId, DualStylePreset<GalaxyStyleId>> = {
  'nebula-aurora': {
    id: 'nebula-aurora',
    label: 'Nebula Aurora',
    description:
      'Deep indigo starfield with luminous violet-teal aurora glows, spiral language arms, and frosted dark terminal cards',
    swatches: ['#070a1b', '#090d22', '#818cf8', '#14b8a6'],
  },
  'solar-dust': {
    id: 'solar-dust',
    label: 'Amber Supernova',
    description:
      'Warm obsidian-espresso cosmos with champagne-gold galactic core, copper nebula clouds, and calm bronze terminal framing',
    swatches: ['#120e0c', '#1a1411', '#e0a458', '#c96f53'],
  },
  'celestial-ivory': {
    id: 'celestial-ivory',
    label: 'Celestial Ivory',
    description:
      'Luminous alabaster star chart with deep sapphire spiral arms, crisp indigo telemetry panels, and muted sea-teal nebulae',
    swatches: ['#f4f6fb', '#ffffff', '#4338ca', '#0d9488'],
  },
};

export const PIXEL_STYLE_PRESETS: Record<PixelStyleId, DualStylePreset<PixelStyleId>> = {
  'midnight-room': {
    id: 'midnight-room',
    label: 'Midnight Room',
    description:
      'Cozy late-night pixel studio with indigo striped wallpaper, moonlit window, and classic phosphor-green commit CRT',
    swatches: ['#171f33', '#11151d', '#4ade80', '#f7d969'],
  },
  'amber-crt': {
    id: 'amber-crt',
    label: 'Amber Terminal',
    description:
      'Warm vintage 1980s study with espresso-umber walls, twilight dusk window, and rich amber-phosphor monitor & activity grid',
    swatches: ['#1f1916', '#161311', '#e5a54b', '#d97757'],
  },
  'sunlit-studio': {
    id: 'sunlit-studio',
    label: 'Sunlit Studio',
    description:
      'Bright daytime pixel study with warm cream striped wallpaper, blue-sky window, beige retro workstation, and crisp forest-green grid',
    swatches: ['#f5f0e6', '#fffdf8', '#15803d', '#d97706'],
  },
};

export const SIGNAL_STYLE_PRESETS: Record<SignalStyleId, DualStylePreset<SignalStyleId>> = {
  'midnight-blueprint': {
    id: 'midnight-blueprint',
    label: 'Midnight Blueprint',
    description:
      'Deep cobalt architectural telemetry blueprint with rotating radar rings, sky-blue scanner sweep, and luminous star dots',
    swatches: ['#060a16', '#070b18', '#4c82f7', '#60a5fa'],
  },
  'radar-emerald': {
    id: 'radar-emerald',
    label: 'Radar Emerald',
    description:
      'Calm dark-forest telemetry console with jade grid lines, soft mint radar rings, and emerald contribution starlight',
    swatches: ['#07120f', '#091713', '#34d399', '#5eead4'],
  },
  'daylight-telemetry': {
    id: 'daylight-telemetry',
    label: 'Daylight Telemetry',
    description:
      'Crisp technical drafting sheet in cool alabaster white with precision cobalt scan rings, deep navy ink, and azure telemetry dots',
    swatches: ['#f4f7fc', '#ffffff', '#2563eb', '#0284c7'],
  },
};

export const F1_STYLE_PRESETS: Record<F1StyleId, DualStylePreset<F1StyleId>> = {
  'carbon-telemetry': {
    id: 'carbon-telemetry',
    label: 'Carbon Telemetry',
    description:
      'Dark pit-wall carbon chassis with racing crimson sector markers, purple fastest-lap highlights, and pit telemetry readouts',
    swatches: ['#0d1015', '#171c24', '#dc2626', '#a855f7'],
  },
  'heritage-racing': {
    id: 'heritage-racing',
    label: 'Heritage Racing',
    description:
      'Classic British racing green and warm cream livery with brass timing ticks and vintage paddock stripes',
    swatches: ['#0d1f19', '#163027', '#d4a853', '#ede6d6'],
  },
  'paddock-white': {
    id: 'paddock-white',
    label: 'Paddock White',
    description:
      'Crisp factory-white motorsport telemetry livery with racing crimson stripes, carbon-slate numerals, and purple fastest-lap badges',
    swatches: ['#f6f7f9', '#ffffff', '#d62828', '#7c3aed'],
  },
};

export const CLASSICOS_STYLE_PRESETS: Record<
  ClassicOsStyleId,
  DualStylePreset<ClassicOsStyleId>
> = {
  'mac-classic': {
    id: 'mac-classic',
    label: 'Macintosh Classic',
    description:
      'Crisp 1984 desktop chrome with warm platinum window bars, pinstripe title frames, crisp black pixel borders, and retro icons',
    swatches: ['#e8e4db', '#ffffff', '#18181b', '#4b5563'],
  },
  'phosphor-crt': {
    id: 'phosphor-crt',
    label: 'Phosphor CRT',
    description:
      'Late-80s workstation monitor with dark charcoal bezel, soft amber-mint phosphor windows, and clean bitmap framing',
    swatches: ['#101513', '#17211d', '#6ee7b7', '#d9a45b'],
  },
};

export const VINYL_STYLE_PRESETS: Record<VinylStyleId, DualStylePreset<VinylStyleId>> = {
  'warm-walnut': {
    id: 'warm-walnut',
    label: 'Warm Walnut',
    description:
      'Analog hi-fi walnut plinth with warm archival cream liner notes, deep vinyl grooves, and copper tonearm accents',
    swatches: ['#1a1410', '#2b2019', '#c9854b', '#ede5d8'],
  },
  'midnight-pressing': {
    id: 'midnight-pressing',
    label: 'Midnight Pressing',
    description:
      'Matte charcoal audiophile deck with slate-blue vinyl sheen, brushed silver platter markings, and crisp white sleeve labels',
    swatches: ['#0e1116', '#181d26', '#6da8c9', '#e5e7eb'],
  },
  'studio-ivory': {
    id: 'studio-ivory',
    label: 'Studio Ivory',
    description:
      'Scandinavian birch & archival cream hi-fi turntable plinth with deep charcoal grooves, brushed aluminum tonearm, and warm copper trim',
    swatches: ['#f5f0e7', '#ebe3d5', '#b5632f', '#1c1917'],
  },
};

export const GRIMOIRE_STYLE_PRESETS: Record<
  GrimoireStyleId,
  DualStylePreset<GrimoireStyleId>
> = {
  'obsidian-slate': {
    id: 'obsidian-slate',
    label: 'Obsidian Slate',
    description:
      'Dark-fantasy carved stone codex with weathered antique gold filigree, ember-red quest seals, and arcane rune crests',
    swatches: ['#111014', '#1b1920', '#c8a45d', '#b84a4a'],
  },
  'parchment-ink': {
    id: 'parchment-ink',
    label: 'Parchment Ink',
    description:
      'Illuminated medieval manuscript with warm vellum paper, espresso iron-gall ink borders, and crimson wax-seal markers',
    swatches: ['#efe7d6', '#e4d8c0', '#231c16', '#9e3832'],
  },
};

export const BROADSHEET_STYLE_PRESETS: Record<
  BroadsheetStyleId,
  DualStylePreset<BroadsheetStyleId>
> = {
  'archival-newsprint': {
    id: 'archival-newsprint',
    label: 'Archival Newsprint',
    description:
      'Swiss editorial front-page print on warm newsprint stock with heavy masthead rules, vermilion stamp, and sharp column grids',
    swatches: ['#f3eee4', '#e8e0d2', '#171614', '#b83c2f'],
  },
  'noir-edition': {
    id: 'noir-edition',
    label: 'Noir Edition',
    description:
      'Late-night architectural monograph in matte charcoal ink, bone typography, hairline brass rules, and muted crimson accents',
    swatches: ['#121213', '#1c1c1e', '#ebe6dc', '#c95649'],
  },
};

export const APOLLO_STYLE_PRESETS: Record<ApolloStyleId, DualStylePreset<ApolloStyleId>> = {
  'flight-deck': {
    id: 'flight-deck',
    label: 'Flight Deck',
    description:
      'Vintage NASA mission control console in matte aerospace graphite, orbital amber readouts, telemetry teal, and patch gold',
    swatches: ['#0f141a', '#182029', '#e09f45', '#52b2bf'],
  },
  blueprint: {
    id: 'blueprint',
    label: 'Technical Blueprint',
    description:
      'Prussian aerospace drafting sheet with precision white schematics, mission-orange callouts, and orbital coordinate grids',
    swatches: ['#10223b', '#173052', '#e8f1fa', '#e07a47'],
  },
  'mission-manual': {
    id: 'mission-manual',
    label: 'Mission Manual',
    description:
      'Archival NASA flight-plan paper manual in warm bone-white with deep aerospace navy diagrams, mission-orange callouts, and telemetry grids',
    swatches: ['#f4f1e8', '#faf8f2', '#c2591e', '#1d5b7a'],
  },
};

export const GTAVI_STYLE_PRESETS: Record<GtaViStyleId, GtaViStylePreset> = {
  'vice-sunset': {
    id: 'vice-sunset',
    label: 'Vice Sunset',
    description:
      'Cinematic Leonida dusk palette with muted rose skies, warm terracotta horizon, swaying palm silhouettes, and champagne gold accents',
    swatches: ['#14101c', '#7a425b', '#cf8264', '#d9b16e'],
  },
  'leonida-night': {
    id: 'leonida-night',
    label: 'Leonida Night',
    description:
      'Moody midnight Ocean Drive palette with deep slate-indigo, soft seafoam teal, muted rose accents, and understated Art Deco trim',
    swatches: ['#0e1018', '#272442', '#5cb3c4', '#c9648e'],
  },
  'ocean-drive-day': {
    id: 'ocean-drive-day',
    label: 'Ocean Drive Day',
    description:
      'Sun-drenched pastel Art Deco Miami Beach daylight palette with warm limestone stucco, turquoise coastal skies, and coral flamingo accents',
    swatches: ['#faf4ec', '#fffdf9', '#d64579', '#0e8599'],
  },
};

export const VALORANT_STYLE_PRESETS: Record<ValorantStyleId, ValorantStylePreset> = {
  'protocol-crimson': {
    id: 'protocol-crimson',
    label: 'Protocol Crimson',
    description:
      'Dark tactical HUD slate with Valorant crimson slashes, radianite mint telemetry, chamfered frames, and reticle crosshairs',
    swatches: ['#0f1923', '#162432', '#ff4655', '#2ee8c2'],
  },
  'radianite-light': {
    id: 'radianite-light',
    label: 'Radianite Light',
    description:
      'Editorial warm bone-ivory Valorant briefing dossier with deep obsidian ink, sharp crimson callouts, and tactical grid lines',
    swatches: ['#ece8e1', '#0f1923', '#ff4655', '#1b7a6e'],
  },
  'rank-edition': {
    id: 'rank-edition',
    label: 'Rank Prestige',
    description:
      'Dynamic HUD palette sculpted around your selected Competitive Rank — adapts surfaces, slashes, telemetry bars, and heatmap to your tier',
    swatches: ['#151021', '#a97be8', '#2eb886', '#e6be63'],
  },
};

const VALORANT_RANKS: Record<ConcreteValorantRankId, ValorantRankMeta> = {
  iron: {
    id: 'iron',
    label: 'Iron',
    title: 'IRON III',
    tier: 'RR 45',
    bg: '#121518',
    surface: '#191d22',
    surfaceAlt: '#21272e',
    border: '#2e353e',
    borderStrong: '#46505c',
    gridLine: '#1b2026',
    watermark: '#191e24',
    primary: '#9aa3ad',
    primaryDim: '#6f7882',
    secondary: '#cbd3dc',
    secondaryDim: '#89939e',
    gold: '#c7b897',
    ink: '#eceef0',
    inkMuted: '#a2acb6',
    inkSubtle: '#6d7782',
    barTrack: '#222830',
    heat: ['#1a1f25', '#343c45', '#55606d', '#7d8997', '#b6c0cb'],
  },
  bronze: {
    id: 'bronze',
    label: 'Bronze',
    title: 'BRONZE III',
    tier: 'RR 68',
    bg: '#17120e',
    surface: '#211913',
    surfaceAlt: '#2b2119',
    border: '#3d2f24',
    borderStrong: '#5b4534',
    gridLine: '#211a14',
    watermark: '#211812',
    primary: '#c48654',
    primaryDim: '#966138',
    secondary: '#e2b58b',
    secondaryDim: '#ad8059',
    gold: '#e0bc75',
    ink: '#f2ebe3',
    inkMuted: '#baa99a',
    inkSubtle: '#827163',
    barTrack: '#2b211a',
    heat: ['#201813', '#493121', '#785035', '#a87048', '#d9a473'],
  },
  silver: {
    id: 'silver',
    label: 'Silver',
    title: 'SILVER III',
    tier: 'RR 82',
    bg: '#11161c',
    surface: '#181f28',
    surfaceAlt: '#202935',
    border: '#2d3948',
    borderStrong: '#47596e',
    gridLine: '#19222c',
    watermark: '#18202a',
    primary: '#b4c4d4',
    primaryDim: '#8495a8',
    secondary: '#dde8f2',
    secondaryDim: '#96a8ba',
    gold: '#d8cfa8',
    ink: '#f1f5f9',
    inkMuted: '#a4b3c2',
    inkSubtle: '#6c7c8e',
    barTrack: '#222c38',
    heat: ['#18202a', '#354454', '#586e85', '#87a0b8', '#c6d6e6'],
  },
  gold: {
    id: 'gold',
    label: 'Gold',
    title: 'GOLD III',
    tier: 'RR 94',
    bg: '#16130d',
    surface: '#201b12',
    surfaceAlt: '#2a2417',
    border: '#3e3522',
    borderStrong: '#5e4f30',
    gridLine: '#211c13',
    watermark: '#201b11',
    primary: '#dba944',
    primaryDim: '#ad8129',
    secondary: '#f2d385',
    secondaryDim: '#c29c49',
    gold: '#f5d787',
    ink: '#f5f0e4',
    inkMuted: '#bfb49a',
    inkSubtle: '#857a62',
    barTrack: '#2a2418',
    heat: ['#1f1a11', '#4b3c1c', '#7e6328', '#b88d35', '#ecc464'],
  },
  platinum: {
    id: 'platinum',
    label: 'Platinum',
    title: 'PLATINUM III',
    tier: 'RR 115',
    bg: '#0c161c',
    surface: '#122029',
    surfaceAlt: '#182a36',
    border: '#243d4d',
    borderStrong: '#385d75',
    gridLine: '#14232d',
    watermark: '#13212b',
    primary: '#43b3cc',
    primaryDim: '#2b869c',
    secondary: '#8adbe9',
    secondaryDim: '#4ea0b5',
    gold: '#d9c482',
    ink: '#ebf4f7',
    inkMuted: '#99b6c2',
    inkSubtle: '#607e8c',
    barTrack: '#192b36',
    heat: ['#122029', '#1e4252', '#2b6a82', '#3d98b3', '#7bd3e6'],
  },
  diamond: {
    id: 'diamond',
    label: 'Diamond',
    title: 'DIAMOND III',
    tier: 'RR 160',
    bg: '#130f1e',
    surface: '#1b162b',
    surfaceAlt: '#241d38',
    border: '#352b52',
    borderStrong: '#52427d',
    gridLine: '#1d172e',
    watermark: '#1c162c',
    primary: '#ad80eb',
    primaryDim: '#8257bd',
    secondary: '#d9bdfc',
    secondaryDim: '#9a72cc',
    gold: '#e6c57a',
    ink: '#f2eef9',
    inkMuted: '#b2a6c9',
    inkSubtle: '#776b91',
    barTrack: '#251f3a',
    heat: ['#1b162b', '#382a59', '#5e4391', '#8b62c9', '#c9a6f7'],
  },
  ascendant: {
    id: 'ascendant',
    label: 'Ascendant',
    title: 'ASCENDANT III',
    tier: 'RR 235',
    bg: '#0b1713',
    surface: '#11221c',
    surfaceAlt: '#172e26',
    border: '#234237',
    borderStrong: '#366655',
    gridLine: '#13251e',
    watermark: '#12231d',
    primary: '#34bd8b',
    primaryDim: '#228f67',
    secondary: '#7de3bc',
    secondaryDim: '#47a884',
    gold: '#e0c26e',
    ink: '#eaf5f0',
    inkMuted: '#96b8aa',
    inkSubtle: '#5e8073',
    barTrack: '#182e26',
    heat: ['#11221c', '#1c4738', '#257056', '#31a178', '#74deb6'],
  },
  immortal: {
    id: 'immortal',
    label: 'Immortal',
    title: 'IMMORTAL III',
    tier: 'RR 360',
    bg: '#180f14',
    surface: '#23151d',
    surfaceAlt: '#2e1c26',
    border: '#452838',
    borderStrong: '#693c54',
    gridLine: '#25171f',
    watermark: '#24161e',
    primary: '#dc4b66',
    primaryDim: '#aa3249',
    secondary: '#f093a5',
    secondaryDim: '#be5c70',
    gold: '#e8c16b',
    ink: '#f6ecef',
    inkMuted: '#c2a3ae',
    inkSubtle: '#856772',
    barTrack: '#2e1d27',
    heat: ['#22151c', '#4d2131', '#822e46', '#ba3d58', '#eb8397'],
  },
  radiant: {
    id: 'radiant',
    label: 'Radiant',
    title: 'RADIANT',
    tier: 'TOP 500',
    bg: '#151410',
    surface: '#1f1d17',
    surfaceAlt: '#29261e',
    border: '#3e382b',
    borderStrong: '#63583f',
    gridLine: '#211f18',
    watermark: '#201e17',
    primary: '#e6c067',
    primaryDim: '#b89340',
    secondary: '#f7e5b0',
    secondaryDim: '#cab06c',
    gold: '#f5dc93',
    ink: '#f8f5ec',
    inkMuted: '#c2baa6',
    inkSubtle: '#877f6c',
    barTrack: '#2b271e',
    heat: ['#1e1c16', '#4a4024', '#826d35', '#bf9c48', '#f5db8c'],
  },
};

export const VALORANT_RANK_LIST: ValorantRankMeta[] = [
  VALORANT_RANKS.iron,
  VALORANT_RANKS.bronze,
  VALORANT_RANKS.silver,
  VALORANT_RANKS.gold,
  VALORANT_RANKS.platinum,
  VALORANT_RANKS.diamond,
  VALORANT_RANKS.ascendant,
  VALORANT_RANKS.immortal,
  VALORANT_RANKS.radiant,
];

export function resolveValorantRank(config: MixtapeConfig): ValorantRankMeta {
  if (config.valorantRankId && config.valorantRankId !== 'auto' && VALORANT_RANKS[config.valorantRankId]) {
    return VALORANT_RANKS[config.valorantRankId];
  }
  const c = config.totalContributions;
  if (c >= 600) return VALORANT_RANKS.radiant;
  if (c >= 300) return VALORANT_RANKS.immortal;
  if (c >= 150) return VALORANT_RANKS.ascendant;
  if (c >= 80) return VALORANT_RANKS.diamond;
  if (c >= 40) return VALORANT_RANKS.platinum;
  if (c >= 20) return VALORANT_RANKS.gold;
  if (c >= 10) return VALORANT_RANKS.silver;
  if (c >= 3) return VALORANT_RANKS.bronze;
  return VALORANT_RANKS.iron;
}

export const ANIME_STYLE_PRESETS: Record<AnimeStyleId, AnimeStylePreset> = {
  'sakura-night': {
    id: 'sakura-night',
    label: 'Sakura Night',
    description:
      'Twilight anime cel palette with deep indigo skies, crimson torii accents, lantern gold, and drifting cherry blossoms',
    swatches: ['#0c0e24', '#1a1b3a', '#f43f5e', '#f9a8d4'],
  },
  'manga-ink': {
    id: 'manga-ink',
    label: 'Manga Ink',
    description:
      'Classic shonen manga manuscript with crisp cream paper, jet-black India ink panels, halftone screentones, and vermilion stamps',
    swatches: ['#f7f4ec', '#141416', '#dc2626', '#6b7280'],
  },
};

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
  'ceramic-pcb': {
    id: 'ceramic-pcb',
    label: 'Ceramic PCB',
    description:
      'Matte alabaster ceramic circuit board with precision teal-copper traces, crisp charcoal IC packages, and clean daylight telemetry',
    swatches: ['#f3f6fa', '#ffffff', '#0b8a87', '#c2632b'],
  },
};

export const THEME_PRESETS: Record<ThemePresetId, ThemePalette> = {
  classic: {
    id: 'classic',
    label: 'Classic C-90',
    description:
      'Exact video look — dark graphite deck, archival cream paper, steel blue headers, retro multi-color VU blocks',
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
  'daylight-deck': {
    id: 'daylight-deck',
    label: 'Daylight Deck',
    description: 'Brushed silver-ivory hi-fi cassette deck with crisp archival linen cards and steel-blue meters',
    deckBg: '#f3efe6',
    deckBorder: '#d2cabd',
    shellColor: '#e5dfd3',
    labelBg: '#fcfaf5',
    stripe1: '#2f659c',
    stripe2: '#d48b28',
    stripe3: '#c4583b',
    spectrumColor: '#2f659c',
    spectrumAccent: '#3d82c4',
    cardPaper: '#fbf9f4',
    cardInk: '#171c24',
    cardMuted: '#586270',
    cardDivider: '#dcd5c7',
    headerBand: '#2f659c',
    headerPinstripe: '#2f659c',
    barFill: '#2f659c',
    barTrack: '#e3ddd0',
    eqBarPrimary: '#2f659c',
    eqBarPeak: '#d48b28',
  },
};

export const BENTO_STYLE_PRESETS: Record<BentoStyleId, DualStylePreset<BentoStyleId>> = {
  'midnight-dark': {
    id: 'midnight-dark',
    label: 'Midnight Dark',
    description: 'GitHub-dark modular bento cards with twilight horizon banner and sky/emerald accents',
    swatches: ['#0d1117', '#161b22', '#58a6ff', '#3fb950'],
  },
  'clean-light': {
    id: 'clean-light',
    label: 'Clean Light',
    description: 'Crisp GitHub-light bento panels with cobalt links and emerald contribution heat',
    swatches: ['#f6f8fa', '#ffffff', '#0969da', '#1a7f37'],
  },
};

export const DOSSIER_STYLE_PRESETS: Record<DossierStyleId, DualStylePreset<DossierStyleId>> = {
  'midnight-radar': {
    id: 'midnight-radar',
    label: 'Midnight Radar',
    description: 'Deep navy tactical intelligence grid with cyan telemetry and crimson section markers',
    swatches: ['#070d18', '#0b1526', '#22d3ee', '#3b82f6'],
  },
  'daylight-blueprint': {
    id: 'daylight-blueprint',
    label: 'Daylight Blueprint',
    description: 'Crisp architectural dossier paper with sky-cyan callouts and slate borders',
    swatches: ['#f4f7fc', '#ffffff', '#0284c7', '#2563eb'],
  },
};

export const HORIZON_STYLE_PRESETS: Record<HorizonStyleId, DualStylePreset<HorizonStyleId>> = {
  'twilight-alpine': {
    id: 'twilight-alpine',
    label: 'Twilight Alpine',
    description: 'Starlit mountain lake dusk with warm amber horizon glow and slate-blue cards',
    swatches: ['#0a0f1f', '#10172b', '#60a5fa', '#f472b6'],
  },
  'alpine-sunrise': {
    id: 'alpine-sunrise',
    label: 'Alpine Sunrise',
    description: 'Bright daylight cards paired with a sunrise ridge hero banner and cobalt bars',
    swatches: ['#f5f6fa', '#ffffff', '#2563eb', '#d97706'],
  },
};

export const MATRIX_STYLE_PRESETS: Record<MatrixStyleId, DualStylePreset<MatrixStyleId>> = {
  'obsidian-matrix': {
    id: 'obsidian-matrix',
    label: 'Obsidian Matrix',
    description: 'Halftone pop portrait over deep slate binary field with cyan, violet, and orange accents',
    swatches: ['#080c17', '#0e1424', '#38bdf8', '#a855f7'],
  },
  'prism-blueprint': {
    id: 'prism-blueprint',
    label: 'Prism Blueprint',
    description: 'Cool daylight grid with electric blue and violet sparkline accents',
    swatches: ['#f2f5fb', '#ffffff', '#2563eb', '#7c3aed'],
  },
};

export const SKETCH_STYLE_PRESETS: Record<SketchStyleId, DualStylePreset<SketchStyleId>> = {
  'dot-grid-paper': {
    id: 'dot-grid-paper',
    label: 'Dot-Grid Paper',
    description: 'Warm archival sketchbook paper with ink outlines, masking tape, and highlighter bars',
    swatches: ['#fbf8f1', '#fffdf7', '#ea580c', '#0284c7'],
  },
  'chalkboard-dark': {
    id: 'chalkboard-dark',
    label: 'Chalkboard Dark',
    description: 'Matte charcoal notebook page with chalk-white ink and luminous marker highlights',
    swatches: ['#14171d', '#1c2028', '#fb923c', '#38bdf8'],
  },
};

export const SQUARES_STYLE_PRESETS: Record<SquaresStyleId, DualStylePreset<SquaresStyleId>> = {
  'crimson-dark': {
    id: 'crimson-dark',
    label: 'Crimson Dark',
    description: 'Obsidian contribution-square grid with vivid crimson luminance portrait and animated cells',
    swatches: ['#140a0b', '#1c0e10', '#e1141a', '#ff5a5e'],
  },
  'crimson-light': {
    id: 'crimson-light',
    label: 'Crimson Light',
    description: 'Warm cream card stock with deep vermilion pixel squares and crisp hairline frames',
    swatches: ['#fbf3ec', '#f6eae1', '#e1141a', '#9a0b10'],
  },
};

export const TERMINAL_STYLE_PRESETS: Record<TerminalStyleId, DualStylePreset<TerminalStyleId>> = {
  'crt-dark': {
    id: 'crt-dark',
    label: 'CRT Dark',
    description: 'Classic dark shell window with blinking cursor, dot-matrix portrait, and emerald prompts',
    swatches: ['#0b1017', '#111822', '#34d399', '#38bdf8'],
  },
  'paper-tty': {
    id: 'paper-tty',
    label: 'Paper TTY',
    description: 'High-contrast teletype paper console with forest-green prompts and cobalt highlights',
    swatches: ['#f6f3eb', '#fffdf8', '#15803d', '#1d4ed8'],
  },
};

export const AURORA_STYLE_PRESETS: Record<AuroraStyleId, DualStylePreset<AuroraStyleId>> = {
  'midnight-glass': {
    id: 'midnight-glass',
    label: 'Midnight Glass',
    description: 'Midnight obsidian glass cards with cyan, violet, and pink aurora borders and subtle dot grids',
    swatches: ['#0d0e16', '#141625', '#22d3ee', '#f472b6'],
  },
  'pearl-glass': {
    id: 'pearl-glass',
    label: 'Pearl Glass',
    description: 'Crisp porcelain glass cards with translucent cyan, violet, and magenta hairline gradients',
    swatches: ['#f4f6fb', '#ffffff', '#0891b2', '#db2777'],
  },
};

export const COMMITCITY_STYLE_PRESETS: Record<
  CommitCityStyleId,
  DualStylePreset<CommitCityStyleId>
> = {
  'night-skyline': {
    id: 'night-skyline',
    label: 'Night Skyline',
    description: 'Isometric midnight 3D skyline with glowing cyan, violet, and pink contribution towers',
    swatches: ['#0b0f1e', '#13182e', '#22d3ee', '#a78bfa'],
  },
  'daylight-skyline': {
    id: 'daylight-skyline',
    label: 'Daylight Skyline',
    description: 'Architectural daylight city diorama with crisp slate towers and sky-blue rooftop highlights',
    swatches: ['#f1f5f9', '#ffffff', '#0284c7', '#6d28d9'],
  },
};
