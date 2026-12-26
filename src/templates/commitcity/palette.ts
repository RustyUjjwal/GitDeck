import { MixtapeConfig } from '../../types/studio';

export interface CommitCityPalette {
  isLight: boolean;
  bg: string;
  skyTop: string;
  skyBottom: string;
  surface: string;
  surfaceAlt: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  gridLine: string;
  horizonGlow: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  cyan: string;
  violet: string;
  pink: string;
  sky: string;
  dim: string;
  trackBg: string;
  roofBase: string;
  leftWall: string;
  rightWall: string;
  windowOff: string;
}

export function getCommitCityPalette(config: MixtapeConfig): CommitCityPalette {
  if (config.commitCityStyleId === 'daylight-skyline') {
    return {
      isLight: true,
      bg: '#f1f5f9',
      skyTop: '#e0f2fe',
      skyBottom: '#f1f5f9',
      surface: '#ffffff',
      surfaceAlt: '#e8eef5',
      surfaceElevated: '#f8fafc',
      border: '#cbd5e1',
      borderStrong: '#94a3b8',
      gridLine: '#cbd5e1',
      horizonGlow: '#38bdf8',
      ink: '#0f172a',
      inkMuted: '#475569',
      inkSubtle: '#64748b',
      cyan: '#0284c7',
      violet: '#6d28d9',
      pink: '#be185d',
      sky: '#38bdf8',
      dim: '#cbd5e1',
      trackBg: '#e2e8f0',
      roofBase: '#e0f2fe',
      leftWall: '#cbd5e1',
      rightWall: '#94a3b8',
      windowOff: '#dbeafe',
    };
  }

  return {
    isLight: false,
    bg: '#0b0f1e',
    skyTop: '#070a15',
    skyBottom: '#131a33',
    surface: '#13182e',
    surfaceAlt: '#1a213d',
    surfaceElevated: '#212a4d',
    border: '#252f52',
    borderStrong: '#38467a',
    gridLine: '#1e2542',
    horizonGlow: '#22d3ee',
    ink: '#f4f7ff',
    inkMuted: '#9eaac9',
    inkSubtle: '#6c79a0',
    cyan: '#22d3ee',
    violet: '#a78bfa',
    pink: '#f472b6',
    sky: '#67e8f9',
    dim: '#1e2542',
    trackBg: '#1c2340',
    roofBase: '#283359',
    leftWall: '#171f3b',
    rightWall: '#0f152a',
    windowOff: '#1f294d',
  };
}

export function renderCityBackdrop(
  idPrefix: string,
  W: number,
  H: number,
  pal: CommitCityPalette,
  rx = 16,
  showStars = true
): string {
  const borderOp = pal.isLight ? '0.55' : '0.72';
  const starOpacity = pal.isLight ? '0.0' : '0.68';
  const stars = showStars && !pal.isLight
    ? [
        [52, 26, 1.1, 'cc-twinkle-a'],
        [146, 44, 0.9, 'cc-twinkle-b'],
        [248, 22, 1.3, 'cc-twinkle-a'],
        [362, 38, 0.85, 'cc-twinkle-c'],
        [496, 18, 1.2, 'cc-twinkle-b'],
        [612, 42, 0.95, 'cc-twinkle-a'],
        [724, 24, 1.25, 'cc-twinkle-c'],
        [814, 48, 1.0, 'cc-twinkle-b'],
        [98, 72, 0.8, 'cc-twinkle-c'],
        [420, 62, 0.9, 'cc-twinkle-a'],
        [682, 66, 0.85, 'cc-twinkle-b'],
        [784, 82, 0.95, 'cc-twinkle-a'],
      ]
        .filter(([cx, cy]) => Number(cx) < W - 12 && Number(cy) < H - 12)
        .map(
          ([cx, cy, r, cls]) =>
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${pal.sky}" opacity="${starOpacity}" class="${cls}" />`
        )
        .join('\n    ')
    : '';

  return `<defs>
    <linearGradient id="${idPrefix}SkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${pal.skyTop}" />
      <stop offset="100%" stop-color="${pal.skyBottom}" />
    </linearGradient>
    <linearGradient id="${idPrefix}BorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.cyan}" stop-opacity="${borderOp}" />
      <stop offset="52%" stop-color="${pal.violet}" stop-opacity="${borderOp}" />
      <stop offset="100%" stop-color="${pal.pink}" stop-opacity="${borderOp}" />
    </linearGradient>
    <linearGradient id="${idPrefix}AuroraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${pal.cyan}" />
      <stop offset="52%" stop-color="${pal.violet}" />
      <stop offset="100%" stop-color="${pal.pink}" />
    </linearGradient>
    <radialGradient id="${idPrefix}HorizonGlow" cx="50%" cy="84%" r="58%">
      <stop offset="0%" stop-color="${pal.horizonGlow}" stop-opacity="${pal.isLight ? '0.16' : '0.24'}" />
      <stop offset="55%" stop-color="${pal.violet}" stop-opacity="${pal.isLight ? '0.07' : '0.11'}" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
    <pattern id="${idPrefix}GridPat" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="${pal.gridLine}" stroke-width="0.65" opacity="${pal.isLight ? '0.45' : '0.4'}" />
    </pattern>
    <clipPath id="${idPrefix}CardClip">
      <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${rx}" />
    </clipPath>
  </defs>
  <g clip-path="url(#${idPrefix}CardClip)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}SkyGrad)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}GridPat)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}HorizonGlow)" />
    ${stars}
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${rx}" fill="none" stroke="url(#${idPrefix}BorderGrad)" stroke-width="1.3" />`;
}

export function buildCityAnimStyle(animate: boolean): string {
  if (!animate) return '';
  return `<style>
    @keyframes ccTwinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.92; } }
    @keyframes ccBeacon { 0%, 100% { opacity: 1; } 50% { opacity: 0.22; } }
    @keyframes ccSweep { 0% { transform: scaleX(0.18); } 75% { transform: scaleX(1); } 100% { transform: scaleX(1); } }
    @keyframes ccRise { 0% { opacity: 0.65; } 100% { opacity: 1; } }
    @keyframes ccWinBlink { 0%, 100% { opacity: 0.92; } 45% { opacity: 0.35; } }
    .cc-twinkle-a { animation: ccTwinkle 3.2s ease-in-out infinite; }
    .cc-twinkle-b { animation: ccTwinkle 4.4s ease-in-out 0.9s infinite; }
    .cc-twinkle-c { animation: ccTwinkle 5.1s ease-in-out 1.6s infinite; }
    .cc-beacon { animation: ccBeacon 1.6s ease-in-out infinite; }
    .cc-sweep { transform-box: fill-box; transform-origin: left center; animation: ccSweep 2.4s ease-out infinite alternate; }
    .cc-tower { animation: ccRise 1.2s ease-out both; }
    .cc-win { animation: ccWinBlink 3.6s ease-in-out infinite; }
  </style>`;
}
