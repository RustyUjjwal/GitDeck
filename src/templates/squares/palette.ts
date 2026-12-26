import { MixtapeConfig } from '../../../types/studio';
import {
  hexToHsl,
  hslToHex,
  mixHex,
  resolveActiveAccentOverride,
} from '../../shared/accentOverride';

export interface SquaresPalette {
  isLight: boolean;
  cardBg: string;
  cardInnerBg: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSoft: string;
  /** 5 contribution square levels from empty (0) to brightest/fullest (4) */
  squares: [string, string, string, string, string];
  /** 7-shade portrait ramp ordered dark-luminance -> light-luminance for SVG feComponentTransfer */
  portraitLuminanceRamp: [string, string, string, string, string, string, string];
  /** 7 explicit shades ordered low-intensity -> high-intensity for geometric fallback portrait */
  portraitShades: [string, string, string, string, string, string, string];
}

function buildOverriddenSquaresPalette(accentHex: string, isLight: boolean): SquaresPalette {
  const [h, s, l] = hexToHsl(accentHex);

  if (isLight) {
    const cardBg = hslToHex(h, Math.min(s, 62), 96);
    const cardInnerBg = hslToHex(h, Math.min(s, 48), 92);
    const border = hslToHex(h, Math.min(s, 42), 85);
    const borderStrong = hslToHex(h, Math.min(s, 36), 76);
    const textPrimary = hslToHex(h, Math.min(s, 46), 8);
    const textSecondary = hslToHex(h, Math.min(s, 18), 40);

    const sq0 = hslToHex(h, Math.min(s, 44), 90);
    const sq3 = l > 52 ? hslToHex(h, Math.min(s, 84), 46) : accentHex;
    const sq1 = mixHex(sq0, sq3, 0.34);
    const sq2 = mixHex(sq0, sq3, 0.68);
    const sq4 = mixHex(sq3, '#000000', 0.34);
    const accentSoft = hslToHex(h, Math.min(s, 82), Math.min(l, 34));

    const ramp: [string, string, string, string, string, string, string] = [
      sq4,
      mixHex(sq4, sq3, 0.5),
      sq3,
      sq2,
      mixHex(sq2, sq1, 0.5),
      sq1,
      sq0,
    ];
    const shades: [string, string, string, string, string, string, string] = [
      sq0,
      sq1,
      mixHex(sq1, sq2, 0.5),
      sq2,
      sq3,
      mixHex(sq3, sq4, 0.5),
      sq4,
    ];

    return {
      isLight: true,
      cardBg,
      cardInnerBg,
      border,
      borderStrong,
      textPrimary,
      textSecondary,
      accent: sq3,
      accentSoft,
      squares: [sq0, sq1, sq2, sq3, sq4],
      portraitLuminanceRamp: ramp,
      portraitShades: shades,
    };
  }

  const cardBg = hslToHex(h, Math.min(s, 36), 6);
  const cardInnerBg = hslToHex(h, Math.min(s, 32), 9);
  const border = hslToHex(h, Math.min(s, 28), 15);
  const borderStrong = hslToHex(h, Math.min(s, 32), 23);
  const textPrimary = hslToHex(h, Math.min(s, 45), 96);
  const textSecondary = hslToHex(h, Math.min(s, 18), 61);

  const sq0 = hslToHex(h, Math.min(s, 42), 10);
  const sq3 = l < 40 ? hslToHex(h, Math.min(s, 85), 54) : accentHex;
  const sq1 = mixHex(sq0, sq3, 0.32);
  const sq2 = mixHex(sq0, sq3, 0.66);
  const sq4 = mixHex(sq3, '#ffffff', 0.34);

  const shades: [string, string, string, string, string, string, string] = [
    sq0,
    mixHex(sq0, sq1, 0.55),
    sq1,
    sq2,
    mixHex(sq2, sq3, 0.55),
    sq3,
    sq4,
  ];

  return {
    isLight: false,
    cardBg,
    cardInnerBg,
    border,
    borderStrong,
    textPrimary,
    textSecondary,
    accent: sq3,
    accentSoft: sq4,
    squares: [sq0, sq1, sq2, sq3, sq4],
    portraitLuminanceRamp: shades,
    portraitShades: shades,
  };
}

export function getSquaresPalette(config: MixtapeConfig): SquaresPalette {
  const isLight = config.squaresStyleId === 'crimson-light';
  const override = resolveActiveAccentOverride(config);
  if (override) {
    return buildOverriddenSquaresPalette(override.color, isLight);
  }

  if (isLight) {
    return {
      isLight: true,
      cardBg: '#FBF3EC',
      cardInnerBg: '#F6EAE1',
      border: '#EAD3CC',
      borderStrong: '#D9B9B0',
      textPrimary: '#1E0B0C',
      textSecondary: '#7A5E5A',
      accent: '#E1141A',
      accentSoft: '#BE1015',
      squares: ['#F1E2DD', '#F7C6BF', '#F08A80', '#E1141A', '#9A0B10'],
      // Light card: dark photo pixels -> deep crimson (#9A0B10), bright highlights/bg -> pale cream square (#F1E2DD)
      portraitLuminanceRamp: [
        '#9A0B10',
        '#BE1015',
        '#E1141A',
        '#F08A80',
        '#F4A69E',
        '#F7C6BF',
        '#F1E2DD',
      ],
      portraitShades: [
        '#F1E2DD',
        '#F7C6BF',
        '#F4A69E',
        '#F08A80',
        '#E1141A',
        '#BE1015',
        '#9A0B10',
      ],
    };
  }

  return {
    isLight: false,
    cardBg: '#140A0B',
    cardInnerBg: '#1C0E10',
    border: '#2E1A1C',
    borderStrong: '#4A262A',
    textPrimary: '#FBF3EC',
    textSecondary: '#A98F8B',
    accent: '#E1141A',
    accentSoft: '#FF5A5E',
    squares: ['#24100F', '#5A0D12', '#9A1218', '#E1141A', '#FF5A5E'],
    // Dark card: flipped ramp so darker background maps to empty (#24100F) and facial features shine up to #FF5A5E
    portraitLuminanceRamp: [
      '#24100F',
      '#3E0E11',
      '#5A0D12',
      '#9A1218',
      '#C61319',
      '#E1141A',
      '#FF5A5E',
    ],
    portraitShades: [
      '#24100F',
      '#3E0E11',
      '#5A0D12',
      '#9A1218',
      '#C61319',
      '#E1141A',
      '#FF5A5E',
    ],
  };
}

/**
 * Shared looping CSS animations for square-grid cards:
 * - Resting state (0% and 18%..84% hold) is 100% finished & readable.
 * - Brief clear (88%..95%) followed by rippled pop-in rebuild across 12s cycle.
 * - Disabled cleanly under prefers-reduced-motion.
 */
export function buildSquaresAnimationStyle(animate: boolean, extraCss = ''): string {
  if (!animate && !extraCss) return '';
  if (!animate) {
    return extraCss ? `<style>\n${extraCss}\n  </style>` : '';
  }

  return `<style>
    @keyframes sqPopCycle {
      0% { opacity: 1; transform: scale(1); }
      4% { opacity: 0.14; transform: scale(0.45); }
      14% { opacity: 1; transform: scale(1.06); }
      18%, 84% { opacity: 1; transform: scale(1); }
      92%, 97% { opacity: 0.14; transform: scale(0.45); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes sqFadeRow {
      0% { opacity: 1; transform: translateY(0); }
      5% { opacity: 0.12; transform: translateY(4px); }
      16%, 84% { opacity: 1; transform: translateY(0); }
      92%, 97% { opacity: 0.12; transform: translateY(4px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes sqBarSweep {
      0%, 100% { transform: translateX(-260px); opacity: 0; }
      24% { opacity: 0; }
      38% { opacity: 0.52; }
      54% { transform: translateX(620px); opacity: 0; }
    }
    @keyframes sqLineDraw {
      0% { stroke-dashoffset: 0; }
      4% { stroke-dashoffset: 260; }
      18%, 85% { stroke-dashoffset: 0; }
      93%, 98% { stroke-dashoffset: 260; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes sqStreakGlow {
      0%, 18%, 84%, 100% { opacity: 1; }
      38% { opacity: 0.55; }
      46% { opacity: 1; }
    }
    .sq-cell {
      transform-box: fill-box;
      transform-origin: center;
      animation: sqPopCycle 12s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    .sq-row {
      animation: sqFadeRow 12s ease-in-out infinite;
    }
    .sq-sweep {
      animation: sqBarSweep 12s ease-in-out infinite;
    }
    .sq-branch {
      stroke-dasharray: 260;
      animation: sqLineDraw 12s ease-in-out infinite;
    }
    .sq-streak {
      animation: sqStreakGlow 12s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .sq-cell, .sq-row, .sq-sweep, .sq-branch, .sq-streak {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
        stroke-dashoffset: 0 !important;
      }
      .sq-sweep {
        opacity: 0 !important;
      }
    }
${extraCss}
  </style>`;
}

export function hexToNormalizedRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}
