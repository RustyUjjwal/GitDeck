import {
  MixtapeConfig,
  ReadmeTemplateId,
  TemplateSvgFileMeta,
  TemplateUiMeta,
} from '../types/studio';

export interface TemplateDefinition {
  id: ReadmeTemplateId;
  label: string;
  setupTitle: string;
  folder: string;
  activeButtonClass: string;
  ui: TemplateUiMeta;
  svgMeta: Record<string, TemplateSvgFileMeta>;
  heroCaption?: (config: MixtapeConfig) => string;
  footerCaption?: (config: MixtapeConfig) => string;
}

export const TEMPLATE_REGISTRY: Record<ReadmeTemplateId, TemplateDefinition> = {
  mixtape: {
    id: 'mixtape',
    label: 'Mixtape',
    setupTitle: 'MIXTAPE',
    folder: 'mixtape',
    activeButtonClass: 'bg-sky-500 text-slate-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Profile' },
        { id: 'tracks', label: 'Tracks' },
        { id: 'genres', label: 'Genres' },
        { id: 'activity', label: 'Activity' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Bio / Liner Notes',
      avatarLabel: 'Cassette & Liner Notes Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your cassette and liner notes SVGs so GitHub always displays it cleanly.',
      showTapeEdition: true,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 8 appear on the Cassette Deck; top 6 appear in Side B.',
      addTrackLabel: 'Add Track',
      trackPrefix: '',
      showNowSpinning: true,
      addGenreLabel: 'Add Language',
      streakLabel: 'On Repeat',
      longestLabel: 'Longest Play',
      totalLabel: 'Plays / Year',
      curveLabel: '52-Week Equalizer Curve',
      motionLabel: 'Animate spinning cassette reels',
    },
    svgMeta: {
      'cassette-hero.svg': {
        title: 'Cassette Deck & Tracklist',
        subtitle:
          'Equal spinning reels, owner cover photo, Now Playing progress bar, and animated visualizer',
      },
      'liner-notes.svg': {
        title: 'Liner Notes',
        subtitle: 'Display name, bio, inline profile stats, and embedded circular avatar',
      },
      'tracks.svg': {
        title: 'Side B — The Tracks',
        subtitle: 'Featured repository tracklist with descriptions, pixel covers, and stars',
      },
      'spine.svg': {
        title: 'Cassette Spine Ticker',
        subtitle: 'Dark horizontal track chain strip between Side B and Genres',
      },
      'genres.svg': {
        title: 'Genres — Language Mix',
        subtitle: 'Segmented multi-color VU-meter blocks showing top language shares',
      },
      'equalizer.svg': {
        title: 'Equalizer — 26 Weeks',
        subtitle: 'Animated 26-column stacked LED brick equalizer paired with streak readouts',
      },
    },
    footerCaption: () => 'Mixtape · tracks are my repos, plays are stars',
  },

  holo: {
    id: 'holo',
    label: 'Holo Card',
    setupTitle: 'HOLO CARD',
    folder: 'holo',
    activeButtonClass: 'bg-fuchsia-500 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Collector' },
        { id: 'tracks', label: 'Cards' },
        { id: 'genres', label: 'Powers' },
        { id: 'activity', label: 'Season' },
      ],
      bioLabel: 'Collector Bio',
      avatarLabel: 'Collector Card Artwork',
      avatarHelp:
        'Embedded directly as base64 inside your holographic trading card and collector bio SVGs.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories appear in the Card 01–04 holographic grid.',
      addTrackLabel: 'Add Card',
      trackPrefix: 'CARD ',
      showNowSpinning: false,
      addGenreLabel: 'Add Power',
      streakLabel: 'Current Streak',
      longestLabel: 'Best Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Season Curve',
      motionLabel: 'Animate card tilt, foil shimmer & peak glow',
    },
    svgMeta: {
      'holo-hero.svg': {
        title: 'Holographic Trading Card',
        subtitle:
          'Prismatic foil card with subtle to-and-fro tilt, owner artwork, PWR moves, and 2x2 collector stats',
      },
      'holo-profile.svg': {
        title: 'Collector Card Bio',
        subtitle: 'Display name, bio, inline stats strip, and framed square holographic avatar',
      },
      'holo-cards.svg': {
        title: 'Repository Cards 01–04',
        subtitle: '2x2 grid of holographic-bordered repository cards with descriptions and languages',
      },
      'holo-powers.svg': {
        title: 'Powers — Language Bars',
        subtitle: 'Vibrant holographic gradient language bars with tabular percentages',
      },
      'holo-season.svg': {
        title: 'Season — 26 Weeks Heatmap',
        subtitle: 'Glowing 26x7 holographic contribution matrix with streak and annual readouts',
      },
    },
    footerCaption: () => "Holo Card · collector's edition",
  },

  metro: {
    id: 'metro',
    label: 'Metro',
    setupTitle: 'COMMIT METRO',
    folder: 'metro',
    activeButtonClass: 'bg-blue-500 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Interchange' },
        { id: 'tracks', label: 'Stations' },
        { id: 'genres', label: 'Lines' },
        { id: 'activity', label: 'Timetable' },
      ],
      bioLabel: 'Interchange Bio',
      avatarLabel: 'Interchange Hub Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your central metro hub and interchange card SVGs.',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 8 appear as stops on the Metro Map; top 4 appear in Station 01–04.',
      addTrackLabel: 'Add Station',
      trackPrefix: 'STATION ',
      showNowSpinning: false,
      addGenreLabel: 'Add Line',
      streakLabel: 'Running Now',
      longestLabel: 'Longest Service',
      totalLabel: 'Trips / Year',
      curveLabel: '52-Week Timetable Curve',
      motionLabel: 'Animate moving metro trains & timetable pulses',
    },
    svgMeta: {
      'metro-hero.svg': {
        title: 'Commit Metro Transit Map',
        subtitle:
          'Subway network radiating from your central avatar hub with live animated trains and project stations',
      },
      'metro-interchange.svg': {
        title: 'Interchange Bio Card',
        subtitle: 'Transit-striped profile header with bio, stats, and blue-ringed circular avatar',
      },
      'metro-stations.svg': {
        title: 'Stations 01–04 Grid',
        subtitle: '2x2 transit station cards color-coded by each repository language line',
      },
      'metro-lines.svg': {
        title: 'Lines — Language Network',
        subtitle: 'Color-coded subway line bars with line codes and percentage shares',
      },
      'metro-timetable.svg': {
        title: 'Timetable — 26 Weeks',
        subtitle:
          '26x7 transit-blue activity heatmap with Running Now, Longest Service, and Trips This Year',
      },
    },
    heroCaption: () => 'Every line is a language I write; every stop is one of my projects.',
  },

  solar: {
    id: 'solar',
    label: 'Solar System',
    setupTitle: 'SOLAR SYSTEM',
    folder: 'solar',
    activeButtonClass: 'bg-amber-400 text-slate-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'The Sun' },
        { id: 'tracks', label: 'Moons' },
        { id: 'genres', label: 'Planets' },
        { id: 'activity', label: 'Orbit Log' },
      ],
      bioLabel: 'Solar Bio',
      avatarLabel: 'Sun Center Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your central sun avatar and profile card SVGs.',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 5 orbit as moons in the Solar System; top 4 appear in Moon 01–04.',
      addTrackLabel: 'Add Moon',
      trackPrefix: 'MOON ',
      showNowSpinning: false,
      addGenreLabel: 'Add Planet',
      streakLabel: 'Days in Orbit',
      longestLabel: 'Longest Orbit',
      totalLabel: 'Revolutions',
      curveLabel: '52-Week Orbit Curve',
      motionLabel: 'Animate orbiting planets, moons & twinkling stars',
    },
    svgMeta: {
      'solar-hero.svg': {
        title: 'Solar System Orrery',
        subtitle:
          'Glowing sun avatar surrounded by orbiting language planets, project moons, and twinkling stars',
      },
      'solar-sun.svg': {
        title: 'The Sun — Profile Card',
        subtitle: 'Deep-space bio header with stats strip and golden corona-ringed circular avatar',
      },
      'solar-moons.svg': {
        title: 'Moons 01–04 Grid',
        subtitle: '2x2 cosmic grid of featured repository moons with descriptions, stars, and language dots',
      },
      'solar-planets.svg': {
        title: 'Planets — Language Mix',
        subtitle: 'Glowing planetary dot markers and gradient orbit bars showing top language shares',
      },
      'solar-orbit-log.svg': {
        title: 'Orbit Log — 26 Weeks',
        subtitle:
          'Cosmic blue-to-gold 26x7 contribution calendar with Days in Orbit, Longest Orbit, and Revolutions',
      },
    },
    heroCaption: () => 'I am the sun; my languages are the planets and my projects their moons.',
    footerCaption: () => 'Solar System · planets are languages, moons are repos',
  },

  galaxy: {
    id: 'galaxy',
    label: 'Repo Galaxy',
    setupTitle: 'REPO GALAXY',
    folder: 'galaxy',
    activeButtonClass: 'bg-indigo-500 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Galaxy' },
        { id: 'tracks', label: 'Stars' },
        { id: 'genres', label: 'Arms' },
        { id: 'activity', label: 'Stats' },
      ],
      bioLabel: 'Subtitle / Tagline',
      avatarLabel: 'Avatar',
      avatarHelp: '',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: false,
      showAvatar: false,
      showWeeklyCurve: false,
      tracksHint: 'Top 8 plot as stars in the galaxy; top 4 appear in Brightest Stars.',
      addTrackLabel: 'Add Star',
      trackPrefix: 'STAR ',
      showNowSpinning: false,
      addGenreLabel: 'Add Arm',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Yearly Contribs',
      curveLabel: '52-Week Activity Curve',
      motionLabel: 'Animate spiral galaxy rotation & star twinkle',
    },
    svgMeta: {
      'galaxy-hero.svg': {
        title: 'Repo Galaxy Map',
        subtitle: 'Animated spiral galaxy with language arms and repository stars sized by star count',
      },
      'galaxy-projects.svg': {
        title: 'Brightest Stars — Projects List',
        subtitle: '2x2 aurora-lit terminal cards with language donut gauges, topic tags, and star counts',
      },
      'galaxy-elements.svg': {
        title: 'Elements — Language Stack',
        subtitle: 'Repository-weighted technology breakdown inside a glowing cosmic frame',
      },
      'galaxy-transmission.svg': {
        title: 'Transmission — Signal Pill',
        subtitle: 'Centered luminous GitHub contact badge inside an aurora nebula card',
      },
    },
    footerCaption: (config) => `${config.displayName} · Repo galaxy`,
  },

  pixel: {
    id: 'pixel',
    label: 'Pixel Studio',
    setupTitle: 'PIXEL STUDIO',
    folder: 'pixel',
    activeButtonClass: 'bg-emerald-500 text-slate-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Room' },
        { id: 'tracks', label: 'Projects' },
        { id: 'genres', label: 'Shelf' },
        { id: 'activity', label: 'Activity' },
      ],
      bioLabel: 'About Bio',
      avatarLabel: 'Pixel Studio Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your crisp white-framed Pixel Studio About card.',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 projects appear with unique 8x8 pixel-art sprites in > PROJECTS.',
      addTrackLabel: 'Add Project',
      trackPrefix: 'PRJ ',
      showNowSpinning: false,
      addGenreLabel: 'Add Book',
      streakLabel: 'Current Streak',
      longestLabel: 'Best Streak',
      totalLabel: 'This Year',
      curveLabel: '52-Week Pixel Activity Curve',
      motionLabel: 'Animate scrolling TV commits, stars & cat tail',
    },
    svgMeta: {
      'pixel-hero.svg': {
        title: 'Pixel Studio Room',
        subtitle:
          'Cozy pixel room with continuously scrolling commit monitor, language bookshelf, trophies, and cat',
      },
      'pixel-about.svg': {
        title: 'About Card (> ABOUT)',
        subtitle: 'Retro terminal bio card with metadata strip and white-framed pixel avatar',
      },
      'pixel-stats.svg': {
        title: '4-Column Pixel KPIs',
        subtitle: 'Commits, Pull Requests, Stars, and Best Streak in chunky monospace numerals',
      },
      'pixel-projects.svg': {
        title: 'Projects Grid (> PROJECTS)',
        subtitle: '2x2 repository cards paired with unique 8x8 symmetric pixel-art sprites and star counts',
      },
      'pixel-activity.svg': {
        title: 'Activity Heatmap (> ACTIVITY)',
        subtitle: '26x7 retro phosphor-green pixel activity grid with streak and annual readouts',
      },
    },
    heroCaption: (config) =>
      `The window shows the weather in ${config.location.trim() || 'my city'} right now. The monitor scrolls my latest commits; the shelf holds a book for each language I write.`,
    footerCaption: () => 'Pixel Studio',
  },

  signal: {
    id: 'signal',
    label: 'Living Signal',
    setupTitle: 'LIVING SIGNAL',
    folder: 'signal',
    activeButtonClass: 'bg-blue-400 text-slate-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Identity' },
        { id: 'tracks', label: 'Projects' },
        { id: 'genres', label: 'Spectrum' },
        { id: 'activity', label: 'Energy' },
      ],
      bioLabel: 'Identity Bio',
      avatarLabel: 'Halftone Portrait Avatar',
      avatarHelp:
        'Embedded directly as base64 and rendered through a halftone dot-matrix blueprint screen in your Living Identity hero SVG.',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 appear in Constellation, Launch Sequence, and the 4-column table.',
      addTrackLabel: 'Add Node',
      trackPrefix: 'NODE ',
      showNowSpinning: false,
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Contribution Energy',
      motionLabel: 'Animate blueprint scanner, rings & star energy',
    },
    svgMeta: {
      'signal-hero.svg': {
        title: 'Living Identity Hero Blueprint',
        subtitle:
          'Midnight blueprint grid with halftone dot-matrix portrait, rotating radar rings, scanner beam, and 4 KPIs',
      },
      'signal-focus.svg': {
        title: 'Current Focus (01–03)',
        subtitle: 'Numbered focus queue highlighting your top three languages and active direction',
      },
      'signal-spectrum.svg': {
        title: 'Technology Spectrum',
        subtitle: '4-column tool stack with crisp language badges, public code percentages, and hairline bars',
      },
      'signal-constellation.svg': {
        title: 'Project Constellation',
        subtitle: 'Orbital repository nodes connected by dotted telemetry curves with rotating rings',
      },
      'signal-sequence.svg': {
        title: 'Project Launch Sequence',
        subtitle: 'Alternating above/below launch timeline with an animated traveling signal pulse',
      },
      'signal-momentum.svg': {
        title: 'Profile Signal — Momentum',
        subtitle: '4-column telemetry readout with pulsing radar nodes and dotted rails',
      },
      'signal-energy.svg': {
        title: 'Contribution Energy Matrix',
        subtitle: '52x7 circular star-dot calendar scaled by daily radius and luminous signal intensity',
      },
      'signal-channel.svg': {
        title: 'Open Channel Contact Card',
        subtitle: 'GitHub & Website telemetry rows paired with a rotating orbital radar emblem',
      },
    },
    footerCaption: (config) => `${config.displayName} · Living Identity`,
  },

  circuit: {
    id: 'circuit',
    label: 'Cyber Circuit',
    setupTitle: 'CYBER CIRCUIT',
    folder: 'circuit',
    activeButtonClass: 'bg-[#42e8e0] text-slate-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Core' },
        { id: 'tracks', label: 'Modules' },
        { id: 'genres', label: 'Signal Bus' },
        { id: 'activity', label: 'Clock' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'System Bio',
      avatarLabel: 'Silicon Die Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your chamfered Processor Core silicon die SVG.',
      showTapeEdition: false,
      showYearsActive: false,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 6 wire directly to the hero circuit endpoints; top 4 mount as IC chips below.',
      addTrackLabel: 'Add Module',
      trackPrefix: 'MOD-',
      showNowSpinning: false,
      addGenreLabel: 'Add Bus',
      streakLabel: 'Current Streak',
      longestLabel: 'Peak Streak',
      totalLabel: 'Annual Cycles',
      curveLabel: '52-Week Clock Signal',
      motionLabel: 'Animate PCB traces, laptop code & signal pulses',
    },
    svgMeta: {
      'circuit-hero.svg': {
        title: 'Cyber Circuit Isometric Hero',
        subtitle:
          'Symmetrical notched HUD visor framing the animated isometric circuit board, laptop, and 6 wired repo endpoints',
      },
      'circuit-core.svg': {
        title: 'Processor Core (// PROCESSOR CORE)',
        subtitle:
          'Microchip identity package with IC pins, bio, 4-cell hardware registers, and chamfered silicon die avatar',
      },
      'circuit-modules.svg': {
        title: 'Mounted Modules (MOD-01–04)',
        subtitle: '2x2 surface-mount repository chips wired to a central data bus with animated signal packet',
      },
      'circuit-bus.svg': {
        title: 'Signal Bus — Languages',
        subtitle: 'PCB trace bars terminating in circular solder via pads with percentage readouts',
      },
      'circuit-pulse.svg': {
        title: 'Clock Signal — 26 Weeks',
        subtitle:
          '26x7 via matrix paired with Current Streak, Peak Streak, and Annual Cycles counters',
      },
    },
    heroCaption: () =>
      'Animated isometric PCB traces route signal to the core workstation — modules are repositories, channels are languages.',
    footerCaption: () => 'Cyber Circuit · animated PCB developer profile',
  },
};

export const TEMPLATE_LIST: TemplateDefinition[] = [
  TEMPLATE_REGISTRY.mixtape,
  TEMPLATE_REGISTRY.holo,
  TEMPLATE_REGISTRY.metro,
  TEMPLATE_REGISTRY.solar,
  TEMPLATE_REGISTRY.galaxy,
  TEMPLATE_REGISTRY.pixel,
  TEMPLATE_REGISTRY.signal,
  TEMPLATE_REGISTRY.circuit,
];
