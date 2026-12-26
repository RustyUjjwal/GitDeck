import { MixtapeConfig } from '../../../types/studio';

export interface DossierPalette {
  isLight: boolean;
  bg: string;
  bgDeep: string;
  surface: string;
  surfaceAlt: string;
  gridDot: string;
  gridLine: string;
  border: string;
  borderStrong: string;
  ink: string;
  inkBody: string;
  inkMuted: string;
  inkSubtle: string;
  cyan: string;
  cyanDim: string;
  blue: string;
  crimson: string;
  amber: string;
  indigo: string;
  pillBg: string;
  pillBorder: string;
}

export function getDossierPalette(config: MixtapeConfig): DossierPalette {
  const isLight = config.dossierStyleId === 'daylight-blueprint';

  if (isLight) {
    return {
      isLight: true,
      bg: '#f4f7fc',
      bgDeep: '#e8eef8',
      surface: '#ffffff',
      surfaceAlt: '#eef3fb',
      gridDot: '#cbd5e1',
      gridLine: '#dce5f2',
      border: '#cbd5e1',
      borderStrong: '#94a3b8',
      ink: '#0b1324',
      inkBody: '#334155',
      inkMuted: '#475569',
      inkSubtle: '#64748b',
      cyan: '#0284c7',
      cyanDim: '#bae6fd',
      blue: '#2563eb',
      crimson: '#dc2626',
      amber: '#d97706',
      indigo: '#4f46e5',
      pillBg: '#e0f2fe',
      pillBorder: '#7dd3fc',
    };
  }

  return {
    isLight: false,
    bg: '#070d18',
    bgDeep: '#040811',
    surface: '#0b1526',
    surfaceAlt: '#101e36',
    gridDot: '#1b3152',
    gridLine: '#12223b',
    border: '#1a2f4f',
    borderStrong: '#294875',
    ink: '#f8fafc',
    inkBody: '#cbd5e1',
    inkMuted: '#94a3b8',
    inkSubtle: '#64748b',
    cyan: '#22d3ee',
    cyanDim: '#0e7490',
    blue: '#3b82f6',
    crimson: '#ef4444',
    amber: '#f97316',
    indigo: '#6366f1',
    pillBg: '#09192e',
    pillBorder: '#164e63',
  };
}
