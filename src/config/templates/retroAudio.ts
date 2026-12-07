import { defineTemplate, TemplateDefinition } from './types';

export const RETRO_AUDIO_TEMPLATES = {
  mixtape: defineTemplate({
    id: 'mixtape',
    label: 'Mixtape',
    activeButtonClass: 'bg-sky-500 text-slate-950 shadow-xs',
    tabs: ['Profile', 'Tracks', 'Genres', 'Activity'],
    ui: {
      bioLabel: 'Bio / Liner Notes',
      avatarLabel: 'Cassette & Liner Notes Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your cassette and liner notes SVGs so GitHub always displays it cleanly.',
      showTapeEdition: true,
      showNowSpinning: true,
      tracksHint: 'Top 8 appear on the Cassette Deck; top 6 appear in Side B.',
      addTrackLabel: 'Add Track',
      trackPrefix: '',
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
    footerCaption: 'Mixtape · tracks are my repos, plays are stars',
  }),

  pixel: defineTemplate({
    id: 'pixel',
    label: 'Pixel Studio',
    activeButtonClass: 'bg-emerald-500 text-slate-950 shadow-xs',
    tabs: ['Room', 'Projects', 'Shelf', 'Activity'],
    ui: {
      bioLabel: 'About Bio',
      avatarLabel: 'Pixel Studio Avatar',
      avatarHelp:
        'Embedded directly as base64 inside your crisp white-framed Pixel Studio About card.',
      showYearsActive: false,
      tracksHint: 'Top 4 projects appear with unique 8x8 pixel-art sprites in > PROJECTS.',
      addTrackLabel: 'Add Project',
      trackPrefix: 'PRJ ',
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
    footerCaption: 'Pixel Studio',
  }),

  classicos: defineTemplate({
    id: 'classicos',
    label: 'Classic OS',
    setupTitle: 'CLASSIC OS 1984',
    activeButtonClass: 'bg-zinc-200 text-zinc-950 shadow-xs',
    tabs: ['About Mac', 'Folders', 'Memory', 'Disk Log'],
    ui: {
      bioLabel: 'System ReadMe Note',
      avatarLabel: 'Desktop Profile Icon',
      avatarHelp: 'Embedded directly as base64 inside your Classic OS desktop and About window.',
      tracksHint: 'Top 4 repositories mount as crisp desktop folder cards in Projects HD.',
      addTrackLabel: 'Add Folder',
      trackPrefix: 'DIR ',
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
    heroCaption:
      'Booted into Classic OS — repositories live in Projects HD, languages share system memory, and commits write to disk.',
    footerCaption: 'Classic OS · retro desktop developer profile',
  }),

  vinyl: defineTemplate({
    id: 'vinyl',
    label: 'Vinyl Deck',
    setupTitle: 'VINYL TURNTABLE',
    activeButtonClass: 'bg-amber-600 text-white shadow-xs',
    tabs: ['Sleeve', 'Pressings', 'Grooves', 'Spins'],
    ui: {
      bioLabel: 'Sleeve Liner Notes',
      avatarLabel: 'Center LP Label Artwork',
      avatarHelp: 'Embedded directly as base64 on the spinning LP center label and sleeve card.',
      tracksHint: 'Top 4 repositories display as collectible LP record sleeves.',
      addTrackLabel: 'Add Pressing',
      trackPrefix: 'LP-',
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
    heroCaption:
      'Spinning at 33⅓ RPM — repositories are limited pressings, languages shape the tone, and commits keep the needle moving.',
    footerCaption: 'Vinyl Deck · analog hi-fi developer profile',
  }),

  cinema: defineTemplate({
    id: 'cinema',
    label: '35mm Film Reel',
    activeButtonClass: 'bg-amber-700 text-white shadow-xs',
    tabs: ['Director', 'Reels', 'Grading', 'Timeline'],
    ui: {
      bioLabel: 'Director Statement',
      avatarLabel: 'Director Still',
      avatarHelp: 'Embedded as base64 inside your 35mm film strip hero and production slate.',
      tracksHint: 'Top 4 repositories appear as featured 35mm screening reels.',
      addTrackLabel: 'Add Reel',
      trackPrefix: 'REEL ',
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
    heroCaption:
      'Shot on 35mm — repositories are feature reels, languages shape the color grade, and commits cut the timeline.',
    footerCaption: '35mm Film Reel · cinema studio developer profile',
  }),
} satisfies Record<string, TemplateDefinition>;
