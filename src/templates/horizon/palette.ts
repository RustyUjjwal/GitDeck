import { MixtapeConfig } from '../../../types/studio';

export interface HorizonPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  divider: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  glowSun: string;
  mountainFar: string;
  mountainMid: string;
  mountainNear: string;
  lakeTop: string;
  lakeBot: string;
  silhouette: string;
  accent: string;
  accentSecondary: string;
  inkPrimary: string;
  inkBody: string;
  inkMuted: string;
  barTrack: string;
  heatPalette: [string, string, string, string, string];
}

export function getHorizonPalette(config: MixtapeConfig): HorizonPalette {
  if (config.horizonStyleId === 'alpine-sunrise') {
    return {
      isLight: true,
      bg: '#f5f6fa',
      surface: '#ffffff',
      surfaceAlt: '#eef2f9',
      border: '#cfd8ea',
      divider: '#e0e7f3',
      skyTop: '#29396b',
      skyMid: '#7c5385',
      skyHorizon: '#f49b6c',
      glowSun: '#fde68a',
      mountainFar: '#4c3f78',
      mountainMid: '#2e2b59',
      mountainNear: '#191d38',
      lakeTop: '#5b4c7a',
      lakeBot: '#1d223f',
      silhouette: '#0f1326',
      accent: '#2563eb',
      accentSecondary: '#d97706',
      inkPrimary: '#0f172a',
      inkBody: '#334155',
      inkMuted: '#64748b',
      barTrack: '#e2e8f0',
      heatPalette: ['#e2e8f0', '#bfdbfe', '#60a5fa', '#2563eb', '#1e3a8a'],
    };
  }

  return {
    isLight: false,
    bg: '#0a0f1f',
    surface: '#10172b',
    surfaceAlt: '#161f38',
    border: '#28365c',
    divider: '#202c4d',
    skyTop: '#070a1c',
    skyMid: '#2a1f4d',
    skyHorizon: '#e07a5f',
    glowSun: '#fbbf24',
    mountainFar: '#312357',
    mountainMid: '#1f1942',
    mountainNear: '#111129',
    lakeTop: '#261b47',
    lakeBot: '#090d1c',
    silhouette: '#070a14',
    accent: '#60a5fa',
    accentSecondary: '#f472b6',
    inkPrimary: '#f8fafc',
    inkBody: '#cbd5e1',
    inkMuted: '#94a3b8',
    barTrack: '#1c2642',
    heatPalette: ['#151e34', '#263b6e', '#3b64b8', '#60a5fa', '#93c5fd'],
  };
}
