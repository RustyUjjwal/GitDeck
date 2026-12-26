import { defineTemplate, TemplateDefinition } from './types';

export const EDITORIAL_CRAFT_TEMPLATES = {
  broadsheet: defineTemplate({
    id: 'broadsheet',
    label: 'Broadsheet',
    setupTitle: 'SWISS BROADSHEET',
    activeButtonClass: 'bg-stone-300 text-stone-950 shadow-xs',
    tabs: ['Masthead', 'Dispatches', 'Index', 'Almanac'],
    ui: {
      bioLabel: 'Editorial Lead / Deck',
      avatarLabel: 'Front-Page Author Portrait',
      avatarHelp: 'Embedded directly as base64 inside your newspaper front-page and byline cards.',
      tracksHint: 'Top 4 repositories headline as Front-Page Dispatches (No. 01–04).',
      addTrackLabel: 'Add Dispatch',
      trackPrefix: 'NO. ',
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
    heroCaption:
      'Set in crisp column rules — repositories are front-page dispatches, languages form the index, and commits mark every edition.',
    footerCaption: 'Swiss Broadsheet · editorial print developer profile',
  }),

  apollo: defineTemplate({
    id: 'apollo',
    label: 'Apollo Flight',
    setupTitle: 'APOLLO MISSION CONTROL',
    activeButtonClass: 'bg-sky-600 text-white shadow-xs',
    tabs: ['Commander', 'Missions', 'Subsystems', 'Telemetry'],
    ui: {
      bioLabel: 'Flight Directive / Bio',
      avatarLabel: 'Flight Crew Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Mission Control banner and Crew Dossier.',
      tracksHint: 'Top 4 repositories deploy as Apollo Mission Patches (STS-01–04).',
      addTrackLabel: 'Add Mission',
      trackPrefix: 'STS-',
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
    heroCaption:
      'All stations report GO — repositories are flight missions, languages power onboard subsystems, and commits log mission elapsed time.',
    footerCaption: 'Apollo Mission Control · aerospace telemetry developer profile',
  }),

  chrono: defineTemplate({
    id: 'chrono',
    label: 'Swiss Chronograph',
    activeButtonClass: 'bg-amber-600 text-white shadow-xs',
    tabs: ['Caliber', 'Works', 'Gears', 'Chrono'],
    ui: {
      bioLabel: 'Horologist Note',
      avatarLabel: 'Caliber Portrait',
      avatarHelp: 'Embedded as base64 inside your watch dial and caliber specification sheet.',
      tracksHint: 'Top 4 repositories render as machined mechanical complication plates.',
      addTrackLabel: 'Add Work',
      trackPrefix: 'CAL-',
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
    heroCaption:
      'Swiss-precision engineering — repositories are mechanical complications, languages drive the gear train, and commits keep time.',
    footerCaption: 'Swiss Chronograph · horology developer edition',
  }),

  ukiyoe: defineTemplate({
    id: 'ukiyoe',
    label: 'Zen Ukiyo-e',
    activeButtonClass: 'bg-rose-700 text-white shadow-xs',
    tabs: ['Scroll', 'Plates', 'Pigments', 'Seasons'],
    ui: {
      bioLabel: 'Monograph Bio',
      avatarLabel: 'Portrait Medallion',
      avatarHelp: 'Embedded as base64 inside your woodblock scroll and monograph header.',
      tracksHint: 'Top 4 repositories appear as numbered woodblock exhibition plates.',
      addTrackLabel: 'Add Plate',
      trackPrefix: 'PLATE ',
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
    heroCaption:
      'Crafted in quiet balance — each repository is an exhibition plate, each language a mineral pigment.',
    footerCaption: 'Zen Ukiyo-e · archival woodblock developer monograph',
  }),

  cad: defineTemplate({
    id: 'cad',
    label: 'Architectural CAD',
    activeButtonClass: 'bg-sky-700 text-white shadow-xs',
    tabs: ['Title Block', 'Modules', 'Materials', 'Schedule'],
    ui: {
      bioLabel: 'Design Brief',
      avatarLabel: 'Architect Elevation Portrait',
      avatarHelp: 'Embedded as base64 inside your drafting sheet and specification block.',
      tracksHint: 'Top 4 repositories render as dimensioned CAD structural module callouts.',
      addTrackLabel: 'Add Module',
      trackPrefix: 'DWG-',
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
    heroCaption:
      'Drawn to scale — repositories are structural modules, languages form the bill of materials, and commits mark revisions.',
    footerCaption: 'Architectural CAD · technical blueprint developer profile',
  }),

  botanical: defineTemplate({
    id: 'botanical',
    label: 'Botanical Journal',
    activeButtonClass: 'bg-emerald-700 text-white shadow-xs',
    tabs: ['Naturalist', 'Specimens', 'Flora', 'Bloom'],
    ui: {
      bioLabel: 'Field Notes',
      avatarLabel: 'Naturalist Portrait',
      avatarHelp: 'Embedded as base64 inside your herbarium cover and field notes card.',
      tracksHint: 'Top 4 repositories appear as catalogued botanical specimen plates.',
      addTrackLabel: 'Add Specimen',
      trackPrefix: 'FIG. ',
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
    heroCaption:
      'Catalogued in the field — repositories are pressed specimens, languages classify the flora, and commits track the season.',
    footerCaption: 'Botanical Journal · archival herbarium developer profile',
  }),

  aviation: defineTemplate({
    id: 'aviation',
    label: 'Boarding Pass',
    activeButtonClass: 'bg-teal-700 text-white shadow-xs',
    tabs: ['Passenger', 'Passes', 'Routes', 'Logbook'],
    ui: {
      bioLabel: 'Flight Manifest Note',
      avatarLabel: 'Crew ID Photo',
      avatarHelp: 'Embedded as base64 inside your departure board and crew manifest.',
      tracksHint: 'Top 4 repositories render as perforated boarding-pass flight stubs.',
      addTrackLabel: 'Add Flight',
      trackPrefix: 'FLT ',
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
    heroCaption:
      'Now boarding at Gate A1 — repositories are flight stubs, languages chart the routes, and commits fill the logbook.',
    footerCaption: 'Boarding Pass · aviation departure developer profile',
  }),

  sketchbook: defineTemplate({
    id: 'sketchbook',
    label: 'Sketchbook Ink',
    activeButtonClass: 'bg-orange-600 text-white shadow-xs',
    tabs: ['Notebook', 'Builds', 'Stack', 'Ink Log'],
    ui: {
      bioLabel: 'Margin Note / Bio',
      avatarLabel: 'Notebook Portrait',
      avatarHelp: 'Embedded as base64 inside your dot-grid sketchbook hero card.',
      tracksHint: 'Top 4 repositories pin as taped index cards.',
      addTrackLabel: 'Add Sketch',
      trackPrefix: 'PG ',
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Best Streak',
      totalLabel: 'Yearly Ink',
      curveLabel: '52-Week Ink Log',
      motionLabel: 'Animate watercolor sun float',
    },
    svgMeta: {
      'sketch-hero.svg': {
        title: 'Sketchbook Ink Hero',
        subtitle: 'Dot-grid sketchbook banner with ink-drawn horizon, seated coder illustration, and handwritten motto',
      },
      'sketch-profile.svg': {
        title: 'Taped Field Notes',
        subtitle: 'Masking-taped profile note displaying your full bio alongside four hand-framed stat tiles',
      },
      'sketch-projects.svg': {
        title: 'Sketchbook Builds (01–04)',
        subtitle: '2x2 taped repository cards with language color swatches and star counters',
      },
      'sketch-stack.svg': {
        title: 'Highlighter Tech Stack',
        subtitle: 'Marker-style language bars with compact badges and percentage readouts',
      },
      'sketch-activity.svg': {
        title: 'Ink Log — 26 Weeks',
        subtitle: '26x7 hand-inked contribution grid with streak and yearly ink cards',
      },
    },
    heroCaption: 'Sketched on dot-grid paper — builds taped down, stack highlighted, commits inked weekly.',
    footerCaption: 'Sketchbook Ink · hand-drawn developer notebook',
  }),

  horizon: defineTemplate({
    id: 'horizon',
    label: 'Cinematic Horizon',
    activeButtonClass: 'bg-blue-600 text-white shadow-xs',
    tabs: ['Horizon', 'Projects', 'Stack', 'Activity'],
    ui: {
      bioLabel: 'Horizon Bio',
      avatarLabel: 'Avatar Badge',
      avatarHelp: 'Embedded as base64 inside your twilight mountain horizon hero card.',
      showYearsActive: false,
      tracksHint: 'Top 4 repositories appear in the Featured Projects grid.',
      addTrackLabel: 'Add Build',
      trackPrefix: 'BUILD ',
      addGenreLabel: 'Add Tool',
      streakLabel: 'Current Streak',
      longestLabel: 'Best Streak',
      totalLabel: 'Contributions',
      curveLabel: '52-Week Contribution Horizon',
      motionLabel: 'Animate twinkling stars, laptop glow & peak cells',
    },
    svgMeta: {
      'horizon-hero.svg': {
        title: 'Cinematic Horizon Banner',
        subtitle: 'Mountain lake dusk landscape with crescent moon, coder silhouette, full bio, and quick chips',
      },
      'horizon-story.svg': {
        title: 'Horizon Metrics Row',
        subtitle: 'Four crisp KPI tiles summarizing followers, repositories, stars, and contributions',
      },
      'horizon-projects.svg': {
        title: 'Featured Projects (01–04)',
        subtitle: '2x2 scenic project cards with language badges, descriptions, and star counts',
      },
      'horizon-stack.svg': {
        title: 'Tech Stack Badges & Bars',
        subtitle: 'Top tool pills paired with horizontal language breakdown bars',
      },
      'horizon-activity.svg': {
        title: 'Contribution Horizon — 26 Weeks',
        subtitle: '26x7 activity matrix paired with streak and contribution cards',
      },
    },
    heroCaption: 'Code, explore, build, repeat — layered dusk horizons frame your profile and stats.',
    footerCaption: 'Cinematic Horizon · scenic developer edition',
  }),
} satisfies Record<string, TemplateDefinition>;
