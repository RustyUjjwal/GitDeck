import { defineTemplate, TemplateDefinition } from './types';

export const GAMING_POP_TEMPLATES = {
  anime: defineTemplate({
    id: 'anime',
    label: 'Anime Studio',
    activeButtonClass: 'bg-rose-500 text-white shadow-xs',
    tabs: ['Character', 'Arcs', 'Abilities', 'Season'],
    ui: {
      bioLabel: 'Character Catchphrase / Bio',
      avatarLabel: 'Character Eyecatch Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your opening title card and character sheet SVGs.',
      tracksHint: 'Top 4 repositories star as featured Episode Arcs in the manga panel grid.',
      addTrackLabel: 'Add Arc',
      trackPrefix: 'EP.',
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
    heroCaption:
      'Every repository is an episode arc, every language a signature technique — drifting petals mark the season.',
    footerCaption: 'Anime Studio · crafted in shonen & twilight cel style',
  }),

  valorant: defineTemplate({
    id: 'valorant',
    label: 'Valorant',
    setupTitle: 'VALORANT PROTOCOL',
    activeButtonClass: 'bg-[#ff4655] text-white shadow-xs',
    tabs: ['Agent', 'Contracts', 'Loadout', 'Career'],
    ui: {
      bioLabel: 'Agent Briefing / Bio',
      avatarLabel: 'Agent Select Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your Agent Select hero banner and tactical dossier card.',
      tracksHint: 'Top 4 repositories deploy as Active Contracts (01–04) with tactical role crests.',
      addTrackLabel: 'Add Contract',
      trackPrefix: 'OP-',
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
    heroCaption:
      'Agent dossier synchronized — contracts are repositories, weapon loadout tracks active languages, and career logs record the act.',
    footerCaption: 'Valorant Protocol · tactical agent developer dossier',
  }),

  gtavi: defineTemplate({
    id: 'gtavi',
    label: 'GTA',
    setupTitle: 'GTA — VICE CITY',
    activeButtonClass: 'bg-[#c9648e] text-white shadow-xs',
    tabs: ['Leonida ID', 'Heists', 'Skills', 'Wanted'],
    ui: {
      bioLabel: 'Vice City Tagline / Bio',
      avatarLabel: 'Leonida Character Portrait',
      avatarHelp:
        'Embedded directly as base64 inside your Vice City postcard hero and Leonida ID dossier card.',
      tracksHint: 'Top 4 repositories roll out as Active Heists (01–04) across Leonida districts.',
      addTrackLabel: 'Add Heist',
      trackPrefix: 'JOB ',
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
    heroCaption:
      'Welcome to Leonida — repositories are heists, languages are character skills, and commits raise the Vice City heat.',
    footerCaption: 'GTA · Vice City & Leonida developer edition',
  }),

  f1: defineTemplate({
    id: 'f1',
    label: 'F1 Pit Wall',
    activeButtonClass: 'bg-red-600 text-white shadow-xs',
    tabs: ['Driver', 'Circuits', 'Compounds', 'Season'],
    ui: {
      bioLabel: 'Driver Radio / Bio',
      avatarLabel: 'Driver Superlicense Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Pit Wall hero and Superlicense card.',
      tracksHint: 'Top 4 repositories run as Grand Prix Featured Builds (P1–P4).',
      addTrackLabel: 'Add Circuit',
      trackPrefix: 'P',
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
    heroCaption:
      'Live from the pit wall — repositories are podium builds, languages are tire compounds, and commits log every lap.',
    footerCaption: 'F1 Pit Wall · motorsport telemetry developer profile',
  }),

  grimoire: defineTemplate({
    id: 'grimoire',
    label: 'RPG Grimoire',
    activeButtonClass: 'bg-amber-700 text-amber-50 shadow-xs',
    tabs: ['Hero', 'Quests', 'Attributes', 'Chronicle'],
    ui: {
      bioLabel: 'Adventurer Lore / Bio',
      avatarLabel: 'Hero Crest Portrait',
      avatarHelp: 'Embedded directly as base64 inside your Grimoire banner and character sheet.',
      tracksHint: 'Top 4 repositories inscribe as Active Quests (I–IV) with rune emblems.',
      addTrackLabel: 'Add Quest',
      trackPrefix: 'QUEST ',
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
    heroCaption:
      'Inscribed in the codex — repositories are completed quests, languages forge your attributes, and commits kindle the flame.',
    footerCaption: 'RPG Grimoire · dark fantasy developer codex',
  }),
} satisfies Record<string, TemplateDefinition>;
