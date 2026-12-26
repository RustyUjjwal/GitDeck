import { hashSeed } from '../../shared/svgUtils';
import { SquaresPalette } from './palette';

// Compact 5x7 bitmap font (5 columns wide x 7 rows tall per glyph)
const PIXEL_FONT_5X7: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  _: ['00000', '00000', '00000', '00000', '00000', '00000', '11111'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function sanitizePixelName(rawName: string, fallbackUsername: string): string {
  const firstWord = String(rawName || '').trim().split(/\s+/)[0] || '';
  const candidate = firstWord.length >= 2 ? firstWord : String(fallbackUsername || 'DEV').trim();
  const normalized = candidate
    .toUpperCase()
    .replace(/[^A-Z0-9._-]/g, '')
    .slice(0, 9);
  return normalized || 'GITDECK';
}

export interface PixelNameMatrixOptions {
  x: number;
  y: number;
  width: number;
  name: string;
  username: string;
  pal: SquaresPalette;
  animate: boolean;
}

/**
 * Renders the 5x7 bitmap pixel-font name over a contribution-square matrix
 * with left-to-right staggered ripple build and a soft light sweep across the name squares.
 */
export function renderPixelNameMatrix(opts: PixelNameMatrixOptions): {
  svg: string;
  bottomY: number;
} {
  const { x, y, width, name, username, pal, animate } = opts;
  const word = sanitizePixelName(name, username);
  const rows = 9; // 1 row padding top & bottom around 5x7 glyph rows
  const letterCols = word.length * 6 - 1;
  const totalCols = Math.max(letterCols + 2, 42);
  const cellPitch = Math.min(13.5, Math.floor(width / totalCols));
  const cellSize = Math.max(7, cellPitch - 2.6);
  const startColOffset = Math.max(1, Math.floor((totalCols - letterCols) / 2));

  // Build set of lit pixels for the pixel-font name
  const litSet = new Set<string>();
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const glyph = PIXEL_FONT_5X7[ch] || PIXEL_FONT_5X7['-'];
    const baseCol = startColOffset + i * 6;
    for (let r = 0; r < 7; r++) {
      const rowBits = glyph[r];
      for (let c = 0; c < 5; c++) {
        if (rowBits[c] === '1') {
          litSet.add(`${r + 1}:${baseCol + c}`);
        }
      }
    }
  }

  const seed = hashSeed(word + username);
  const cells: string[] = [];
  const litSquares: string[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < totalCols; c++) {
      const cx = (x + c * cellPitch).toFixed(1);
      const cy = (y + r * cellPitch).toFixed(1);
      const key = `${r}:${c}`;
      const isLit = litSet.has(key);

      if (isLit) {
        const delay = (0.018 * c + 0.01 * r).toFixed(3);
        const clsAttr = animate ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
        const fill = r <= 2 ? pal.squares[4] : pal.squares[3];
        const rect = `<rect${clsAttr} x="${cx}" y="${cy}" width="${cellSize.toFixed(1)}" height="${cellSize.toFixed(1)}" rx="2" fill="${fill}" />`;
        cells.push(rect);
        litSquares.push(
          `<rect x="${cx}" y="${cy}" width="${cellSize.toFixed(1)}" height="${cellSize.toFixed(1)}" rx="2" />`
        );
      } else {
        const h = hashSeed(`${seed}:${r}:${c}`) % 12;
        const level = h === 0 ? 1 : h === 1 ? 1 : 0;
        const op = level === 0 ? '0.68' : '0.45';
        cells.push(
          `<rect x="${cx}" y="${cy}" width="${cellSize.toFixed(1)}" height="${cellSize.toFixed(1)}" rx="2" fill="${pal.squares[level]}" opacity="${op}" />`
        );
      }
    }
  }

  const matrixW = totalCols * cellPitch;
  const matrixH = rows * cellPitch;

  const sweepOverlay = animate
    ? `<defs>
      <clipPath id="sqNameLitClip">
        ${litSquares.join('\n        ')}
      </clipPath>
      <linearGradient id="sqNameSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.7" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
    </defs>`
    : '';

  const sweepBar = animate
    ? `<g clip-path="url(#sqNameLitClip)">
      <rect class="sq-sweep" x="${x - 120}" y="${y - 10}" width="110" height="${matrixH + 20}" fill="url(#sqNameSweepGrad)" transform="skewX(-18)" />
    </g>`
    : '';

  return {
    svg: `${sweepOverlay}
    <g aria-label="${word}">
      ${cells.join('\n      ')}
      ${sweepBar}
    </g>`,
    bottomY: y + matrixH,
  };
}
