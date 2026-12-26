import { DossierPalette } from '../palette';

export function renderDossierBackdrop(
  prefix: string,
  W: number,
  H: number,
  pal: DossierPalette,
  rx = 12
): string {
  const pad = 1.5;
  return `
  <defs>
    <pattern id="${prefix}Grid" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="11" cy="11" r="0.85" fill="${pal.gridDot}" opacity="${pal.isLight ? '0.65' : '0.48'}" />
    </pattern>
    <radialGradient id="${prefix}AmberGlow" cx="50%" cy="46%" r="55%">
      <stop offset="0%" stop-color="${pal.amber}" stop-opacity="${pal.isLight ? '0.18' : '0.32'}" />
      <stop offset="60%" stop-color="${pal.crimson}" stop-opacity="${pal.isLight ? '0.07' : '0.14'}" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="${prefix}CyanGlow" cx="50%" cy="50%" r="52%">
      <stop offset="0%" stop-color="${pal.cyan}" stop-opacity="${pal.isLight ? '0.14' : '0.26'}" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect x="${pad}" y="${pad}" width="${W - pad * 2}" height="${H - pad * 2}" rx="${rx}" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />
  <rect x="${pad + 1}" y="${pad + 1}" width="${W - (pad + 1) * 2}" height="${H - (pad + 1) * 2}" rx="${rx - 1}" fill="url(#${prefix}Grid)" />`;
}

export function renderCornerBrackets(
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  len = 10
): string {
  return `
  <path d="M${x} ${y + len} L${x} ${y} L${x + len} ${y}
           M${x + w - len} ${y} L${x + w} ${y} L${x + w} ${y + len}
           M${x} ${y + h - len} L${x} ${y + h} L${x + len} ${y + h}
           M${x + w - len} ${y + h} L${x + w} ${y + h} L${x + w} ${y + h - len}"
        fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="square" />`;
}

export function renderSignalBars(x: number, y: number, pal: DossierPalette): string {
  return `
  <rect x="${x}" y="${y}" width="8" height="3.5" rx="1" fill="${pal.crimson}" />
  <rect x="${x + 11}" y="${y}" width="8" height="3.5" rx="1" fill="${pal.blue}" />
  <rect x="${x + 22}" y="${y}" width="5" height="3.5" rx="1" fill="${pal.cyan}" />`;
}
