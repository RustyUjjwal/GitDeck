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
  SIGNAL_STYLE_PRESETS,
  SKETCH_STYLE_PRESETS,
  SOLAR_STYLE_PRESETS,
  SQUARES_STYLE_PRESETS,
  TERMINAL_STYLE_PRESETS,
  THEME_PRESETS,
  UKIYOE_STYLE_PRESETS,
  VALORANT_STYLE_PRESETS,
  VINYL_STYLE_PRESETS,
} from './presets';
import { ReadmeTemplateId } from '../types/studio';

export type ThemeCategoryId = 'retro' | 'editorial' | 'engineering' | 'space-gaming';

export interface ThemeCategoryDef {
  id: ThemeCategoryId;
  label: string;
  ids: ReadmeTemplateId[];
}

export const THEME_CATEGORIES: ReadonlyArray<ThemeCategoryDef> = [
  {
    id: 'retro',
    label: 'Retro & Media',
    ids: ['mixtape', 'vinyl', 'cinema', 'pixel', 'classicos'],
  },
  {
    id: 'editorial',
    label: 'Craft & Editorial',
    ids: ['broadsheet', 'ukiyoe', 'botanical', 'chrono', 'grimoire', 'sketchbook', 'horizon'],
  },
  {
    id: 'engineering',
    label: 'Engineering & Transit',
    ids: ['cad', 'aviation', 'metro', 'f1', 'circuit', 'signal', 'bento', 'dossier', 'matrix', 'squares', 'terminal', 'aurora', 'commitcity'],
  },
  {
    id: 'space-gaming',
    label: 'Space & Gaming',
    ids: ['apollo', 'solar', 'galaxy', 'anime', 'valorant', 'gtavi', 'holo'],
  },
];

export const ALL_CATALOG_THEME_IDS: ReadonlyArray<ReadmeTemplateId> =
  THEME_CATEGORIES.flatMap((category) => category.ids);

export const THEME_SWATCHES: Record<ReadmeTemplateId, string> = {
  mixtape: '#38bdf8',
  holo: '#d946ef',
  metro: '#3b82f6',
  solar: '#f59e0b',
  galaxy: '#6366f1',
  pixel: '#34d399',
  signal: '#60a5fa',
  circuit: '#2dd4bf',
  anime: '#f43f5e',
  valorant: '#ef4444',
  gtavi: '#c9648e',
  f1: '#dc2626',
  classicos: '#a1a1aa',
  vinyl: '#d97706',
  grimoire: '#b45309',
  broadsheet: '#d6d3d1',
  apollo: '#0ea5e9',
  chrono: '#c8685a',
  ukiyoe: '#b84735',
  cad: '#7ec4e8',
  botanical: '#6c9a76',
  cinema: '#d89b52',
  aviation: '#e09a4b',
  bento: '#58a6ff',
  dossier: '#22d3ee',
  horizon: '#60a5fa',
  matrix: '#a855f7',
  sketchbook: '#ea580c',
  squares: '#e1141a',
  terminal: '#34d399',
  aurora: '#22d3ee',
  commitcity: '#a78bfa',
};

const THEME_STYLE_PRESET_MAP: Record<ReadmeTemplateId, Record<string, unknown>> = {
  mixtape: THEME_PRESETS,
  valorant: VALORANT_STYLE_PRESETS,
  holo: HOLO_STYLE_PRESETS,
  metro: METRO_STYLE_PRESETS,
  solar: SOLAR_STYLE_PRESETS,
  galaxy: GALAXY_STYLE_PRESETS,
  pixel: PIXEL_STYLE_PRESETS,
  signal: SIGNAL_STYLE_PRESETS,
  circuit: CIRCUIT_STYLE_PRESETS,
  anime: ANIME_STYLE_PRESETS,
  gtavi: GTAVI_STYLE_PRESETS,
  f1: F1_STYLE_PRESETS,
  classicos: CLASSICOS_STYLE_PRESETS,
  vinyl: VINYL_STYLE_PRESETS,
  grimoire: GRIMOIRE_STYLE_PRESETS,
  broadsheet: BROADSHEET_STYLE_PRESETS,
  apollo: APOLLO_STYLE_PRESETS,
  chrono: CHRONO_STYLE_PRESETS,
  ukiyoe: UKIYOE_STYLE_PRESETS,
  cad: CAD_STYLE_PRESETS,
  botanical: BOTANICAL_STYLE_PRESETS,
  cinema: CINEMA_STYLE_PRESETS,
  aviation: AVIATION_STYLE_PRESETS,
  bento: BENTO_STYLE_PRESETS,
  dossier: DOSSIER_STYLE_PRESETS,
  horizon: HORIZON_STYLE_PRESETS,
  matrix: MATRIX_STYLE_PRESETS,
  sketchbook: SKETCH_STYLE_PRESETS,
  squares: SQUARES_STYLE_PRESETS,
  terminal: TERMINAL_STYLE_PRESETS,
  aurora: AURORA_STYLE_PRESETS,
  commitcity: COMMITCITY_STYLE_PRESETS,
};

export function getThemeStyleCount(id: ReadmeTemplateId): number {
  return Object.keys(THEME_STYLE_PRESET_MAP[id]).length;
}
