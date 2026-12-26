import { MixtapeConfig } from '../../../types/studio';

export interface TerminalPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  titleBar: string;
  border: string;
  divider: string;
  prompt: string;
  promptAccent: string;
  inkPrimary: string;
  inkBody: string;
  inkMuted: string;
  duotoneDark: string;
  duotoneMid: string;
  duotoneBright: string;
  kpiColors: [string, string, string, string];
  barTrack: string;
  heatPalette: [string, string, string, string, string];
}

export function getTerminalPalette(config: MixtapeConfig): TerminalPalette {
  if (config.terminalStyleId === 'paper-tty') {
    return {
      isLight: true,
      bg: '#f6f3eb',
      surface: '#fffdf8',
      surfaceAlt: '#ede7da',
      titleBar: '#e6dfd0',
      border: '#cfc5b4',
      divider: '#ddd4c4',
      prompt: '#15803d',
      promptAccent: '#1d4ed8',
      inkPrimary: '#161b22',
      inkBody: '#3f4752',
      inkMuted: '#6e7681',
      duotoneDark: '#1e1b4b',
      duotoneMid: '#6366f1',
      duotoneBright: '#f43f5e',
      kpiColors: ['#15803d', '#1d4ed8', '#d97706', '#7c3aed'],
      barTrack: '#e2dcd0',
      heatPalette: ['#e6e0d4', '#bbf7d0', '#4ade80', '#16a34a', '#14532d'],
    };
  }

  return {
    isLight: false,
    bg: '#0b1017',
    surface: '#111822',
    surfaceAlt: '#161f2c',
    titleBar: '#0e141d',
    border: '#253142',
    divider: '#1e2938',
    prompt: '#34d399',
    promptAccent: '#38bdf8',
    inkPrimary: '#f0f6fc',
    inkBody: '#c9d1d9',
    inkMuted: '#7d8590',
    duotoneDark: '#0b0e1f',
    duotoneMid: '#7c3aed',
    duotoneBright: '#f472b6',
    kpiColors: ['#34d399', '#38bdf8', '#f59e0b', '#c084fc'],
    barTrack: '#1b2432',
    heatPalette: ['#151d28', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };
}
