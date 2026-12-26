import { MixtapeConfig } from '../../../types/studio';

export interface BentoPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  divider: string;
  bannerTop: string;
  bannerBot: string;
  bannerAccent: string;
  accent: string;
  accentGreen: string;
  accentPurple: string;
  accentOrange: string;
  inkPrimary: string;
  inkBody: string;
  inkMuted: string;
  pillBg: string;
  pillBorder: string;
  barTrack: string;
  heatPalette: [string, string, string, string, string];
}

export function getBentoPalette(config: MixtapeConfig): BentoPalette {
  if (config.bentoStyleId === 'clean-light') {
    return {
      isLight: true,
      bg: '#f6f8fa',
      surface: '#ffffff',
      surfaceAlt: '#f3f6fb',
      border: '#d0d7de',
      divider: '#e5e9f0',
      bannerTop: '#161b33',
      bannerBot: '#5b3c72',
      bannerAccent: '#f59e0b',
      accent: '#0969da',
      accentGreen: '#1a7f37',
      accentPurple: '#8250df',
      accentOrange: '#bc4c00',
      inkPrimary: '#1f2328',
      inkBody: '#424a53',
      inkMuted: '#656d76',
      pillBg: '#ddf4ff',
      pillBorder: '#b6e3ff',
      barTrack: '#eaeef2',
      heatPalette: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    };
  }

  return {
    isLight: false,
    bg: '#0d1117',
    surface: '#161b22',
    surfaceAlt: '#1c232d',
    border: '#30363d',
    divider: '#252c35',
    bannerTop: '#0b1026',
    bannerBot: '#42275a',
    bannerAccent: '#f59e0b',
    accent: '#58a6ff',
    accentGreen: '#3fb950',
    accentPurple: '#a371f7',
    accentOrange: '#d29922',
    inkPrimary: '#f0f6fc',
    inkBody: '#c9d1d9',
    inkMuted: '#8b949e',
    pillBg: '#122238',
    pillBorder: '#26466d',
    barTrack: '#242b35',
    heatPalette: ['#1b222c', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };
}
