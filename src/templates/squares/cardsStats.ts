import { MixtapeConfig, TrackItem } from '../../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  truncate,
  wrapLines,
} from '../../shared/svgUtils';
import { buildSquaresAnimationStyle, getSquaresPalette } from './palette';

/**
 * 4. Stats Half-Width Card (squares-stats.svg) — 630x340
 * Towers of stacked square blocks on a logarithmic scale so small numbers still show.
 */
export function generateSquaresStatsSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 630;
  const height = 340;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const metrics = [
    { label: 'CONTRIBS', value: Math.max(0, config.totalContributions), maxRef: 2500 },
    { label: 'PRS', value: Math.max(0, config.pullRequests), maxRef: 400 },
    { label: 'STARS', value: Math.max(0, config.totalStars), maxRef: 1500 },
    { label: 'REPOS', value: Math.max(0, config.repoCount), maxRef: 150 },
    { label: 'FOLLOWERS', value: Math.max(0, config.followers), maxRef: 1000 },
  ];

  const maxBlocks = 10;
  const towerPitch = 108;
  const startX = 62;
  const baseBottomY = 278;
  const blockW = 68;
  const blockH = 14;
  const blockGap = 4;

  const towersSvg = metrics
    .map((m, colIdx) => {
      const tx = startX + colIdx * towerPitch;
      const logRatio = Math.log10(m.value + 1) / Math.log10(m.maxRef + 1);
      const litBlocks =
        m.value === 0 ? 1 : Math.max(2, Math.min(maxBlocks, Math.round(logRatio * maxBlocks)));

      const blocks: string[] = [];
      for (let b = 0; b < maxBlocks; b++) {
        const by = baseBottomY - (b + 1) * (blockH + blockGap);
        const isLit = b < litBlocks;
        if (!isLit) {
          blocks.push(
            `<rect x="${tx}" y="${by}" width="${blockW}" height="${blockH}" rx="3" fill="${pal.squares[0]}" opacity="0.5" />`
          );
          continue;
        }
        const shadeIdx = Math.min(4, 1 + Math.floor((b / Math.max(1, litBlocks - 1)) * 3));
        const delay = (0.04 * b + 0.06 * colIdx).toFixed(2);
        const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
        blocks.push(
          `<rect${clsAttr} x="${tx}" y="${by}" width="${blockW}" height="${blockH}" rx="3" fill="${pal.squares[shadeIdx]}" />`
        );
      }

      const topBlockY = baseBottomY - litBlocks * (blockH + blockGap) - 10;

      return `<g>
        ${blocks.join('\n        ')}
        <text x="${tx + blockW / 2}" y="${topBlockY}" text-anchor="middle" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${pal.textPrimary}">${formatCompactCount(
        m.value
      )}</text>
        <text x="${tx + blockW / 2}" y="304" text-anchor="middle" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="0.8" fill="${pal.textSecondary}">${m.label}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Log-scale contribution stats towers">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="28" y="24" width="12" height="12" rx="2.5" fill="${pal.squares[3]}" />
  <text x="50" y="35" font-family="${MONO_STACK}" font-size="14.5" font-weight="700" letter-spacing="1" fill="${pal.textPrimary}">STATS // LOG TOWERS</text>
  <text x="602" y="35" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="${pal.textSecondary}">LOG SCALE</text>
  ${towersSvg}
</svg>`;
}

/**
 * 5. Languages Half-Width Card (squares-languages.svg) — 630x340
 * 10x10 square grid (each square = 1%) + crisp legend.
 */
export function generateSquaresLanguagesSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 630;
  const height = 340;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const rawGenres = config.genres.slice(0, 6);
  const totalPct = rawGenres.reduce((sum, g) => sum + Math.max(0, g.percent), 0) || 100;

  // Allocate exact integer square counts summing to 100
  const allocations = rawGenres.map((g, i) => {
    const shade = pal.squares[Math.max(1, 4 - Math.min(3, i))];
    return {
      name: g.name,
      percent: Math.round((Math.max(0, g.percent) / totalPct) * 100),
      color: i === 0 ? pal.squares[4] : shade,
      rawColor: g.color,
    };
  });

  let allocatedSum = allocations.reduce((s, a) => s + a.percent, 0);
  if (allocations.length > 0 && allocatedSum !== 100) {
    allocations[0].percent = Math.max(1, allocations[0].percent + (100 - allocatedSum));
    allocatedSum = 100;
  }

  const cellFills: string[] = [];
  for (const item of allocations) {
    for (let k = 0; k < item.percent && cellFills.length < 100; k++) {
      cellFills.push(item.color);
    }
  }
  while (cellFills.length < 100) {
    cellFills.push(pal.squares[0]);
  }

  const gridStartX = 34;
  const gridStartY = 66;
  const sqSize = 20;
  const sqPitch = 24;
  const cellsSvg: string[] = [];

  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      const delay = ((r + c) * 0.02).toFixed(2);
      const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
      cellsSvg.push(
        `<rect${clsAttr} x="${gridStartX + c * sqPitch}" y="${gridStartY + r * sqPitch}" width="${sqSize}" height="${sqSize}" rx="4" fill="${cellFills[idx]}" />`
      );
    }
  }

  const legendStartX = 304;
  const legendStartY = 76;
  const legendSvg = allocations
    .map((item, idx) => {
      const ly = legendStartY + idx * 38;
      return `<g>
        <rect x="${legendStartX}" y="${ly}" width="16" height="16" rx="4" fill="${item.color}" stroke="${pal.border}" stroke-width="1" />
        <text x="${legendStartX + 26}" y="${ly + 13}" font-family="${MONO_STACK}" font-size="14" font-weight="700" fill="${pal.textPrimary}">${escapeXml(
        truncate(item.name, 16)
      )}</text>
        <text x="594" y="${ly + 13}" text-anchor="end" font-family="${MONO_STACK}" font-size="14" font-weight="700" fill="${pal.textSecondary}">${item.percent}%</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="10x10 Language Percentage Matrix">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="28" y="24" width="12" height="12" rx="2.5" fill="${pal.squares[3]}" />
  <text x="50" y="35" font-family="${MONO_STACK}" font-size="14.5" font-weight="700" letter-spacing="1" fill="${pal.textPrimary}">LANGUAGES // 10×10</text>
  <text x="602" y="35" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="${pal.textSecondary}">1 SQ = 1%</text>
  ${cellsSvg.join('\n  ')}
  ${legendSvg}
</svg>`;
}

/**
 * 6. Streak & Year Graph Card (squares-streak.svg) — 1280x320
 */
export function generateSquaresStreakSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;
  const height = 320;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const weeks = 52;
  const days = 7;
  const totalDays = weeks * days;
  const maxBar = Math.max(1, ...config.weeklyBars);

  // Build deterministic 364-day grid levels driven by weeklyBars
  const dayLevels: number[] = Array(totalDays).fill(0);
  const seedBase = hashSeed(config.username || 'gitdeck');

  for (let w = 0; w < weeks; w++) {
    const val = config.weeklyBars[w] ?? 0;
    if (val <= 0) continue;
    const activeCount = Math.min(7, Math.max(1, Math.round((val / maxBar) * 6)));
    const levelBase = val >= maxBar * 0.75 ? 4 : val >= maxBar * 0.45 ? 3 : val >= 2 ? 2 : 1;
    const offset = hashSeed(`${seedBase}:${w}`) % 7;
    for (let d = 0; d < activeCount; d++) {
      const dayIdx = (offset + d) % 7;
      dayLevels[w * 7 + dayIdx] = d === 0 ? levelBase : Math.max(1, levelBase - 1);
    }
  }

  // Explicitly light up longestStreak consecutive days (anchored near peak recent weeks)
  const streakLen = Math.min(totalDays, Math.max(0, config.longestStreak));
  const peakWeek = config.weeklyBars.reduce(
    (best, v, idx, arr) => (v >= arr[best] ? idx : best),
    weeks - 1
  );
  const streakEnd = Math.min(totalDays - 1, peakWeek * 7 + 6);
  const streakStart = Math.max(0, streakEnd - streakLen + 1);
  const streakIndices = new Set<number>();

  if (streakLen > 0) {
    for (let idx = streakStart; idx <= streakEnd; idx++) {
      dayLevels[idx] = Math.max(3, dayLevels[idx]);
      streakIndices.add(idx);
    }
  }

  const gridX = 36;
  const gridY = 80;
  const cellSize = 13.5;
  const pitch = 17.4;

  const calendarCells: string[] = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      const idx = w * 7 + d;
      const lvl = dayLevels[idx];
      const cx = (gridX + w * pitch).toFixed(1);
      const cy = (gridY + d * pitch).toFixed(1);
      const isStreak = streakIndices.has(idx);
      const delay = isStreak
        ? (0.04 * (idx - streakStart)).toFixed(2)
        : (0.012 * w + 0.015 * d).toFixed(2);
      const cls = isStreak
        ? config.animateReels
          ? ` class="sq-streak" style="animation-delay:${delay}s"`
          : ''
        : config.animateReels && lvl > 0
          ? ` class="sq-cell" style="animation-delay:${delay}s"`
          : '';
      const strokeAttr = isStreak ? ` stroke="${pal.textPrimary}" stroke-width="1.2"` : '';
      calendarCells.push(
        `<rect${cls} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3" fill="${pal.squares[isStreak ? 4 : lvl]}"${strokeAttr} />`
      );
    }
  }

  // Right-hand / Bottom KPI strip with square badges
  const kpis = [
    {
      label: 'TOTAL CONTRIBUTIONS',
      value: config.totalContributions.toLocaleString(),
      sub: '52-week span',
      shade: pal.squares[3],
    },
    {
      label: 'CURRENT STREAK',
      value: `${config.currentStreak} days`,
      sub: 'active run',
      shade: pal.squares[2],
    },
    {
      label: 'LONGEST STREAK',
      value: `${config.longestStreak} days`,
      sub: 'highlighted in graph',
      shade: pal.squares[4],
    },
  ];

  const kpiSvg = kpis
    .map((k, idx) => {
      const kx = 964;
      const ky = 68 + idx * 78;
      return `<g>
        <rect x="${kx}" y="${ky}" width="280" height="66" rx="10" fill="${pal.cardInnerBg}" stroke="${pal.border}" stroke-width="1.4" />
        <rect x="${kx + 16}" y="${ky + 16}" width="12" height="34" rx="3" fill="${k.shade}" />
        <text x="${kx + 42}" y="${ky + 24}" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="0.9" fill="${pal.textSecondary}">${k.label}</text>
        <text x="${kx + 42}" y="${ky + 49}" font-family="${MONO_STACK}" font-size="21" font-weight="800" fill="${pal.textPrimary}">${escapeXml(
        k.value
      )}</text>
        <text x="${kx + 264}" y="${ky + 48}" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="600" fill="${pal.textSecondary}">${escapeXml(
        k.sub
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="52-week contribution streak graph">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="36" y="28" width="12" height="12" rx="2.5" fill="${pal.squares[4]}" />
  <text x="58" y="39" font-family="${MONO_STACK}" font-size="14.5" font-weight="700" letter-spacing="1" fill="${pal.textPrimary}">STREAK &amp; CONTRIBUTION GRAPH</text>
  <text x="938" y="39" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="${pal.textSecondary}">52 WEEKS · ${totalDays} DAYS</text>
  ${calendarCells.join('\n  ')}
  <text x="36" y="274" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.textSecondary}">Less</text>
  ${pal.squares
    .map(
      (hex, i) =>
        `<rect x="${74 + i * 19}" y="263" width="13.5" height="13.5" rx="3" fill="${hex}" />`
    )
    .join('')}
  <text x="176" y="274" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.textSecondary}">More · Outlined squares mark longest streak</text>
  ${kpiSvg}
</svg>`;
}

/**
 * 7a. Projects Section Heading Card (squares-projects-heading.svg) — 1280x88
 */
export function generateSquaresProjectsHeadingSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;
  const height = 88;
  const animCss = buildSquaresAnimationStyle(config.animateReels);
  const count = Math.min(4, config.tracks.length);

  const squaresBar = [1, 2, 3, 4]
    .map((lvl, idx) => {
      const delay = (idx * 0.05).toFixed(2);
      const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
      return `<rect${clsAttr} x="${34 + idx * 18}" y="35" width="14" height="18" rx="3" fill="${pal.squares[lvl]}" />`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Featured Projects heading">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  ${squaresBar}
  <text x="118" y="50" font-family="${MONO_STACK}" font-size="19" font-weight="800" letter-spacing="1.2" fill="${pal.textPrimary}">FEATURED PROJECTS</text>
  <text x="1244" y="49" text-anchor="end" font-family="${MONO_STACK}" font-size="13" font-weight="600" fill="${pal.textSecondary}">TOP ${count} REPOSITORIES · CLICK CARD TO OPEN</text>
</svg>`;
}

/**
 * 7b. Individual Clickable Project Card (squares-project-1.svg .. 4.svg) — 630x220
 */
export function generateSquaresProjectCardSvg(
  config: MixtapeConfig,
  index: number
): string {
  const pal = getSquaresPalette(config);
  const width = 630;
  const height = 220;
  const animCss = buildSquaresAnimationStyle(config.animateReels);
  const track: TrackItem | undefined = config.tracks[index];

  const name = truncate(track?.name || `project-${index + 1}`, 28);
  const descLines = wrapLines(
    track?.description || 'Public repository synced from GitHub.',
    54,
    2
  );
  const language = truncate(track?.language || 'Code', 14);
  const stars = track?.stars ?? 0;

  // Mini 3x3 square repo emblem seeded by repo name
  const seed = hashSeed(name);
  const emblemCells: string[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const bit = (seed >> (r * 3 + c)) & 1;
      const fill = bit ? pal.squares[3] : pal.squares[1];
      const delay = ((r + c + index) * 0.04).toFixed(2);
      const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
      emblemCells.push(
        `<rect${clsAttr} x="${28 + c * 11}" y="${28 + r * 11}" width="8.5" height="8.5" rx="2" fill="${fill}" />`
      );
    }
  }

  const tags = [language, `0${index + 1}`, stars > 0 ? `${formatCompactCount(stars)} stars` : 'repo'];
  let tagCursorX = 28;
  const tagsSvg = tags
    .map((tag, tIdx) => {
      const boxW = Math.max(54, tag.length * 8.4 + 22);
      const tx = tagCursorX;
      tagCursorX += boxW + 10;
      const bg = tIdx === 0 ? pal.squares[1] : pal.cardInnerBg;
      const txtColor = tIdx === 0 ? pal.accentSoft : pal.textSecondary;
      return `<rect x="${tx}" y="164" width="${boxW.toFixed(0)}" height="28" rx="6" fill="${bg}" stroke="${pal.border}" stroke-width="1.2" />
      <text x="${(tx + boxW / 2).toFixed(1)}" y="182" text-anchor="middle" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${txtColor}">${escapeXml(
        tag
      )}</text>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    name
  )} project card">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  ${emblemCells.join('\n  ')}
  <text x="72" y="45" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${pal.textPrimary}">${escapeXml(
    name
  )}</text>
  <rect x="526" y="28" width="76" height="28" rx="6" fill="${pal.cardInnerBg}" stroke="${pal.border}" stroke-width="1.2" />
  <rect x="536" y="37" width="10" height="10" rx="2.5" fill="${pal.squares[4]}" />
  <text x="553" y="46" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.textPrimary}">★ ${formatCompactCount(
    stars
  )}</text>
  <text x="28" y="96" font-family="${SANS_STACK}" font-size="15.5" font-weight="500" fill="${pal.textSecondary}">${escapeXml(
    descLines[0] || ''
  )}</text>
  ${
    descLines[1]
      ? `<text x="28" y="122" font-family="${SANS_STACK}" font-size="15.5" font-weight="500" fill="${pal.textSecondary}">${escapeXml(
          descLines[1]
        )}</text>`
      : ''
  }
  ${tagsSvg}
  <rect x="570" y="172" width="10" height="10" rx="2.5" fill="${pal.squares[2]}" />
  <rect x="584" y="172" width="10" height="10" rx="2.5" fill="${pal.squares[3]}" />
  <rect x="598" y="172" width="10" height="10" rx="2.5" fill="${pal.squares[4]}" />
</svg>`;
}
