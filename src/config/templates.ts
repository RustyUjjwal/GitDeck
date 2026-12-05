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
        { id: 'style', label: 'Style' },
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
        { id: 'style', label: 'Style' },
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
        { id: 'style', label: 'Style' },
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
        { id: 'style', label: 'Style' },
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
        { id: 'style', label: 'Style' },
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
        { id: 'style', label: 'Style' },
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
      tracksHint: 'Top 4 appear in Constellation, Launch Sequence, and Shipped Signals.',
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
          'Midnight blueprint grid with halftone dot-matrix portrait, bio, focus chips, rotating radar rings, scanner beam, and 4 KPIs',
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
      'signal-projects.svg': {
        title: 'Shipped Signals — Featured Repos',
        subtitle: '4-column blueprint repository dossier with descriptions, language badges, and star telemetry',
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
        subtitle: 'Direct channel telemetry paired with an animated live radar scanner & signal beacon',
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

  anime: {
    id: 'anime',
    label: 'Anime Studio',
    setupTitle: 'ANIME STUDIO',
    folder: 'anime',
    activeButtonClass: 'bg-rose-500 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Character' },
        { id: 'tracks', label: 'Arcs' },
        { id: 'genres', label: 'Abilities' },
        { id: 'activity', label: 'Season' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Character Catchphrase / Bio',
      avatarLabel: 'Character Eyecatch Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your opening title card and character sheet SVGs.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories star as featured Episode Arcs in the manga panel grid.',
      addTrackLabel: 'Add Arc',
      trackPrefix: 'EP.',
      showNowSpinning: false,
      addGenreLabel: 'Add Ability',
      streakLabel: 'Airing Streak',
      longestLabel: 'Longest Arc',
      totalLabel: 'Yearly Frames',
      curveLabel: '52-Week Broadcast Schedule',
      motionLabel: 'Animate drifting sakura petals, lanterns & power gauges',
    },
    svgMeta: {
      'anime-hero.svg': {
        title: 'Anime Opening Title Card',
        subtitle:
          'Widescreen twilight shrine & Tokyo skyline scene with drifting sakura petals, swaying lanterns, and character eyecatch',
      },
      'anime-character.svg': {
        title: 'Character Sheet (設定資料)',
        subtitle:
          'Production character card with hanko seal stamp, portrait frame, catchphrase, and 4 protagonist attributes',
      },
      'anime-arcs.svg': {
        title: 'Featured Arcs (EP.01–04)',
        subtitle:
          '2x2 manga panel grid featuring top repositories with custom anime crests, synopses, and star ratings',
      },
      'anime-abilities.svg': {
        title: 'Ability Arsenal (必殺技)',
        subtitle:
          'Shonen rank-graded skill tree with slanted cel-shaded power meters and animated energy shimmer',
      },
      'anime-episodes.svg': {
        title: 'Broadcast Log — 26 Weeks',
        subtitle:
          '26x7 sakura/ink episode heatmap paired with Airing Streak, Longest Arc, and Yearly Frames counters',
      },
    },
    heroCaption: () =>
      'Every repository is an episode arc, every language a signature technique — drifting petals mark the season.',
    footerCaption: () => 'Anime Studio · crafted in shonen & twilight cel style',
  },

  valorant: {
    id: 'valorant',
    label: 'Valorant',
    setupTitle: 'VALORANT PROTOCOL',
    folder: 'valorant',
    activeButtonClass: 'bg-[#ff4655] text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Agent' },
        { id: 'tracks', label: 'Contracts' },
        { id: 'genres', label: 'Loadout' },
        { id: 'activity', label: 'Career' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Agent Briefing / Bio',
      avatarLabel: 'Agent Select Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your Agent Select hero banner and tactical dossier card.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories deploy as Active Contracts (01–04) with tactical role crests.',
      addTrackLabel: 'Add Contract',
      trackPrefix: 'OP-',
      showNowSpinning: false,
      addGenreLabel: 'Add Weapon',
      streakLabel: 'Win Streak',
      longestLabel: 'Best Streak',
      totalLabel: 'Act Matches',
      curveLabel: '52-Week Act Match History',
      motionLabel: 'Animate tactical radar, crosshair pulse & ultimate bar',
    },
    svgMeta: {
      'valorant-hero.svg': {
        title: 'Agent Select Tactical Hero',
        subtitle:
          'Widescreen Valorant briefing HUD with chamfered portrait, rotating crosshair reticle, ability keycaps, and ultimate charge bar',
      },
      'valorant-agent.svg': {
        title: 'Agent Dossier (// AGENT DOSSIER)',
        subtitle:
          'Clearance profile card with V-wing emblem, framed portrait, briefing bio, and 4 tactical combat metrics',
      },
      'valorant-missions.svg': {
        title: 'Active Contracts (OP-01–04)',
        subtitle:
          '2x2 chamfered mission cards featuring Duelist, Initiator, Controller, and Sentinel crests with star commendations',
      },
      'valorant-loadout.svg': {
        title: 'Weapon Loadout — Language Arsenal',
        subtitle:
          'Valorant buy-menu inspired language breakdown with weapon class tiers, notched power bars, and credit readouts',
      },
      'valorant-career.svg': {
        title: 'Career Act Log — 26 Weeks',
        subtitle:
          '26x7 tactical match matrix paired with a dynamic Act Rank emblem, Win Streak, Best Streak, and Act Matches',
      },
    },
    heroCaption: () =>
      'Agent dossier synchronized — contracts are repositories, weapon loadout tracks active languages, and career logs record the act.',
    footerCaption: () => 'Valorant Protocol · tactical agent developer dossier',
  },

  gtavi: {
    id: 'gtavi',
    label: 'GTA',
    setupTitle: 'GTA — VICE CITY',
    folder: 'gtavi',
    activeButtonClass: 'bg-[#c9648e] text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Leonida ID' },
        { id: 'tracks', label: 'Heists' },
        { id: 'genres', label: 'Skills' },
        { id: 'activity', label: 'Wanted' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Vice City Tagline / Bio',
      avatarLabel: 'Leonida Character Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your Vice City postcard hero and Leonida ID dossier card.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories roll out as Active Heists (01–04) across Leonida districts.',
      addTrackLabel: 'Add Heist',
      trackPrefix: 'JOB ',
      showNowSpinning: false,
      addGenreLabel: 'Add Skill',
      streakLabel: 'Hot Streak',
      longestLabel: 'Max Streak',
      totalLabel: 'Total Jobs',
      curveLabel: '52-Week Vice City Heat Curve',
      motionLabel: 'Animate swaying palms, neon cruiser streak & wanted stars',
    },
    svgMeta: {
      'gtavi-hero.svg': {
        title: 'Welcome to Leonida — Vice City Hero',
        subtitle:
          'Widescreen Vice sunset skyline with striped sun, swaying palm trees, GTA emblem, 5-star wanted level, and character card',
      },
      'gtavi-dossier.svg': {
        title: 'Leonida State ID — Profile Card',
        subtitle:
          'Art Deco developer dossier with portrait frame, bio, wanted stars, and Jobs, Respect, Score, and Crew counters',
      },
      'gtavi-heists.svg': {
        title: 'Active Heists (JOB 01–04)',
        subtitle:
          '2x2 Leonida district mission grid showcasing top repositories with Art Deco corner trims and star payouts',
      },
      'gtavi-skills.svg': {
        title: 'Character Skills — Language Bars',
        subtitle:
          'Classic GTA segmented 10-block character stat meters mapped to your top programming languages',
      },
      'gtavi-wanted.svg': {
        title: 'Vice Heat Log — 26 Weeks',
        subtitle:
          '26x7 sunset-to-neon activity heatmap paired with a 5-Star Wanted Level display and streak readouts',
      },
    },
    heroCaption: () =>
      'Welcome to Leonida — repositories are heists, languages are character skills, and commits raise the Vice City heat.',
    footerCaption: () => 'GTA · Vice City & Leonida developer edition',
  },

  f1: {
    id: 'f1',
    label: 'F1 Pit Wall',
    setupTitle: 'F1 PIT WALL',
    folder: 'f1',
    activeButtonClass: 'bg-red-600 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Driver' },
        { id: 'tracks', label: 'Circuits' },
        { id: 'genres', label: 'Compounds' },
        { id: 'activity', label: 'Season' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Driver Radio / Bio',
      avatarLabel: 'Driver Superlicense Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Pit Wall hero and Superlicense card.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories run as Grand Prix Featured Builds (P1–P4).',
      addTrackLabel: 'Add Circuit',
      trackPrefix: 'P',
      showNowSpinning: false,
      addGenreLabel: 'Add Compound',
      streakLabel: 'Lap Streak',
      longestLabel: 'Best Stint',
      totalLabel: 'Season Laps',
      curveLabel: '52-Week Telemetry Pace',
      motionLabel: 'Animate race car tracker dot, sector ticks & fastest-lap shimmer',
    },
    svgMeta: {
      'f1-hero.svg': {
        title: 'Pit Wall Telemetry Hero',
        subtitle:
          'Widescreen motorsport timing tower with animated circuit track dot, sector splits, driver badge, and telemetry metrics',
      },
      'f1-driver.svg': {
        title: 'Driver Superlicense Card',
        subtitle:
          'Paddock superlicense bio card with framed portrait, driver number, and Starts, Podiums, Laps, and Fans KPIs',
      },
      'f1-circuits.svg': {
        title: 'Featured Builds (P1–P4)',
        subtitle:
          '2x2 Grand Prix project grid with checkered flags, sector timing tags, and repository star counts',
      },
      'f1-compounds.svg': {
        title: 'Tire Compounds — Languages',
        subtitle:
          'Soft, Medium, Hard, Inter, and Wet compound rings paired with telemetry language share bars',
      },
      'f1-season.svg': {
        title: 'Season Pace — 26 Weeks',
        subtitle:
          '26x7 sector-colored lap consistency matrix paired with Lap Streak, Best Stint, and Season Laps',
      },
    },
    heroCaption: () =>
      'Live from the pit wall — repositories are podium builds, languages are tire compounds, and commits log every lap.',
    footerCaption: () => 'F1 Pit Wall · motorsport telemetry developer profile',
  },

  classicos: {
    id: 'classicos',
    label: 'Classic OS',
    setupTitle: 'CLASSIC OS 1984',
    folder: 'classicos',
    activeButtonClass: 'bg-zinc-200 text-zinc-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'About Mac' },
        { id: 'tracks', label: 'Folders' },
        { id: 'genres', label: 'Memory' },
        { id: 'activity', label: 'Disk Log' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'System ReadMe Note',
      avatarLabel: 'Desktop Profile Icon',
      avatarHelp: 'Embedded directly as base64 inside your Classic OS desktop and About window.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories mount as crisp desktop folder cards in Projects HD.',
      addTrackLabel: 'Add Folder',
      trackPrefix: 'DIR ',
      showNowSpinning: false,
      addGenreLabel: 'Add Process',
      streakLabel: 'Uptime',
      longestLabel: 'Peak Uptime',
      totalLabel: 'Writes / Yr',
      curveLabel: '52-Week Disk I/O Activity',
      motionLabel: 'Animate blinking menu cursor, progress bar & disk LED',
    },
    svgMeta: {
      'classicos-hero.svg': {
        title: 'Classic OS Desktop Hero',
        subtitle:
          '1984 desktop with top menu bar, pinstripe window chrome, floppy disk icons, portrait window, and live status strip',
      },
      'classicos-about.svg': {
        title: 'About This Developer Window',
        subtitle:
          'Classic System dialog window featuring embedded avatar, ReadMe bio, and 4 compact system counters',
      },
      'classicos-folders.svg': {
        title: 'Projects HD — Folder Grid',
        subtitle:
          '2x2 desktop finder window showcasing top repositories with pixel folder icons and star counts',
      },
      'classicos-memory.svg': {
        title: 'Memory Allocation — Languages',
        subtitle:
          'Classic System memory bar allocation showing top languages with striped retro progress bars',
      },
      'classicos-disk.svg': {
        title: 'Disk Activity — 26 Weeks',
        subtitle:
          '26x7 bitmap block activity matrix paired with Uptime, Peak Uptime, and Annual Writes readouts',
      },
    },
    heroCaption: () =>
      'Booted into Classic OS — repositories live in Projects HD, languages share system memory, and commits write to disk.',
    footerCaption: () => 'Classic OS · retro desktop developer profile',
  },

  vinyl: {
    id: 'vinyl',
    label: 'Vinyl Deck',
    setupTitle: 'VINYL TURNTABLE',
    folder: 'vinyl',
    activeButtonClass: 'bg-amber-600 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Sleeve' },
        { id: 'tracks', label: 'Pressings' },
        { id: 'genres', label: 'Grooves' },
        { id: 'activity', label: 'Spins' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Sleeve Liner Notes',
      avatarLabel: 'Center LP Label Artwork',
      avatarHelp: 'Embedded directly as base64 on the spinning LP center label and sleeve card.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories display as collectible LP record sleeves.',
      addTrackLabel: 'Add Pressing',
      trackPrefix: 'LP-',
      showNowSpinning: false,
      addGenreLabel: 'Add Groove',
      streakLabel: 'Spin Streak',
      longestLabel: 'Longest Side',
      totalLabel: 'Yearly Spins',
      curveLabel: '52-Week Acoustic Spin Log',
      motionLabel: 'Animate rotating 33 RPM vinyl platter & strobe dots',
    },
    svgMeta: {
      'vinyl-hero.svg': {
        title: '33 RPM Turntable Hero',
        subtitle:
          'Overhead walnut/slate turntable with slowly spinning grooved LP record, resting tonearm, and sleeve notes',
      },
      'vinyl-sleeve.svg': {
        title: 'Gatefold Sleeve — Profile',
        subtitle:
          'Archival record-sleeve bio card with circular LP avatar, catalog number, and 4 hi-fi metrics',
      },
      'vinyl-pressings.svg': {
        title: 'Featured Pressings (LP-01–04)',
        subtitle:
          '2x2 collectible album-sleeve cards with peeking vinyl discs, descriptions, and star ratings',
      },
      'vinyl-grooves.svg': {
        title: 'Groove Mix — Languages',
        subtitle:
          'Hi-fi fader tracks and RPM percentage bars displaying your primary programming languages',
      },
      'vinyl-spins.svg': {
        title: 'Spin Log — 26 Weeks',
        subtitle:
          '26x7 warm analog activity matrix paired with Spin Streak, Longest Side, and Yearly Spins',
      },
    },
    heroCaption: () =>
      'Spinning at 33⅓ RPM — repositories are limited pressings, languages shape the tone, and commits keep the needle moving.',
    footerCaption: () => 'Vinyl Deck · analog hi-fi developer profile',
  },

  grimoire: {
    id: 'grimoire',
    label: 'RPG Grimoire',
    setupTitle: 'RPG GRIMOIRE',
    folder: 'grimoire',
    activeButtonClass: 'bg-amber-700 text-amber-50 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Hero' },
        { id: 'tracks', label: 'Quests' },
        { id: 'genres', label: 'Attributes' },
        { id: 'activity', label: 'Chronicle' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Adventurer Lore / Bio',
      avatarLabel: 'Hero Crest Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Grimoire banner and character sheet.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories inscribe as Active Quests (I–IV) with rune emblems.',
      addTrackLabel: 'Add Quest',
      trackPrefix: 'QUEST ',
      showNowSpinning: false,
      addGenreLabel: 'Add Attribute',
      streakLabel: 'Bonfire Streak',
      longestLabel: 'Longest Quest',
      totalLabel: 'XP Earned',
      curveLabel: '52-Week Campaign Chronicle',
      motionLabel: 'Animate rotating rune ring, ember motes & XP shimmer',
    },
    svgMeta: {
      'grimoire-hero.svg': {
        title: 'Dark Fantasy Grimoire Hero',
        subtitle:
          'Ornate codex title plate with rotating arcane rune circle, hero portrait medallion, level badge, and HP/MP bars',
      },
      'grimoire-sheet.svg': {
        title: 'Character Sheet — Lore & Stats',
        subtitle:
          'Framed adventurer dossier with portrait medallion, lore bio, and Quests, Renown, XP, and Party counters',
      },
      'grimoire-quests.svg': {
        title: 'Quest Board (I–IV)',
        subtitle:
          '2x2 illuminated quest scroll grid with Roman numerals, arcane crests, synopses, and star renown',
      },
      'grimoire-attributes.svg': {
        title: 'Attribute Tree — Languages',
        subtitle:
          'RPG stat bars (INT, DEX, ARC, STR, WIS, LCK) mapped to your programming languages with mastery tiers',
      },
      'grimoire-chronicle.svg': {
        title: 'Campaign Chronicle — 26 Weeks',
        subtitle:
          '26x7 ember-and-gold rune activity matrix paired with Bonfire Streak, Longest Quest, and XP Earned',
      },
    },
    heroCaption: () =>
      'Inscribed in the codex — repositories are completed quests, languages forge your attributes, and commits kindle the flame.',
    footerCaption: () => 'RPG Grimoire · dark fantasy developer codex',
  },

  broadsheet: {
    id: 'broadsheet',
    label: 'Broadsheet',
    setupTitle: 'SWISS BROADSHEET',
    folder: 'broadsheet',
    activeButtonClass: 'bg-stone-300 text-stone-950 shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Masthead' },
        { id: 'tracks', label: 'Dispatches' },
        { id: 'genres', label: 'Index' },
        { id: 'activity', label: 'Almanac' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Editorial Lead / Deck',
      avatarLabel: 'Front-Page Author Portrait',
      avatarHelp: 'Embedded directly as base64 inside your newspaper front-page and byline cards.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories headline as Front-Page Dispatches (No. 01–04).',
      addTrackLabel: 'Add Dispatch',
      trackPrefix: 'NO. ',
      showNowSpinning: false,
      addGenreLabel: 'Add Column',
      streakLabel: 'Print Run',
      longestLabel: 'Longest Run',
      totalLabel: 'Editions / Yr',
      curveLabel: '52-Week Publication Almanac',
      motionLabel: 'Animate edition ticker pulse & press indicator',
    },
    svgMeta: {
      'broadsheet-hero.svg': {
        title: 'Front-Page Masthead Hero',
        subtitle:
          'Editorial newspaper front page with bold masthead, dateline rules, author portrait box, vermilion press seal, and lead stats',
      },
      'broadsheet-byline.svg': {
        title: 'Editorial Byline — Profile',
        subtitle:
          'Column-ruled author profile with crisp portrait, editorial deck, and 4 tabulated print figures',
      },
      'broadsheet-dispatches.svg': {
        title: 'Featured Dispatches (No. 01–04)',
        subtitle:
          '2x2 Swiss hairline-ruled news columns covering top repositories with language tags and star citations',
      },
      'broadsheet-index.svg': {
        title: 'Language Index — Print Chart',
        subtitle:
          'Clean newspaper bar chart with tabular percentages and Swiss typographic alignment',
      },
      'broadsheet-almanac.svg': {
        title: 'Publication Almanac — 26 Weeks',
        subtitle:
          '26x7 ink-density print matrix paired with Print Run, Longest Run, and Annual Editions counters',
      },
    },
    heroCaption: () =>
      'Set in crisp column rules — repositories are front-page dispatches, languages form the index, and commits mark every edition.',
    footerCaption: () => 'Swiss Broadsheet · editorial print developer profile',
  },

  apollo: {
    id: 'apollo',
    label: 'Apollo Flight',
    setupTitle: 'APOLLO MISSION CONTROL',
    folder: 'apollo',
    activeButtonClass: 'bg-sky-600 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Commander' },
        { id: 'tracks', label: 'Missions' },
        { id: 'genres', label: 'Subsystems' },
        { id: 'activity', label: 'Telemetry' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Flight Directive / Bio',
      avatarLabel: 'Flight Crew Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Mission Control banner and Crew Dossier.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories deploy as Apollo Mission Patches (STS-01–04).',
      addTrackLabel: 'Add Mission',
      trackPrefix: 'STS-',
      showNowSpinning: false,
      addGenreLabel: 'Add Subsystem',
      streakLabel: 'MET Streak',
      longestLabel: 'Max Orbit',
      totalLabel: 'Telemetry Pts',
      curveLabel: '52-Week Launch Window Log',
      motionLabel: 'Animate orbital spacecraft trajectory, radar sweep & GO beacon',
    },
    svgMeta: {
      'apollo-hero.svg': {
        title: 'Mission Control Flight Deck Hero',
        subtitle:
          'Vintage aerospace console with animated Earth-to-Moon trajectory plot, crew portrait, GO/NO-GO status, and flight metrics',
      },
      'apollo-crew.svg': {
        title: 'Flight Crew Manifest — Profile',
        subtitle:
          'Aerospace personnel card with portrait frame, mission directive bio, and 4 flight-ready counters',
      },
      'apollo-missions.svg': {
        title: 'Mission Patches (STS-01–04)',
        subtitle:
          '2x2 orbital mission grid featuring bespoke vector mission emblems, descriptions, and star counts',
      },
      'apollo-subsystems.svg': {
        title: 'Subsystem Allocation — Languages',
        subtitle:
          'Flight-computer bus gauges displaying language shares with crisp instrumentation ticks',
      },
      'apollo-telemetry.svg': {
        title: 'Launch Telemetry — 26 Weeks',
        subtitle:
          '26x7 orbital telemetry heatmap paired with MET Streak, Max Orbit, and Annual Telemetry counters',
      },
    },
    heroCaption: () =>
      'All stations report GO — repositories are flight missions, languages power onboard subsystems, and commits log mission elapsed time.',
    footerCaption: () => 'Apollo Mission Control · aerospace telemetry developer profile',
  },

  chrono: {
    id: 'chrono',
    label: 'Swiss Chronograph',
    setupTitle: 'SWISS CHRONOGRAPH',
    folder: 'chrono',
    activeButtonClass: 'bg-amber-600 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Caliber' },
        { id: 'tracks', label: 'Works' },
        { id: 'genres', label: 'Gears' },
        { id: 'activity', label: 'Chrono' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Horologist Note',
      avatarLabel: 'Caliber Portrait',
      avatarHelp: 'Embedded as base64 inside your watch dial and caliber specification sheet.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories render as machined mechanical complication plates.',
      addTrackLabel: 'Add Work',
      trackPrefix: 'CAL-',
      showNowSpinning: false,
      addGenreLabel: 'Add Gear',
      streakLabel: 'Power Reserve',
      longestLabel: 'Max Cadence',
      totalLabel: 'Beats / Year',
      curveLabel: '52-Week Escapement Rhythm',
      motionLabel: 'Animate sweeping chronograph second hand',
    },
    svgMeta: {
      'chrono-hero.svg': {
        title: 'Swiss Chronograph — Dial Hero',
        subtitle:
          'Machined mechanical watch dial with animated sweeping hand, sub-dial counters, and date aperture',
      },
      'chrono-caliber.svg': {
        title: 'Caliber Specification — Profile',
        subtitle:
          'Precision watchmaker bio card with portrait aperture and four horological metric jewels',
      },
      'chrono-complications.svg': {
        title: 'Complications — Featured Works',
        subtitle:
          '2x2 machined watch-case repository plates with horology emblems and star ratings',
      },
      'chrono-gears.svg': {
        title: 'Gear Train — Languages',
        subtitle: 'Calibrated torque gauges showing top language shares across your codebase',
      },
      'chrono-chronograph.svg': {
        title: 'Chronograph Log — 26 Weeks',
        subtitle: '26x7 mechanical cadence grid paired with power-reserve streak readouts',
      },
    },
    heroCaption: () =>
      'Swiss-precision engineering — repositories are mechanical complications, languages drive the gear train, and commits keep time.',
    footerCaption: () => 'Swiss Chronograph · horology developer edition',
  },

  ukiyoe: {
    id: 'ukiyoe',
    label: 'Zen Ukiyo-e',
    setupTitle: 'ZEN UKIYO-E',
    folder: 'ukiyoe',
    activeButtonClass: 'bg-rose-700 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Scroll' },
        { id: 'tracks', label: 'Plates' },
        { id: 'genres', label: 'Pigments' },
        { id: 'activity', label: 'Seasons' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Monograph Bio',
      avatarLabel: 'Portrait Medallion',
      avatarHelp: 'Embedded as base64 inside your woodblock scroll and monograph header.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories appear as numbered woodblock exhibition plates.',
      addTrackLabel: 'Add Plate',
      trackPrefix: 'PLATE ',
      showNowSpinning: false,
      addGenreLabel: 'Add Pigment',
      streakLabel: 'Current Flow',
      longestLabel: 'Longest Flow',
      totalLabel: 'Strokes / Year',
      curveLabel: '52-Week Ink Rhythm',
      motionLabel: 'Animate drifting mountain mist',
    },
    svgMeta: {
      'ukiyoe-hero.svg': {
        title: 'Zen Ukiyo-e — Woodblock Hero',
        subtitle:
          'Archival Japanese woodblock horizon with drifting mist, vermilion hanko seal, and calm typography',
      },
      'ukiyoe-scroll.svg': {
        title: 'Monograph Scroll — Profile',
        subtitle: 'Editorial biography card with portrait medallion, seal mark, and four metrics',
      },
      'ukiyoe-plates.svg': {
        title: 'Exhibition Plates (01–04)',
        subtitle: '2x2 woodblock repository plates with bespoke wave, fan, pine, and lantern seals',
      },
      'ukiyoe-pigments.svg': {
        title: 'Pigment Palette — Languages',
        subtitle: 'Mineral pigment bars displaying language composition and shares',
      },
      'ukiyoe-seasons.svg': {
        title: 'Four Seasons — 26 Weeks',
        subtitle: '26x7 ink-wash cadence blocks with flow streak and annual stroke readouts',
      },
    },
    heroCaption: () =>
      'Crafted in quiet balance — each repository is an exhibition plate, each language a mineral pigment.',
    footerCaption: () => 'Zen Ukiyo-e · archival woodblock developer monograph',
  },

  cad: {
    id: 'cad',
    label: 'Architectural CAD',
    setupTitle: 'ARCHITECTURAL CAD',
    folder: 'cad',
    activeButtonClass: 'bg-sky-700 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Title Block' },
        { id: 'tracks', label: 'Modules' },
        { id: 'genres', label: 'Materials' },
        { id: 'activity', label: 'Schedule' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Design Brief',
      avatarLabel: 'Architect Elevation Portrait',
      avatarHelp: 'Embedded as base64 inside your drafting sheet and specification block.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories render as dimensioned CAD structural module callouts.',
      addTrackLabel: 'Add Module',
      trackPrefix: 'DWG-',
      showNowSpinning: false,
      addGenreLabel: 'Add Material',
      streakLabel: 'Build Streak',
      longestLabel: 'Peak Sprint',
      totalLabel: 'Revisions / Year',
      curveLabel: '52-Week Revision Cadence',
      motionLabel: 'Animate drafting scanline',
    },
    svgMeta: {
      'cad-hero.svg': {
        title: 'Architectural CAD — Master Sheet',
        subtitle:
          'Orthographic blueprint with isometric wireframe structure, animated drafting scanline, and engineering title block',
      },
      'cad-spec.svg': {
        title: 'Specification Block — Profile',
        subtitle:
          'Drafting title block featuring architect portrait, design brief, and four metric callouts',
      },
      'cad-modules.svg': {
        title: 'Structural Modules (DWG-01–04)',
        subtitle:
          '2x2 dimensioned blueprint cards with orthographic crosshairs, descriptions, and star counts',
      },
      'cad-materials.svg': {
        title: 'Bill of Materials — Languages',
        subtitle: 'Calibrated drafting scales displaying language allocation percentages',
      },
      'cad-schedule.svg': {
        title: 'Revision Schedule — 26 Weeks',
        subtitle: '26x7 blueprint revision matrix with build streak and annual revision totals',
      },
    },
    heroCaption: () =>
      'Drawn to scale — repositories are structural modules, languages form the bill of materials, and commits mark revisions.',
    footerCaption: () => 'Architectural CAD · technical blueprint developer profile',
  },

  botanical: {
    id: 'botanical',
    label: 'Botanical Journal',
    setupTitle: 'BOTANICAL JOURNAL',
    folder: 'botanical',
    activeButtonClass: 'bg-emerald-700 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Naturalist' },
        { id: 'tracks', label: 'Specimens' },
        { id: 'genres', label: 'Flora' },
        { id: 'activity', label: 'Bloom' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Field Notes',
      avatarLabel: 'Naturalist Portrait',
      avatarHelp: 'Embedded as base64 inside your herbarium cover and field notes card.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories appear as catalogued botanical specimen plates.',
      addTrackLabel: 'Add Specimen',
      trackPrefix: 'FIG. ',
      showNowSpinning: false,
      addGenreLabel: 'Add Species',
      streakLabel: 'Growing Streak',
      longestLabel: 'Longest Bloom',
      totalLabel: 'Entries / Year',
      curveLabel: '52-Week Seasonal Growth',
      motionLabel: 'Animate drifting pollen specks',
    },
    svgMeta: {
      'botanical-hero.svg': {
        title: 'Botanical Journal — Herbarium Cover',
        subtitle:
          'Naturalist specimen plate with botanical line illustration, taxonomic metadata, and gentle floating pollen',
      },
      'botanical-notes.svg': {
        title: 'Field Notes — Profile',
        subtitle:
          'Naturalist dossier with portrait vignette, field observations, and four catalogued metrics',
      },
      'botanical-specimens.svg': {
        title: 'Pressed Specimens (FIG. 01–04)',
        subtitle:
          '2x2 herbarium specimen plates featuring bespoke leaf, fern, blossom, and seed sketches',
      },
      'botanical-flora.svg': {
        title: 'Flora Taxonomy — Languages',
        subtitle: 'Botanical swatch bars mapping language distribution across the archive',
      },
      'botanical-bloom.svg': {
        title: 'Seasonal Bloom — 26 Weeks',
        subtitle: '26x7 botanical growth heatmap paired with streak and annual field entries',
      },
    },
    heroCaption: () =>
      'Catalogued in the field — repositories are pressed specimens, languages classify the flora, and commits track the season.',
    footerCaption: () => 'Botanical Journal · archival herbarium developer profile',
  },

  cinema: {
    id: 'cinema',
    label: '35mm Film Reel',
    setupTitle: '35MM FILM REEL',
    folder: 'cinema',
    activeButtonClass: 'bg-amber-700 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Director' },
        { id: 'tracks', label: 'Reels' },
        { id: 'genres', label: 'Grading' },
        { id: 'activity', label: 'Timeline' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Director Statement',
      avatarLabel: 'Director Still',
      avatarHelp: 'Embedded as base64 inside your 35mm film strip hero and production slate.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories appear as featured 35mm screening reels.',
      addTrackLabel: 'Add Reel',
      trackPrefix: 'REEL ',
      showNowSpinning: false,
      addGenreLabel: 'Add Channel',
      streakLabel: 'Shoot Streak',
      longestLabel: 'Longest Run',
      totalLabel: 'Frames / Year',
      curveLabel: '52-Week Editing Timeline',
      motionLabel: 'Animate rotating 35mm projector reel',
    },
    svgMeta: {
      'cinema-hero.svg': {
        title: '35mm Film Reel — Opening Title',
        subtitle:
          'Sprocket-perforated cinema frame with clapperboard stripes, animated rotating projector reel, and director credit',
      },
      'cinema-slate.svg': {
        title: 'Production Slate — Profile',
        subtitle:
          'Director clapperboard slate with portrait still, production note, and four box-office counters',
      },
      'cinema-reels.svg': {
        title: 'Featured Reels (REEL 01–04)',
        subtitle: '2x2 screening cards with scene/take callouts, aperture marks, and star ratings',
      },
      'cinema-grading.svg': {
        title: 'Color Grading — Languages',
        subtitle: 'Cinema exposure bars displaying language balance across your filmography',
      },
      'cinema-cuts.svg': {
        title: 'Editing Timeline — 26 Weeks',
        subtitle: '26x7 cinema timeline strip with shoot streak and annual frame count',
      },
    },
    heroCaption: () =>
      'Shot on 35mm — repositories are feature reels, languages shape the color grade, and commits cut the timeline.',
    footerCaption: () => '35mm Film Reel · cinema studio developer profile',
  },

  aviation: {
    id: 'aviation',
    label: 'Boarding Pass',
    setupTitle: 'BOARDING PASS',
    folder: 'aviation',
    activeButtonClass: 'bg-teal-700 text-white shadow-xs',
    ui: {
      tabs: [
        { id: 'profile', label: 'Passenger' },
        { id: 'tracks', label: 'Passes' },
        { id: 'genres', label: 'Routes' },
        { id: 'activity', label: 'Logbook' },
        { id: 'style', label: 'Style' },
      ],
      bioLabel: 'Flight Manifest Note',
      avatarLabel: 'Crew ID Photo',
      avatarHelp: 'Embedded as base64 inside your departure board and crew manifest.',
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      tracksHint: 'Top 4 repositories render as perforated boarding-pass flight stubs.',
      addTrackLabel: 'Add Flight',
      trackPrefix: 'FLT ',
      showNowSpinning: false,
      addGenreLabel: 'Add Route',
      streakLabel: 'Flight Streak',
      longestLabel: 'Longest Haul',
      totalLabel: 'Miles / Year',
      curveLabel: '52-Week Flight Log',
      motionLabel: 'Animate flight-route marker',
    },
    svgMeta: {
      'aviation-hero.svg': {
        title: 'Departure Board — Boarding Hero',
        subtitle:
          'Split-flap airport departure banner with animated flight path, gate/seat callouts, barcode strip, and crew ID',
      },
      'aviation-manifest.svg': {
        title: 'Crew Manifest — Profile',
        subtitle:
          'First-class passenger/pilot dossier with ID portrait, bio, and four flight-hour metrics',
      },
      'aviation-passes.svg': {
        title: 'Boarding Stubs (FLT 01–04)',
        subtitle:
          '2x2 perforated boarding-pass cards with tear notches, flight numbers, and star counts',
      },
      'aviation-routes.svg': {
        title: 'Route Allocation — Languages',
        subtitle: 'Runway telemetry bars showing language shares across active airframes',
      },
      'aviation-logbook.svg': {
        title: 'Pilot Logbook — 26 Weeks',
        subtitle: '26x7 flight-hours heatmap with active flight streak and annual logbook total',
      },
    },
    heroCaption: () =>
      'Now boarding at Gate A1 — repositories are flight stubs, languages chart the routes, and commits fill the logbook.',
    footerCaption: () => 'Boarding Pass · aviation departure developer profile',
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
  TEMPLATE_REGISTRY.anime,
  TEMPLATE_REGISTRY.valorant,
  TEMPLATE_REGISTRY.gtavi,
  TEMPLATE_REGISTRY.f1,
  TEMPLATE_REGISTRY.classicos,
  TEMPLATE_REGISTRY.vinyl,
  TEMPLATE_REGISTRY.grimoire,
  TEMPLATE_REGISTRY.broadsheet,
  TEMPLATE_REGISTRY.apollo,
  TEMPLATE_REGISTRY.chrono,
  TEMPLATE_REGISTRY.ukiyoe,
  TEMPLATE_REGISTRY.cad,
  TEMPLATE_REGISTRY.botanical,
  TEMPLATE_REGISTRY.cinema,
  TEMPLATE_REGISTRY.aviation,
];
