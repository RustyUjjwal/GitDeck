import { CommitCityPalette } from './palette';

export interface IsoTowerSpec {
  cx: number;
  baseY: number;
  halfW: number;
  halfD: number;
  height: number;
  topColor: string;
  leftColor: string;
  rightColor: string;
  windowColor: string;
  isPeak?: boolean;
  level: number;
  animate: boolean;
  delayIdx: number;
  pal: CommitCityPalette;
}

export function normalizeWeeklyBars(raw: number[] | undefined, count = 52): number[] {
  const source = Array.isArray(raw) ? raw : [];
  const cleaned = source.map((v) => (Number.isFinite(v) ? Math.max(0, Number(v)) : 0));
  if (cleaned.length === 0) {
    return Array.from({ length: count }, (_, i) => (i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1));
  }
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    out.push(cleaned[i % cleaned.length] ?? 0);
  }
  return out;
}

function pickTowerColors(
  norm: number,
  isPeak: boolean,
  pal: CommitCityPalette
): { top: string; left: string; right: string; win: string } {
  if (isPeak) {
    return {
      top: pal.pink,
      left: pal.violet,
      right: pal.isLight ? '#4c1d95' : '#2e1d5e',
      win: pal.sky,
    };
  }
  if (norm >= 0.72) {
    return {
      top: pal.cyan,
      left: pal.isLight ? '#0369a1' : '#164e63',
      right: pal.isLight ? '#1e3a8a' : '#0f2544',
      win: pal.pink,
    };
  }
  if (norm >= 0.42) {
    return {
      top: pal.violet,
      left: pal.isLight ? '#5b21b6' : '#2e2161',
      right: pal.isLight ? '#312e81' : '#1b1640',
      win: pal.sky,
    };
  }
  if (norm >= 0.16) {
    return {
      top: pal.sky,
      left: pal.isLight ? '#64748b' : '#212d54',
      right: pal.isLight ? '#475569' : '#141c38',
      win: pal.cyan,
    };
  }
  return {
    top: pal.dim,
    left: pal.leftWall,
    right: pal.rightWall,
    win: pal.windowOff,
  };
}

export function renderIsoTower(spec: IsoTowerSpec): string {
  const { cx, baseY, halfW, halfD, height, topColor, leftColor, rightColor, windowColor, isPeak, level, animate, delayIdx, pal } = spec;
  const h = Math.max(4, Math.min(130, Number.isFinite(height) ? height : 4));
  const topY = baseY - h;

  const p0 = `${cx.toFixed(1)},${(topY - halfD).toFixed(1)}`;
  const p1 = `${(cx + halfW).toFixed(1)},${topY.toFixed(1)}`;
  const p2 = `${cx.toFixed(1)},${(topY + halfD).toFixed(1)}`;
  const p3 = `${(cx - halfW).toFixed(1)},${topY.toFixed(1)}`;

  const b1 = `${(cx + halfW).toFixed(1)},${baseY.toFixed(1)}`;
  const b2 = `${cx.toFixed(1)},${(baseY + halfD).toFixed(1)}`;
  const b3 = `${(cx - halfW).toFixed(1)},${baseY.toFixed(1)}`;

  const windows: string[] = [];
  const winStartOffset = Math.max(7, halfD * 0.72 + 2.5);
  const winBottomLimit = baseY + halfD * 0.15;
  const usableH = winBottomLimit - (topY + winStartOffset);
  if (h >= 20 && usableH >= 5) {
    const rows = Math.min(6, Math.floor(usableH / 9.5) + 1);
    for (let r = 0; r < rows; r++) {
      const wy = topY + winStartOffset + r * 9.5;
      if (wy + 3 > winBottomLimit) break;
      const litL = (delayIdx + r * 3) % 4 !== 0;
      const litR = (delayIdx + r * 2 + 1) % 3 !== 0;
      const wxL = cx - halfW * 0.62;
      const wxR = cx + halfW * 0.24;
      const wW = Math.max(2.2, halfW * 0.34);
      const cls = animate && isPeak && r === 0 ? ' class="cc-win"' : '';
      windows.push(
        `<rect x="${wxL.toFixed(1)}" y="${wy.toFixed(1)}" width="${wW.toFixed(1)}" height="3" rx="0.6" fill="${litL ? windowColor : pal.windowOff}" opacity="${litL ? (pal.isLight ? '0.88' : '0.85') : '0.35'}"${cls} />`
      );
      windows.push(
        `<rect x="${wxR.toFixed(1)}" y="${wy.toFixed(1)}" width="${wW.toFixed(1)}" height="3" rx="0.6" fill="${litR ? windowColor : pal.windowOff}" opacity="${litR ? (pal.isLight ? '0.68' : '0.58') : '0.28'}" />`
      );
    }
  }

  const spire =
    isPeak || level >= 4
      ? `<line x1="${cx.toFixed(1)}" y1="${(topY - halfD).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(topY - halfD - 11).toFixed(1)}" stroke="${pal.pink}" stroke-width="1.2" />
         <circle cx="${cx.toFixed(1)}" cy="${(topY - halfD - 12.5).toFixed(1)}" r="2.2" fill="${pal.pink}"${animate ? ' class="cc-beacon"' : ''} />`
      : '';

  const delayStyle = animate ? ` style="animation-delay:${((delayIdx % 13) * 0.04).toFixed(2)}s"` : '';
  const cls = animate ? ' class="cc-tower"' : '';

  return `<g${cls}${delayStyle}>
    <polygon points="${p3} ${p2} ${b2} ${b3}" fill="${leftColor}" />
    <polygon points="${p2} ${p1} ${b1} ${b2}" fill="${rightColor}" />
    <polygon points="${p0} ${p1} ${p2} ${p3}" fill="${topColor}" />
    <polygon points="${p0} ${p1} ${p2} ${p3}" fill="none" stroke="${pal.isLight ? '#ffffff' : pal.ink}" stroke-opacity="${pal.isLight ? '0.38' : '0.16'}" stroke-width="0.6" />
    ${windows.join('')}
    ${spire}
  </g>`;
}

export function renderCommitCitySkyline(
  weeklyBars: number[] | undefined,
  x: number,
  y: number,
  width: number,
  height: number,
  pal: CommitCityPalette,
  animate: boolean
): string {
  const weeks = normalizeWeeklyBars(weeklyBars, 52);
  const maxVal = Math.max(1, ...weeks);
  const maxTowerH = Math.max(38, Math.min(92, height * 0.58));

  const cols = 13;
  const rows = 4;

  // Find top peak towers for spires & beacons
  const indexed = weeks.map((val, idx) => ({ val, idx })).sort((a, b) => b.val - a.val);
  const peakSet = new Set(indexed.slice(0, 4).filter((i) => i.val > 0).map((i) => i.idx));

  // Symmetric isometric coordinates directly using (col, row)
  const colDx = ((width - 140) / (cols + rows - 2)) * 1.05;
  const colDy = Math.min(8.5, height * 0.048);
  const rowDx = -colDx * 0.72;
  const rowDy = colDy * 1.65;

  const isoPt = (c: number, r: number) => ({
    px: x + width * 0.5 + (c - (cols - 1) / 2) * colDx * 0.74 + (r - (rows - 1) / 2) * rowDx * 0.74,
    py: y + height * 0.66 + (c - (cols - 1) / 2) * colDy * 0.62 + (r - (rows - 1) / 2) * rowDy * 0.62,
  });

  // Base plate corners around the grid
  const platePad = 0.62;
  const c0 = isoPt(-platePad, -platePad);
  const c1 = isoPt(cols - 1 + platePad, -platePad);
  const c2 = isoPt(cols - 1 + platePad, rows - 1 + platePad);
  const c3 = isoPt(-platePad, rows - 1 + platePad);

  const plateSvg = `
    <polygon points="${c0.px.toFixed(1)},${(c0.py + 12).toFixed(1)} ${c1.px.toFixed(1)},${(c1.py + 12).toFixed(1)} ${c2.px.toFixed(1)},${(c2.py + 12).toFixed(1)} ${c3.px.toFixed(1)},${(c3.py + 12).toFixed(1)}" fill="${pal.isLight ? '#cbd5e1' : '#080b18'}" opacity="${pal.isLight ? '0.6' : '0.85'}" />
    <polygon points="${c3.px.toFixed(1)},${c3.py.toFixed(1)} ${c2.px.toFixed(1)},${c2.py.toFixed(1)} ${c2.px.toFixed(1)},${(c2.py + 10).toFixed(1)} ${c3.px.toFixed(1)},${(c3.py + 10).toFixed(1)}" fill="${pal.isLight ? '#94a3b8' : '#141b36'}" />
    <polygon points="${c2.px.toFixed(1)},${c2.py.toFixed(1)} ${c1.px.toFixed(1)},${c1.py.toFixed(1)} ${c1.px.toFixed(1)},${(c1.py + 10).toFixed(1)} ${c2.px.toFixed(1)},${(c2.py + 10).toFixed(1)}" fill="${pal.isLight ? '#64748b' : '#0d1328'}" />
    <polygon points="${c0.px.toFixed(1)},${c0.py.toFixed(1)} ${c1.px.toFixed(1)},${c1.py.toFixed(1)} ${c2.px.toFixed(1)},${c2.py.toFixed(1)} ${c3.px.toFixed(1)},${c3.py.toFixed(1)}" fill="${pal.surfaceAlt}" stroke="${pal.borderStrong}" stroke-width="1" />
  `;

  // Sort back-to-front by screen Y
  const cells: Array<{ c: number; r: number; idx: number; px: number; py: number }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = c * rows + r;
      const pt = isoPt(c, r);
      cells.push({ c, r, idx, px: pt.px, py: pt.py });
    }
  }
  cells.sort((a, b) => a.py - b.py || a.px - b.px);

  const tHalfW = Math.max(9.5, Math.min(13.5, colDx * 0.34));
  const tHalfD = Math.max(5, Math.min(7.5, tHalfW * 0.52));

  const towers = cells.map(({ idx, px, py }) => {
    const val = weeks[idx] ?? 0;
    const norm = Math.sqrt(val / maxVal);
    const towerH = val === 0 ? 5 : 10 + norm * (maxTowerH - 10);
    const isPeak = peakSet.has(idx);
    const level = norm >= 0.72 ? 4 : norm >= 0.42 ? 3 : norm >= 0.16 ? 2 : 1;
    const colors = pickTowerColors(norm, isPeak, pal);
    return renderIsoTower({
      cx: px,
      baseY: py,
      halfW: tHalfW,
      halfD: tHalfD,
      height: towerH,
      topColor: colors.top,
      leftColor: colors.left,
      rightColor: colors.right,
      windowColor: colors.win,
      isPeak,
      level,
      animate,
      delayIdx: idx,
      pal,
    });
  });

  return `<g>
    ${plateSvg}
    ${towers.join('\n    ')}
  </g>`;
}

export function renderMiniIsoBuilding(
  cx: number,
  baseY: number,
  halfW: number,
  height: number,
  accent: string,
  pal: CommitCityPalette,
  animate: boolean,
  delayIdx: number
): string {
  const halfD = halfW * 0.52;
  const h = Math.max(10, Math.min(118, Number.isFinite(height) ? height : 10));
  return renderIsoTower({
    cx,
    baseY,
    halfW,
    halfD,
    height: h,
    topColor: accent,
    leftColor: pal.isLight ? '#cbd5e1' : '#1b2447',
    rightColor: pal.isLight ? '#94a3b8' : '#111730',
    windowColor: accent,
    isPeak: delayIdx === 0,
    level: delayIdx === 0 ? 4 : 2,
    animate,
    delayIdx,
    pal,
  });
}
