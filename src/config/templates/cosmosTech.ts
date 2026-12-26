import { defineTemplate, TemplateDefinition } from './types';

export const COSMOS_TECH_TEMPLATES = {
  holo: defineTemplate({
    id: 'holo',
    label: 'Holo Card',
    activeButtonClass: 'bg-fuchsia-500 text-white shadow-xs',
    tabs: ['Collector', 'Cards', 'Powers', 'Season'],
    ui: {
      bioLabel: 'Collector Bio',
      avatarLabel: 'Collector Card Artwork',
      avatarHelp:
        'Embedded directly as base64 inside your holographic trading card and collector bio SVGs.',
      tracksHint: 'Top 4 repositories appear in the Card 01–04 holographic grid.',
      addTrackLabel: 'Add Card',
      trackPrefix: 'CARD ',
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
    footerCaption: "Holo Card · collector's edition",
  }),

  metro: defineTemplate({
    id: 'metro',
    label: 'Metro',
    setupTitle: 'COMMIT METRO',
    activeButtonClass: 'bg-blue-500 text-white shadow-xs',
    tabs: ['Interchange', 'Stations', 'Lines', 'Timetable'],
    ui: {
      bioLabel: 'Interchange Bio',
      avatarLabel: 'Interchange Hub Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your central metro hub and interchange card SVGs.',
      showYearsActive: false,
      tracksHint: 'Top 8 appear as stops on the Metro Map; top 4 appear in Station 01–04.',
      addTrackLabel: 'Add Station',
      trackPrefix: 'STATION ',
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
    heroCaption: 'Every line is a language I write; every stop is one of my projects.',
  }),

  solar: defineTemplate({
    id: 'solar',
    label: 'Solar System',
    activeButtonClass: 'bg-amber-400 text-slate-950 shadow-xs',
    tabs: ['The Sun', 'Moons', 'Planets', 'Orbit Log'],
    ui: {
      bioLabel: 'Solar Bio',
      avatarLabel: 'Sun Center Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your central sun avatar and profile card SVGs.',
      showYearsActive: false,
      tracksHint: 'Top 5 orbit as moons in the Solar System; top 4 appear in Moon 01–04.',
      addTrackLabel: 'Add Moon',
      trackPrefix: 'MOON ',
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
    heroCaption: 'I am the sun; my languages are the planets and my projects their moons.',
    footerCaption: 'Solar System · planets are languages, moons are repos',
  }),

  galaxy: defineTemplate({
    id: 'galaxy',
    label: 'Repo Galaxy',
    activeButtonClass: 'bg-indigo-500 text-white shadow-xs',
    tabs: ['Galaxy', 'Stars', 'Arms', 'Stats'],
    ui: {
      bioLabel: 'Subtitle / Tagline',
      avatarLabel: 'Avatar',
      avatarHelp: '',
      showYearsActive: false,
      showLocationRole: false,
      showAvatar: false,
      showWeeklyCurve: false,
      tracksHint: 'Top 8 plot as stars in the galaxy; top 4 appear in Brightest Stars.',
      addTrackLabel: 'Add Star',
      trackPrefix: 'STAR ',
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
  }),

  signal: defineTemplate({
    id: 'signal',
    label: 'Living Signal',
    activeButtonClass: 'bg-blue-400 text-slate-950 shadow-xs',
    tabs: ['Identity', 'Projects', 'Spectrum', 'Energy'],
    ui: {
      bioLabel: 'Identity Bio',
      avatarLabel: 'Halftone Portrait Avatar',
      avatarHelp:
        'Embedded directly as base64 and rendered through a halftone dot-matrix blueprint screen in your Living Identity hero SVG.',
      showYearsActive: false,
      tracksHint: 'Top 4 appear in Constellation, Launch Sequence, and Shipped Signals.',
      addTrackLabel: 'Add Node',
      trackPrefix: 'NODE ',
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
  }),

  circuit: defineTemplate({
    id: 'circuit',
    label: 'Cyber Circuit',
    activeButtonClass: 'bg-[#42e8e0] text-slate-950 shadow-xs',
    tabs: ['Core', 'Modules', 'Signal Bus', 'Clock'],
    ui: {
      bioLabel: 'System Bio',
      avatarLabel: 'Silicon Die Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your chamfered Processor Core silicon die SVG.',
      showYearsActive: false,
      tracksHint: 'Top 6 wire directly to the hero circuit endpoints; top 4 mount as IC chips below.',
      addTrackLabel: 'Add Module',
      trackPrefix: 'MOD-',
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
    heroCaption:
      'Animated isometric PCB traces route signal to the core workstation — modules are repositories, channels are languages.',
    footerCaption: 'Cyber Circuit · animated PCB developer profile',
  }),

  bento: defineTemplate({
    id: 'bento',
    label: 'Bento Profile',
    activeButtonClass: 'bg-sky-600 text-white shadow-xs',
    tabs: ['Profile', 'Repos', 'Stack', 'Activity'],
    ui: {
      bioLabel: 'Sidebar & Quote Bio',
      avatarLabel: 'Profile Avatar',
      avatarHelp: 'Embedded directly as base64 in the left GitHub profile sidebar card.',
      tracksHint: 'Top 4 repositories display in the Featured Repositories bento grid.',
      addTrackLabel: 'Add Repo',
      trackPrefix: 'REPO ',
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Total Commits',
      curveLabel: '52-Week Contribution Activity',
      motionLabel: 'Animate peak contribution cells',
    },
    svgMeta: {
      'bento-hero.svg': {
        title: 'Bento Profile & Scenic Banner',
        subtitle: 'Split profile sidebar card paired with a twilight horizon signature banner and status tags',
      },
      'bento-kpis.svg': {
        title: 'KPI Row & Highlights Ribbon',
        subtitle: 'Four summary counters above a full-bio highlights panel and milestone chips',
      },
      'bento-projects.svg': {
        title: 'Featured Repositories (01–04)',
        subtitle: '2x2 GitHub-native repository cards with language dots, public badges, and star counts',
      },
      'bento-stack.svg': {
        title: 'Split Stack & Top Languages',
        subtitle: '4x2 tool icon tiles beside a top-5 horizontal language breakdown',
      },
      'bento-activity.svg': {
        title: 'Contribution Activity — 26 Weeks',
        subtitle: '26x7 contribution grid paired with current streak, longest streak, and total commits',
      },
    },
    footerCaption: 'Bento Profile · modular GitHub-native dashboard',
  }),

  dossier: defineTemplate({
    id: 'dossier',
    label: 'Apex Dossier',
    activeButtonClass: 'bg-cyan-600 text-white shadow-xs',
    tabs: ['Identity', 'Projects', 'Stack', 'Impact'],
    ui: {
      bioLabel: 'Dossier Summary Bio',
      avatarLabel: 'Dossier Portrait',
      avatarHelp: 'Embedded as base64 across your hero, roles, impact, and connect cards.',
      tracksHint: 'Top repositories feature inside the Apex Dossier projects plate.',
      addTrackLabel: 'Add Case',
      trackPrefix: 'CASE ',
      addGenreLabel: 'Add Capability',
      streakLabel: 'Active Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Output Signal',
      motionLabel: 'Animate radar pulse dot & telemetry scan bar',
    },
    svgMeta: {
      'dossier-hero.svg': {
        title: 'Apex Dossier Hero',
        subtitle: 'Command-deck identity card with corner-bracketed portrait, full bio, and telemetry footer',
      },
      'dossier-focus.svg': {
        title: '01 // Core Focus',
        subtitle: 'Focused capability breakdown card highlighting primary engineering lanes',
        halfWidth: true,
      },
      'dossier-roles.svg': {
        title: '02 // More Than a Job Title',
        subtitle: 'Numbered checklist beside portrait frame with expandable full-bio footer strip',
        halfWidth: true,
      },
      'dossier-stack.svg': {
        title: '03 // Technical Stack',
        subtitle: 'Structured skill matrix with vector tool icons and percentage meters',
      },
      'dossier-projects.svg': {
        title: '04 // Featured Projects',
        subtitle: 'High-contrast repository dossier cards with language badges and star counters',
      },
      'dossier-impact.svg': {
        title: 'Impact Telemetry',
        subtitle: 'Contribution metrics, portrait emblem, and annual shipping highlights',
      },
      'dossier-connect.svg': {
        title: '05 // Let’s Connect',
        subtitle: '2x2 social channels grid paired with framed avatar and reply signal strip',
      },
    },
    footerCaption: 'Apex Dossier · tactical engineering profile suite',
  }),

  matrix: defineTemplate({
    id: 'matrix',
    label: 'Matrix Pop',
    activeButtonClass: 'bg-purple-600 text-white shadow-xs',
    tabs: ['Portrait', 'Repos', 'Stack', 'Activity'],
    ui: {
      bioLabel: 'Quote Box Bio',
      avatarLabel: 'Halftone Pop Portrait',
      avatarHelp: 'Rendered through a vibrant multi-hue halftone dot-grid mask in the hero card.',
      tracksHint: 'Top 4 repositories display in the Featured Repositories card.',
      addTrackLabel: 'Add Repo',
      trackPrefix: 'NODE ',
      addGenreLabel: 'Add Tech',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Annual Commits',
      curveLabel: '52-Week Contribution Matrix',
      motionLabel: 'Animate halftone dot pulses',
    },
    svgMeta: {
      'matrix-hero.svg': {
        title: 'Matrix Pop Halftone Hero',
        subtitle: 'Binary code field, halftone portrait, 3D extruded name wordmark, and expandable quote box',
      },
      'matrix-kpis.svg': {
        title: 'KPI Sparkline Cards',
        subtitle: 'Four colorful metric tiles with stepped mini sparkline bars',
      },
      'matrix-repos.svg': {
        title: 'Featured Repositories (01–04)',
        subtitle: '2x2 neon-accented repo cards with language badges and star counts',
      },
      'matrix-stack.svg': {
        title: 'Tech Stack Bars',
        subtitle: 'Bold language rows with framed short codes and rounded progress bars',
      },
      'matrix-activity.svg': {
        title: 'Contribution Matrix — 26 Weeks',
        subtitle: '26x7 matrix heatmap with glowing peak cells and streak counters',
      },
    },
    footerCaption: 'Matrix Pop · halftone code-art developer profile',
  }),

  squares: defineTemplate({
    id: 'squares',
    label: 'Contribution Squares',
    activeButtonClass: 'bg-red-600 text-white shadow-xs',
    tabs: ['Header', 'Projects', 'Stack', 'Streak'],
    ui: {
      bioLabel: 'Header Bio',
      avatarLabel: 'Square-Grid Portrait',
      avatarHelp: 'Converted into a multi-tone contribution-square luminance portrait on the hero card.',
      tracksHint: 'Top 4 repositories render as dedicated full-width project cards.',
      addTrackLabel: 'Add Project',
      trackPrefix: 'PRJ ',
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Commit Squares',
      motionLabel: 'Animate rippled square-cell pop cycles & sweep bars',
    },
    svgMeta: {
      'squares-hero.svg': {
        title: 'Pixel-Name Square Header',
        subtitle: 'Luminance square portrait beside dot-matrix pixel display name and full bio',
      },
      'squares-about.svg': {
        title: 'About // Git Log Graph',
        subtitle: 'Animated git-log commit timeline showing recent activity nodes',
      },
      'squares-stack.svg': {
        title: 'Tech Stack Square Grid',
        subtitle: '8-column tile grid with crisp vector icons for your languages and tools',
      },
      'squares-stats.svg': {
        title: 'GitHub Stats Squares',
        subtitle: 'High-contrast KPI dashboard built from contribution square aesthetics',
        halfWidth: true,
      },
      'squares-languages.svg': {
        title: 'Top Languages Breakdown',
        subtitle: 'Segmented square progress bars displaying your language mix',
        halfWidth: true,
      },
      'squares-streak.svg': {
        title: 'Streak & Cadence Card',
        subtitle: 'Highlighted current and longest streaks with animated glow rings',
      },
      'squares-projects-heading.svg': {
        title: 'Projects Section Banner',
        subtitle: 'Full-width heading divider introducing your featured builds',
      },
      'squares-project-1.svg': {
        title: 'Featured Project Card 01',
        subtitle: 'Dedicated showcase card for your top repository',
        halfWidth: true,
      },
      'squares-project-2.svg': {
        title: 'Featured Project Card 02',
        subtitle: 'Dedicated showcase card for your second repository',
        halfWidth: true,
      },
      'squares-project-3.svg': {
        title: 'Featured Project Card 03',
        subtitle: 'Dedicated showcase card for your third repository',
        halfWidth: true,
      },
      'squares-project-4.svg': {
        title: 'Featured Project Card 04',
        subtitle: 'Dedicated showcase card for your fourth repository',
        halfWidth: true,
      },
      'squares-footer.svg': {
        title: 'git push origin Footer',
        subtitle: 'Animated progress square strip concluding the profile suite',
      },
    },
    footerCaption: 'Contribution Squares · 12-card animated pixel grid suite',
  }),

  terminal: defineTemplate({
    id: 'terminal',
    label: 'Terminal TTY',
    activeButtonClass: 'bg-emerald-600 text-white shadow-xs',
    tabs: ['whoami', 'Projects', 'Stack', 'Heatmap'],
    ui: {
      bioLabel: 'cat about.md Bio',
      avatarLabel: 'ASCII Dot Portrait',
      avatarHelp: 'Rendered through a halftone duotone circle mask inside the terminal window.',
      tracksHint: 'Top 4 repositories display in ls -la ./projects.',
      addTrackLabel: 'Add Dir',
      trackPrefix: './',
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'This Year',
      curveLabel: '52-Week git log --heatmap',
      motionLabel: 'Animate blinking cursor & dot-matrix pulse',
    },
    svgMeta: {
      'terminal-hero.svg': {
        title: 'Terminal Window Hero',
        subtitle: 'macOS-style shell window with dot-matrix portrait, whoami, expandable cat about.md, SYS_INFO, and KPIs',
      },
      'terminal-stats.svg': {
        title: 'stats & git log -n 3',
        subtitle: 'Split command output showing annual metrics and recent commit hashes',
      },
      'terminal-projects.svg': {
        title: 'ls -la ./projects',
        subtitle: '2x2 directory cards with Unix permission headers, descriptions, and star counts',
      },
      'terminal-stack.svg': {
        title: 'tech --stack',
        subtitle: 'Clean monospace progress bars mapping your top languages and tools',
      },
      'terminal-activity.svg': {
        title: 'git log --heatmap',
        subtitle: '26x7 contribution heatmap paired with streak and yearly count boxes',
      },
    },
    footerCaption: 'Terminal TTY · minimalist shell developer profile',
  }),

  aurora: defineTemplate({
    id: 'aurora',
    label: 'Aurora Glass',
    activeButtonClass: 'bg-cyan-500 text-slate-950 shadow-xs',
    tabs: ['Identity', 'Builds', 'Stack', 'Badge'],
    ui: {
      bioLabel: 'Viewfinder Bio',
      avatarLabel: 'Badge & Footer Portrait',
      avatarHelp: 'Embedded directly as base64 inside your hero viewfinder, swinging lanyard ID badge, and connect footer.',
      tracksHint: 'Top repositories appear in the ID badge star bars and dashboard.',
      addTrackLabel: 'Add Repo',
      trackPrefix: 'BUILD ',
      addGenreLabel: 'Add Skill',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Activity Curve',
      motionLabel: 'Animate viewfinder, orbits, foil sweep & carousel',
    },
    svgMeta: {
      'aurora-hero.svg': {
        title: 'Viewfinder Hero Card',
        subtitle: 'Camera viewfinder hero with corner brackets, REC pulse, aurora name, expandable bio, and scrubber bar',
      },
      'aurora-build.svg': {
        title: 'What I Build',
        subtitle: 'Fake browser window card highlighting your core engineering capabilities',
        halfWidth: true,
      },
      'aurora-life.svg': {
        title: 'Life & Story Carousel',
        subtitle: 'Auto-cycling hobby slides with story-style progress bars and daily rings',
        halfWidth: true,
      },
      'aurora-stack.svg': {
        title: 'Tech Orbit & Chip Grid',
        subtitle: 'Tilted orbital rings around a glowing core paired with grouped glowing skill chips',
      },
      'aurora-badge.svg': {
        title: 'Holographic ID Badge & KPIs',
        subtitle: 'Swinging lanyard ID badge with foil sweep beside live KPI tiles and repo star bars',
      },
      'aurora-connect.svg': {
        title: 'Connect Footer Card',
        subtitle: 'Avatar with glowing handle sign beside a 2x2 grid of nudging link cards',
      },
    },
    footerCaption: 'Aurora Glass · midnight glass animated portfolio',
  }),

  commitcity: defineTemplate({
    id: 'commitcity',
    label: '3D Commit City',
    activeButtonClass: 'bg-violet-500 text-white shadow-xs',
    tabs: ['Skyline', 'Projects', 'Districts', 'Metrics'],
    ui: {
      bioLabel: 'Skyline Header Bio',
      avatarLabel: 'Skyline Badge Avatar',
      avatarHelp: 'Embedded directly as base64 inside the skyline hero and connect footer cards.',
      tracksHint: 'Top 4 repositories display in the City Directory star-gauge table.',
      addTrackLabel: 'Add Landmark',
      trackPrefix: 'TOWER ',
      addGenreLabel: 'Add District',
      streakLabel: 'Current Streak',
      longestLabel: 'Longest Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Skyline Heights',
      motionLabel: 'Animate stars, rooftop beacons & star-gauge sweeps',
    },
    svgMeta: {
      'city-hero.svg': {
        title: '3D Contribution Skyline',
        subtitle: 'Isometric 52-week contribution city with glowing towers, peak beacons, KPIs, and expandable bio',
      },
      'city-projects.svg': {
        title: 'City Directory — Projects Table',
        subtitle: 'Top repositories with language pills, descriptions, star counts, and aurora bar gauges',
      },
      'city-districts.svg': {
        title: 'Language Districts',
        subtitle: 'Isometric mini-buildings scaled by your top language shares',
        halfWidth: true,
      },
      'city-metrics.svg': {
        title: 'Elevation Metrics',
        subtitle: 'Four vertical tower gauges for commits, streaks, and repositories',
        halfWidth: true,
      },
      'city-connect.svg': {
        title: 'Connect at Nightfall Footer',
        subtitle: 'Silhouette skyline footer with avatar, handle, metadata chips, and live status beacon',
      },
    },
    footerCaption: '3D Commit City · isometric contribution skyline',
  }),
} satisfies Record<string, TemplateDefinition>;
