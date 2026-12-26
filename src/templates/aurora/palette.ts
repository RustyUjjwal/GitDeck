import { MixtapeConfig } from '../../types/studio';

export interface AuroraPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  surfaceStrong: string;
  border: string;
  borderStrong: string;
  dotGrid: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  cyan: string;
  violet: string;
  pink: string;
  pillBg: string;
  trackBg: string;
  metal: string;
  gold: string;
}

export function getAuroraPalette(config: MixtapeConfig): AuroraPalette {
  if (config.auroraStyleId === 'pearl-glass') {
    return {
      isLight: true,
      bg: '#f4f6fb',
      surface: '#ffffff',
      surfaceAlt: '#eef2f9',
      surfaceStrong: '#e4eaf5',
      border: '#d6deec',
      borderStrong: '#b8c5dc',
      dotGrid: '#cbd5e6',
      ink: '#0f172a',
      inkMuted: '#475569',
      inkSubtle: '#64748b',
      cyan: '#0891b2',
      violet: '#7c3aed',
      pink: '#db2777',
      pillBg: '#e0f2fe',
      trackBg: '#e2e8f0',
      metal: '#94a3b8',
      gold: '#d97706',
    };
  }

  return {
    isLight: false,
    bg: '#0d0e16',
    surface: '#141625',
    surfaceAlt: '#1a1d31',
    surfaceStrong: '#222640',
    border: '#282d4a',
    borderStrong: '#3b426b',
    dotGrid: '#232842',
    ink: '#f4f6ff',
    inkMuted: '#a6b0cf',
    inkSubtle: '#737da1',
    cyan: '#22d3ee',
    violet: '#a78bfa',
    pink: '#f472b6',
    pillBg: '#162738',
    trackBg: '#232844',
    metal: '#94a3b8',
    gold: '#f5b942',
  };
}

export function renderAuroraCardDefs(
  idPrefix: string,
  W: number,
  H: number,
  pal: AuroraPalette,
  rx = 16
): string {
  const glowOp = pal.isLight ? '0.14' : '0.22';
  const strokeOp = pal.isLight ? '0.6' : '0.78';
  return `<defs>
    <linearGradient id="${idPrefix}BorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.cyan}" stop-opacity="${strokeOp}" />
      <stop offset="50%" stop-color="${pal.violet}" stop-opacity="${strokeOp}" />
      <stop offset="100%" stop-color="${pal.pink}" stop-opacity="${strokeOp}" />
    </linearGradient>
    <linearGradient id="${idPrefix}AuroraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${pal.cyan}" />
      <stop offset="52%" stop-color="${pal.violet}" />
      <stop offset="100%" stop-color="${pal.pink}" />
    </linearGradient>
    <radialGradient id="${idPrefix}CyanGlow" cx="12%" cy="15%" r="55%">
      <stop offset="0%" stop-color="${pal.cyan}" stop-opacity="${glowOp}" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="${idPrefix}PinkGlow" cx="92%" cy="88%" r="55%">
      <stop offset="0%" stop-color="${pal.pink}" stop-opacity="${glowOp}" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
    <pattern id="${idPrefix}DotGrid" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.95" fill="${pal.dotGrid}" opacity="${pal.isLight ? '0.65' : '0.55'}" />
    </pattern>
    <clipPath id="${idPrefix}CardClip">
      <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${rx}" />
    </clipPath>
  </defs>
  <g clip-path="url(#${idPrefix}CardClip)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${pal.bg}" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}CyanGlow)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}PinkGlow)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${idPrefix}DotGrid)" />
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${rx}" fill="none" stroke="url(#${idPrefix}BorderGrad)" stroke-width="1.35" />`;
}

export function buildAuroraAnimStyle(animate: boolean): string {
  if (!animate) return '';
  return `<style>
    @keyframes auPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.28; } }
    @keyframes auScrub { 0% { transform: scaleX(0.08); } 82% { transform: scaleX(1); } 100% { transform: scaleX(1); } }
    @keyframes auCursor { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes auOrbitA { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes auOrbitB { 0% { transform: rotate(120deg); } 100% { transform: rotate(480deg); } }
    @keyframes auOrbitC { 0% { transform: rotate(240deg); } 100% { transform: rotate(600deg); } }
    @keyframes auChipGlow { 0%, 100% { stroke-opacity: 0.35; } 20% { stroke-opacity: 1; } }
    @keyframes auSwing { 0%, 100% { transform: rotate(-2.2deg); } 50% { transform: rotate(2.2deg); } }
    @keyframes auFoil { 0% { transform: translateX(-180px) skewX(-22deg); } 100% { transform: translateX(320px) skewX(-22deg); } }
    @keyframes auNudge { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(4px); } }
    @keyframes auSlide1 { 0%, 29% { opacity: 1; } 34%, 95% { opacity: 0; } 100% { opacity: 1; } }
    @keyframes auSlide2 { 0%, 30% { opacity: 0; } 35%, 63% { opacity: 1; } 68%, 100% { opacity: 0; } }
    @keyframes auSlide3 { 0%, 64% { opacity: 0; } 69%, 96% { opacity: 1; } 100% { opacity: 0; } }
    @keyframes auSeg1 { 0% { transform: scaleX(0); } 30%, 99% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
    @keyframes auSeg2 { 0%, 31% { transform: scaleX(0); } 63%, 99% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
    @keyframes auSeg3 { 0%, 64% { transform: scaleX(0); } 96%, 99% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
    .au-rec { animation: auPulse 1.3s ease-in-out infinite; }
    .au-scrub { transform-box: fill-box; transform-origin: left center; animation: auScrub 6s ease-in-out infinite; }
    .au-cursor { animation: auCursor 1.1s steps(1) infinite; }
    .au-orbit-a { transform-origin: 0px 0px; animation: auOrbitA 18s linear infinite; }
    .au-orbit-b { transform-origin: 0px 0px; animation: auOrbitB 23s linear infinite; }
    .au-orbit-c { transform-origin: 0px 0px; animation: auOrbitC 28s linear infinite; }
    .au-chip { animation: auChipGlow 4.5s ease-in-out infinite; }
    .au-badge-swing { transform-origin: 158px 22px; animation: auSwing 5.6s ease-in-out infinite; }
    .au-foil { animation: auFoil 4.4s ease-in-out infinite; }
    .au-nudge { animation: auNudge 1.8s ease-in-out infinite; }
    .au-slide-1 { animation: auSlide1 12s ease-in-out infinite; }
    .au-slide-2 { animation: auSlide2 12s ease-in-out infinite; }
    .au-slide-3 { animation: auSlide3 12s ease-in-out infinite; }
    .au-seg-1 { transform-box: fill-box; transform-origin: left center; animation: auSeg1 12s linear infinite; }
    .au-seg-2 { transform-box: fill-box; transform-origin: left center; animation: auSeg2 12s linear infinite; }
    .au-seg-3 { transform-box: fill-box; transform-origin: left center; animation: auSeg3 12s linear infinite; }
  </style>`;
}
