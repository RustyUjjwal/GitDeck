import { MixtapeConfig } from '../../../types/studio';

export interface SketchPalette {
  isLight: boolean;
  paper: string;
  surface: string;
  dotColor: string;
  ink: string;
  inkMuted: string;
  markerOrange: string;
  markerBlue: string;
  markerRed: string;
  markerGold: string;
  tapeBg: string;
  barTrack: string;
  heatPalette: [string, string, string, string, string];
}

export function getSketchPalette(config: MixtapeConfig): SketchPalette {
  if (config.sketchStyleId === 'chalkboard-dark') {
    return {
      isLight: false,
      paper: '#14171d',
      surface: '#1c2028',
      dotColor: '#2c3340',
      ink: '#f4f0e6',
      inkMuted: '#a6a095',
      markerOrange: '#fb923c',
      markerBlue: '#38bdf8',
      markerRed: '#fb7185',
      markerGold: '#facc15',
      tapeBg: '#3a3428',
      barTrack: '#252b36',
      heatPalette: ['#232832', '#1d4ed8', '#0284c7', '#fb923c', '#facc15'],
    };
  }

  return {
    isLight: true,
    paper: '#fbf8f1',
    surface: '#fffdf7',
    dotColor: '#d9d2c3',
    ink: '#18181b',
    inkMuted: '#635c51',
    markerOrange: '#ea580c',
    markerBlue: '#0284c7',
    markerRed: '#e11d48',
    markerGold: '#f59e0b',
    tapeBg: '#efe6cf',
    barTrack: '#ece6d8',
    heatPalette: ['#ebe5d6', '#bae6fd', '#38bdf8', '#fb923c', '#ea580c'],
  };
}
