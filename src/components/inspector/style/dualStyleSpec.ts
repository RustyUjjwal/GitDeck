import {
  ANIME_STYLE_PRESETS,
  APOLLO_STYLE_PRESETS,
  AURORA_STYLE_PRESETS,
  AVIATION_STYLE_PRESETS,
  BENTO_STYLE_PRESETS,
  BOTANICAL_STYLE_PRESETS,
  BROADSHEET_STYLE_PRESETS,
  CAD_STYLE_PRESETS,
  CHRONO_STYLE_PRESETS,
  CINEMA_STYLE_PRESETS,
  CIRCUIT_STYLE_PRESETS,
  CLASSICOS_STYLE_PRESETS,
  COMMITCITY_STYLE_PRESETS,
  DOSSIER_STYLE_PRESETS,
  F1_STYLE_PRESETS,
  GALAXY_STYLE_PRESETS,
  GRIMOIRE_STYLE_PRESETS,
  GTAVI_STYLE_PRESETS,
  HOLO_STYLE_PRESETS,
  HORIZON_STYLE_PRESETS,
  MATRIX_STYLE_PRESETS,
  METRO_STYLE_PRESETS,
  PIXEL_STYLE_PRESETS,
  resolveValorantRank,
  SIGNAL_STYLE_PRESETS,
  SKETCH_STYLE_PRESETS,
  SOLAR_STYLE_PRESETS,
  SQUARES_STYLE_PRESETS,
  TERMINAL_STYLE_PRESETS,
  UKIYOE_STYLE_PRESETS,
  VALORANT_STYLE_PRESETS,
  VINYL_STYLE_PRESETS,
} from '../../../config/presets';
import { DualStylePreset, MixtapeConfig, ReadmeTemplateId } from '../../../types/studio';

export interface DualStylePanelSpec {
  heading: string;
  motionHeading: string;
  accentCheckboxClass: string;
  presets: Record<string, DualStylePreset<string>>;
  activeId: string;
  selectedClasses: string[];
  onSelect: (id: string) => void;
}

export function getDualStyleSpec(
  templateId: ReadmeTemplateId,
  config: MixtapeConfig,
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void
): DualStylePanelSpec | null {
  switch (templateId) {
    case 'chrono':
      return {
        heading: 'Watch Dial Finish',
        motionHeading: 'Chronograph Motion',
        accentCheckboxClass: 'accent-[#c8685a]',
        presets: CHRONO_STYLE_PRESETS,
        activeId: config.chronoStyleId || 'slate-steel',
        selectedClasses: [
          'border-[#c8685a] bg-[#c8685a]/10',
          'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            chronoStyleId: id as MixtapeConfig['chronoStyleId'],
          })),
      };
    case 'ukiyoe':
      return {
        heading: 'Woodblock Ink Palette',
        motionHeading: 'Wave & Drift Motion',
        accentCheckboxClass: 'accent-[#b84735]',
        presets: UKIYOE_STYLE_PRESETS,
        activeId: config.ukiyoeStyleId || 'washi-vermilion',
        selectedClasses: [
          'border-[#b84735] bg-[#b84735]/10',
          'border-sky-400 bg-sky-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            ukiyoeStyleId: id as MixtapeConfig['ukiyoeStyleId'],
          })),
      };
    case 'cad':
      return {
        heading: 'Drafting Sheet Stock',
        motionHeading: 'Drafting Motion',
        accentCheckboxClass: 'accent-sky-400',
        presets: CAD_STYLE_PRESETS,
        activeId: config.cadStyleId || 'prussian-blue',
        selectedClasses: [
          'border-sky-400 bg-sky-400/10',
          'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, cadStyleId: id as MixtapeConfig['cadStyleId'] })),
      };
    case 'botanical':
      return {
        heading: 'Herbarium Plate Edition',
        motionHeading: 'Botanical Motion',
        accentCheckboxClass: 'accent-emerald-500',
        presets: BOTANICAL_STYLE_PRESETS,
        activeId: config.botanicalStyleId || 'archival-linen',
        selectedClasses: [
          'border-emerald-500 bg-emerald-500/10',
          'border-amber-500 bg-amber-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            botanicalStyleId: id as MixtapeConfig['botanicalStyleId'],
          })),
      };
    case 'cinema':
      return {
        heading: '35mm Film Stock',
        motionHeading: 'Reel & Gate Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: CINEMA_STYLE_PRESETS,
        activeId: config.cinemaStyleId || 'noir-silver',
        selectedClasses: [
          'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10',
          'border-amber-500 bg-amber-500/10',
          'border-orange-500 bg-orange-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            cinemaStyleId: id as MixtapeConfig['cinemaStyleId'],
          })),
      };
    case 'aviation':
      return {
        heading: 'Departure Lounge Theme',
        motionHeading: 'Flight Board Motion',
        accentCheckboxClass: 'accent-amber-400',
        presets: AVIATION_STYLE_PRESETS,
        activeId: config.aviationStyleId || 'terminal-dark',
        selectedClasses: [
          'border-amber-400 bg-amber-400/10',
          'border-sky-400 bg-sky-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            aviationStyleId: id as MixtapeConfig['aviationStyleId'],
          })),
      };
    case 'bento':
      return {
        heading: 'Bento Surface Theme',
        motionHeading: 'Heatmap Motion',
        accentCheckboxClass: 'accent-sky-500',
        presets: BENTO_STYLE_PRESETS,
        activeId: config.bentoStyleId || 'midnight-dark',
        selectedClasses: ['border-sky-500 bg-sky-500/10', 'border-emerald-500 bg-emerald-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            bentoStyleId: id as MixtapeConfig['bentoStyleId'],
          })),
      };
    case 'dossier':
      return {
        heading: 'Dossier Grid Edition',
        motionHeading: 'Radar & Telemetry Motion',
        accentCheckboxClass: 'accent-cyan-400',
        presets: DOSSIER_STYLE_PRESETS,
        activeId: config.dossierStyleId || 'midnight-radar',
        selectedClasses: ['border-cyan-400 bg-cyan-400/10', 'border-blue-500 bg-blue-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            dossierStyleId: id as MixtapeConfig['dossierStyleId'],
          })),
      };
    case 'horizon':
      return {
        heading: 'Horizon Sky Atmosphere',
        motionHeading: 'Scenic Motion',
        accentCheckboxClass: 'accent-blue-500',
        presets: HORIZON_STYLE_PRESETS,
        activeId: config.horizonStyleId || 'twilight-alpine',
        selectedClasses: ['border-blue-500 bg-blue-500/10', 'border-amber-500 bg-amber-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            horizonStyleId: id as MixtapeConfig['horizonStyleId'],
          })),
      };
    case 'matrix':
      return {
        heading: 'Matrix Pop Palette',
        motionHeading: 'Halftone Motion',
        accentCheckboxClass: 'accent-purple-500',
        presets: MATRIX_STYLE_PRESETS,
        activeId: config.matrixStyleId || 'obsidian-matrix',
        selectedClasses: ['border-purple-500 bg-purple-500/10', 'border-sky-500 bg-sky-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            matrixStyleId: id as MixtapeConfig['matrixStyleId'],
          })),
      };
    case 'sketchbook':
      return {
        heading: 'Notebook Paper Stock',
        motionHeading: 'Illustration Motion',
        accentCheckboxClass: 'accent-orange-500',
        presets: SKETCH_STYLE_PRESETS,
        activeId: config.sketchStyleId || 'dot-grid-paper',
        selectedClasses: ['border-orange-500 bg-orange-500/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            sketchStyleId: id as MixtapeConfig['sketchStyleId'],
          })),
      };
    case 'squares':
      return {
        heading: 'Contribution Grid Edition',
        motionHeading: 'Square Grid Motion',
        accentCheckboxClass: 'accent-red-500',
        presets: SQUARES_STYLE_PRESETS,
        activeId: config.squaresStyleId || 'crimson-dark',
        selectedClasses: ['border-red-500 bg-red-500/10', 'border-rose-400 bg-rose-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            squaresStyleId: id as MixtapeConfig['squaresStyleId'],
          })),
      };
    case 'terminal':
      return {
        heading: 'Terminal Console Theme',
        motionHeading: 'Shell Motion',
        accentCheckboxClass: 'accent-emerald-400',
        presets: TERMINAL_STYLE_PRESETS,
        activeId: config.terminalStyleId || 'crt-dark',
        selectedClasses: ['border-emerald-400 bg-emerald-400/10', 'border-green-600 bg-green-600/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            terminalStyleId: id as MixtapeConfig['terminalStyleId'],
          })),
      };
    case 'aurora':
      return {
        heading: 'Aurora Glass Finish',
        motionHeading: 'Glass & Orbit Motion',
        accentCheckboxClass: 'accent-cyan-400',
        presets: AURORA_STYLE_PRESETS,
        activeId: config.auroraStyleId || 'midnight-glass',
        selectedClasses: ['border-cyan-400 bg-cyan-400/10', 'border-fuchsia-400 bg-fuchsia-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            auroraStyleId: id as MixtapeConfig['auroraStyleId'],
          })),
      };
    case 'commitcity':
      return {
        heading: 'Skyline Lighting',
        motionHeading: 'Skyline Beacon Motion',
        accentCheckboxClass: 'accent-violet-400',
        presets: COMMITCITY_STYLE_PRESETS,
        activeId: config.commitCityStyleId || 'night-skyline',
        selectedClasses: ['border-violet-400 bg-violet-400/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            commitCityStyleId: id as MixtapeConfig['commitCityStyleId'],
          })),
      };
    case 'holo':
      return {
        heading: 'Collector Foil Finish',
        motionHeading: 'Foil & Card Motion',
        accentCheckboxClass: 'accent-fuchsia-500',
        presets: HOLO_STYLE_PRESETS,
        activeId: config.holoStyleId || 'prismatic-dark',
        selectedClasses: ['border-fuchsia-500 bg-fuchsia-500/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, holoStyleId: id as MixtapeConfig['holoStyleId'] })),
      };
    case 'metro':
      return {
        heading: 'Transit Map Edition',
        motionHeading: 'Transit Motion',
        accentCheckboxClass: 'accent-blue-500',
        presets: METRO_STYLE_PRESETS,
        activeId: config.metroStyleId || 'night-transit',
        selectedClasses: ['border-blue-500 bg-blue-500/10', 'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, metroStyleId: id as MixtapeConfig['metroStyleId'] })),
      };
    case 'solar':
      return {
        heading: 'Orrery Chart Style',
        motionHeading: 'Orbital Motion',
        accentCheckboxClass: 'accent-amber-400',
        presets: SOLAR_STYLE_PRESETS,
        activeId: config.solarStyleId || 'deep-space',
        selectedClasses: ['border-amber-400 bg-amber-400/10', 'border-orange-400 bg-orange-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, solarStyleId: id as MixtapeConfig['solarStyleId'] })),
      };
    case 'galaxy':
      return {
        heading: 'Nebula Palette',
        motionHeading: 'Galaxy Motion',
        accentCheckboxClass: 'accent-indigo-500',
        presets: GALAXY_STYLE_PRESETS,
        activeId: config.galaxyStyleId || 'nebula-aurora',
        selectedClasses: [
          'border-indigo-500 bg-indigo-500/10',
          'border-amber-500 bg-amber-500/10',
          'border-teal-500 bg-teal-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, galaxyStyleId: id as MixtapeConfig['galaxyStyleId'] })),
      };
    case 'pixel':
      return {
        heading: 'Pixel Studio Atmosphere',
        motionHeading: 'Room & CRT Motion',
        accentCheckboxClass: 'accent-emerald-500',
        presets: PIXEL_STYLE_PRESETS,
        activeId: config.pixelStyleId || 'midnight-room',
        selectedClasses: [
          'border-emerald-500 bg-emerald-500/10',
          'border-amber-500 bg-amber-500/10',
          'border-green-600 bg-green-600/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, pixelStyleId: id as MixtapeConfig['pixelStyleId'] })),
      };
    case 'signal':
      return {
        heading: 'Telemetry Console Theme',
        motionHeading: 'Scanner & Signal Motion',
        accentCheckboxClass: 'accent-blue-400',
        presets: SIGNAL_STYLE_PRESETS,
        activeId: config.signalStyleId || 'midnight-blueprint',
        selectedClasses: [
          'border-blue-400 bg-blue-400/10',
          'border-emerald-400 bg-emerald-400/10',
          'border-sky-500 bg-sky-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, signalStyleId: id as MixtapeConfig['signalStyleId'] })),
      };
    case 'f1':
      return {
        heading: 'Pit Wall Livery',
        motionHeading: 'Telemetry Motion',
        accentCheckboxClass: 'accent-red-600',
        presets: F1_STYLE_PRESETS,
        activeId: config.f1StyleId || 'carbon-telemetry',
        selectedClasses: [
          'border-red-500 bg-red-500/10',
          'border-amber-500 bg-amber-500/10',
          'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, f1StyleId: id as MixtapeConfig['f1StyleId'] })),
      };
    case 'classicos':
      return {
        heading: 'Desktop System Theme',
        motionHeading: 'System Motion',
        accentCheckboxClass: 'accent-emerald-400',
        presets: CLASSICOS_STYLE_PRESETS,
        activeId: config.classicOsStyleId || 'mac-classic',
        selectedClasses: ['border-zinc-500 bg-zinc-500/10 dark:border-zinc-300 dark:bg-zinc-300/10', 'border-emerald-400 bg-emerald-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            classicOsStyleId: id as MixtapeConfig['classicOsStyleId'],
          })),
      };
    case 'vinyl':
      return {
        heading: 'Turntable Finish',
        motionHeading: 'Platter Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: VINYL_STYLE_PRESETS,
        activeId: config.vinylStyleId || 'warm-walnut',
        selectedClasses: [
          'border-amber-500 bg-amber-500/10',
          'border-sky-400 bg-sky-400/10',
          'border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, vinylStyleId: id as MixtapeConfig['vinylStyleId'] })),
      };
    case 'grimoire':
      return {
        heading: 'Codex Binding',
        motionHeading: 'Arcane Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: GRIMOIRE_STYLE_PRESETS,
        activeId: config.grimoireStyleId || 'obsidian-slate',
        selectedClasses: ['border-amber-500 bg-amber-500/10', 'border-orange-400 bg-orange-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            grimoireStyleId: id as MixtapeConfig['grimoireStyleId'],
          })),
      };
    case 'broadsheet':
      return {
        heading: 'Print Edition',
        motionHeading: 'Press Indicator',
        accentCheckboxClass: 'accent-stone-300',
        presets: BROADSHEET_STYLE_PRESETS,
        activeId: config.broadsheetStyleId || 'archival-newsprint',
        selectedClasses: ['border-stone-500 bg-stone-500/10 dark:border-stone-300 dark:bg-stone-300/10', 'border-red-400 bg-red-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            broadsheetStyleId: id as MixtapeConfig['broadsheetStyleId'],
          })),
      };
    case 'apollo':
      return {
        heading: 'Mission Console Mode',
        motionHeading: 'Orbital Motion',
        accentCheckboxClass: 'accent-sky-400',
        presets: APOLLO_STYLE_PRESETS,
        activeId: config.apolloStyleId || 'flight-deck',
        selectedClasses: [
          'border-amber-400 bg-amber-400/10',
          'border-sky-400 bg-sky-400/10',
          'border-orange-500 bg-orange-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, apolloStyleId: id as MixtapeConfig['apolloStyleId'] })),
      };
    case 'gtavi':
      return {
        heading: 'Vice City Atmosphere',
        motionHeading: 'Vice City Motion',
        accentCheckboxClass: 'accent-[#c9648e]',
        presets: GTAVI_STYLE_PRESETS,
        activeId: config.gtaViStyleId || 'vice-sunset',
        selectedClasses: [
          'border-[#c9648e] bg-[#c9648e]/10',
          'border-[#5cb3c4] bg-[#5cb3c4]/10',
          'border-[#d64579] bg-[#d64579]/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, gtaViStyleId: id as MixtapeConfig['gtaViStyleId'] })),
      };
    case 'valorant': {
      const activeRank = resolveValorantRank(config);
      const dynamicPresets = {
        ...VALORANT_STYLE_PRESETS,
        'rank-edition': {
          ...VALORANT_STYLE_PRESETS['rank-edition'],
          swatches: [
            activeRank.bg,
            activeRank.surface,
            activeRank.primary,
            activeRank.secondary,
          ] as [string, string, string, string],
        },
      };
      return {
        heading: 'Valorant HUD Theme',
        motionHeading: 'HUD Telemetry Motion',
        accentCheckboxClass: 'accent-[#ff4655]',
        presets: dynamicPresets,
        activeId: config.valorantStyleId || 'protocol-crimson',
        selectedClasses: [
          'border-[#ff4655] bg-[#ff4655]/10',
          'border-teal-400 bg-teal-400/10',
          'border-amber-400 bg-amber-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            valorantStyleId: id as MixtapeConfig['valorantStyleId'],
          })),
      };
    }
    case 'anime':
      return {
        heading: 'Anime Art Direction',
        motionHeading: 'Scene Animation',
        accentCheckboxClass: 'accent-rose-500',
        presets: ANIME_STYLE_PRESETS,
        activeId: config.animeStyleId || 'sakura-night',
        selectedClasses: ['border-rose-500 bg-rose-500/10', 'border-red-500 bg-red-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, animeStyleId: id as MixtapeConfig['animeStyleId'] })),
      };
    case 'circuit':
      return {
        heading: 'Cyber Circuit Card Style',
        motionHeading: 'Circuit Motion',
        accentCheckboxClass: 'accent-[#42e8e0]',
        presets: CIRCUIT_STYLE_PRESETS,
        activeId: config.circuitStyleId || 'cyberpunk',
        selectedClasses: [
          'border-fuchsia-500 bg-fuchsia-500/10',
          'border-[#42e8e0] bg-[#42e8e0]/10',
          'border-teal-600 bg-teal-600/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            circuitStyleId: id as MixtapeConfig['circuitStyleId'],
          })),
      };
    default:
      return null;
  }
}
