import { MixtapeConfig } from '../../../types/studio';

export interface MatrixPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  divider: string;
  codeGlyph: string;
  accent: string;
  accentViolet: string;
  accentOrange: string;
  accentGreen: string;
  inkPrimary: string;
  inkBody: string;
  inkMuted: string;
  barTrack: string;
  heatPalette: [string, string, string, string, string];
}

export function getMatrixPalette(config: MixtapeConfig): MatrixPalette {
  if (config.matrixStyleId === 'prism-blueprint') {
    return {
      isLight: true,
      bg: '#f2f5fb',
      surface: '#ffffff',
      surfaceAlt: '#e9effa',
      border: '#c7d4eb',
      divider: '#d8e1f0',
      codeGlyph: '#94a8cf',
      accent: '#2563eb',
      accentViolet: '#7c3aed',
      accentOrange: '#ea580c',
      accentGreen: '#059669',
      inkPrimary: '#0f172a',
      inkBody: '#334155',
      inkMuted: '#64748b',
      barTrack: '#dce4f2',
      heatPalette: ['#dfe7f5', '#bfdbfe', '#60a5fa', '#2563eb', '#7c3aed'],
    };
  }

  return {
    isLight: false,
    bg: '#080c17',
    surface: '#0e1424',
    surfaceAlt: '#131b30',
    border: '#253356',
    divider: '#1d2947',
    codeGlyph: '#243a66',
    accent: '#38bdf8',
    accentViolet: '#a855f7',
    accentOrange: '#fb923c',
    accentGreen: '#34d399',
    inkPrimary: '#f8fafc',
    inkBody: '#cbd5e1',
    inkMuted: '#7f91b5',
    barTrack: '#19233d',
    heatPalette: ['#131b30', '#1e3a6e', '#2563eb', '#38bdf8', '#a855f7'],
  };
}
