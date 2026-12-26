import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getLangShortBadge,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  sanitizeSvgColor,
  truncate,
  wrapAllLines,
  wrapTwoLines,
} from '../shared/svgUtils';
import { getMatrixPalette, MatrixPalette } from './palette';

function renderMatrixPortrait(
  x: number,
  y: number,
  size: number,
  config: MixtapeConfig,
  pal: MatrixPalette,
  animate: boolean
): string {
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const cols = 20;
  const pitch = size / cols;

  if (safeUri) {
    const maskDots: string[] = [];
    for (let r = 0; r < cols; r++) {
      for (let c = 0; c < cols; c++) {
        maskDots.push(
          `<rect x="${(x + c * pitch + 0.6).toFixed(1)}" y="${(y + r * pitch + 0.6).toFixed(1)}" width="${(
            pitch - 1.2
          ).toFixed(1)}" height="${(pitch - 1.2).toFixed(1)}" rx="2" fill="#ffffff" />`
        );
      }
    }
    return `<defs>
      <filter id="mxPopFilter" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0.2" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.06 0.45 0.98" />
          <feFuncG type="table" tableValues="0.10 0.34 0.72" />
          <feFuncB type="table" tableValues="0.24 0.94 0.98" />
        </feComponentTransfer>
      </filter>
      <mask id="mxDotMask">${maskDots.join('')}</mask>
    </defs>
    <g>
      <rect x="${x - 6}" y="${y - 6}" width="${size + 12}" height="${size + 12}" rx="12" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.3" />
      <image href="${escapeXml(safeUri)}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" filter="url(#mxPopFilter)" mask="url(#mxDotMask)" />
    </g>`;
  }

  // Vivid multi-hue halftone pixel portrait fallback
  const dots: string[] = [];
  const seed = hashSeed(config.username || 'matrix');
  for (let r = 0; r < cols; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c + 0.5 - cols / 2) / (cols / 2);
      const ny = (r + 0.5 - cols / 2) / (cols / 2);
      const head = Math.hypot(nx / 0.45, (ny + 0.14) / 0.49);
      const shoulders = Math.hypot(nx / 0.9, (ny - 0.92) / 0.55);
      const eyeL = Math.hypot((nx + 0.14) / 0.08, (ny + 0.16) / 0.06) < 1;
      const eyeR = Math.hypot((nx - 0.14) / 0.08, (ny + 0.16) / 0.06) < 1;

      const cx = (x + c * pitch + 0.7).toFixed(1);
      const cy = (y + r * pitch + 0.7).toFixed(1);
      const w = (pitch - 1.4).toFixed(1);

      let fill = pal.surface;
      let op = 0.25;
      if (head < 0.96) {
        if (eyeL || eyeR) {
          fill = pal.accentGreen;
          op = 1;
        } else if (ny < -0.24) {
          fill = nx < 0 ? pal.accent : pal.accentViolet;
          op = 0.88;
        } else {
          const glow = Math.hypot(nx - 0.14, ny + 0.06);
          fill = glow < 0.34 ? pal.accentOrange : pal.accentViolet;
          op = glow < 0.34 ? 0.95 : 0.78;
        }
      } else if (shoulders < 0.96) {
        fill = pal.accent;
        op = 0.72;
      } else if ((hashSeed(`${seed}-${r}-${c}`) % 5) === 0) {
        fill = pal.accentViolet;
        op = 0.25;
      } else {
        continue;
      }

      const cls = animate && (r + c) % 7 === 0 ? ' class="mx-pulse"' : '';
      dots.push(`<rect${cls} x="${cx}" y="${cy}" width="${w}" height="${w}" rx="2" fill="${fill}" fill-opacity="${op}" />`);
    }
  }

  return `<g>
    <rect x="${x - 6}" y="${y - 6}" width="${size + 12}" height="${size + 12}" rx="12" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.3" />
    ${dots.join('\n    ')}
  </g>`;
}

/**
 * 1. Matrix Pop Halftone Hero (matrix-hero.svg)
 */
export function generateMatrixHeroSvg(config: MixtapeConfig): string {
  const pal = getMatrixPalette(config);
  const bioLines = wrapAllLines(
    config.bio || 'Building useful things together and turning ideas into shipped work.',
    46
  );
  const extraBioH = Math.max(0, bioLines.length - 2) * 22;
  const width = 860;
  const height = 368 + extraBioH;
  const pad = 2;

  const fullName = truncate(config.displayName || config.username || 'Developer', 18).toUpperCase();
  const spaceIdx = fullName.indexOf(' ');
  const firstWord = spaceIdx > 0 ? fullName.slice(0, spaceIdx) : fullName;
  const secondWord = spaceIdx > 0 ? fullName.slice(spaceIdx + 1) : '';
  const roleLine = truncate(config.role || 'Software Engineer', 34);

  // Subtle deterministic binary code background field
  const glyphCols: string[] = [];
  for (let i = 0; i < 36; i++) {
    const h = hashSeed(`${config.username}-mxbg-${i}`);
    const gx = 20 + i * 23;
    const gy = 30 + (h % 6) * 54;
    const txt = (h % 2 === 0 ? '01' : '10') + ((h >> 3) % 2 ? '1' : '0');
    glyphCols.push(
      `<text x="${gx}" y="${gy}" font-family="${MONO_STACK}" font-size="10" fill="${pal.codeGlyph}" opacity="0.35">${txt}</text>`
    );
  }

  const chips = [
    { label: truncate(config.location || 'Open Source', 16), color: pal.accentGreen },
    { label: `${config.yearsActive} yrs active`, color: pal.accentViolet },
    { label: `@${truncate(config.username || 'dev', 14)}`, color: pal.accentOrange },
  ];
  let chipX = 296;
  const chipsSvg = chips
    .map((c) => {
      const w = Math.max(88, c.label.length * 6.8 + 26);
      const el = `<g transform="translate(${chipX}, 296)">
        <rect x="0" y="0" width="${w.toFixed(0)}" height="28" rx="6" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <circle cx="13" cy="14" r="3.5" fill="${c.color}" />
        <text x="23" y="18" font-family="${SANS_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkBody}">${escapeXml(
        c.label
      )}</text>
      </g>`;
      chipX += w + 10;
      return el;
    })
    .join('');

  const animCss = config.animateReels
    ? `<style>@keyframes mxPulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } } .mx-pulse { animation: mxPulse 2.4s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Matrix Pop Hero">
  <defs>
    <linearGradient id="mxNameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${pal.accent}" />
      <stop offset="55%" stop-color="${pal.accentViolet}" />
      <stop offset="100%" stop-color="${pal.accentOrange}" />
    </linearGradient>
  </defs>
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.4" />
  ${glyphCols.join('\n  ')}

  <!-- Halftone Pop Portrait -->
  ${renderMatrixPortrait(30, 44, 240, config, pal, config.animateReels)}

  <!-- Top-Right Code Badge -->
  <rect x="774" y="28" width="58" height="44" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.2" />
  <text x="803" y="56" text-anchor="middle" font-family="${MONO_STACK}" font-size="19" font-weight="900" fill="url(#mxNameGrad)">&lt;/&gt;</text>

  <!-- 3D Offset Extruded Wordmark -->
  <text x="299" y="88" font-family="${MONO_STACK}" font-size="38" font-weight="900" letter-spacing="2" fill="${pal.accentViolet}" opacity="0.32">${escapeXml(
    firstWord
  )}</text>
  <text x="296" y="85" font-family="${MONO_STACK}" font-size="38" font-weight="900" letter-spacing="2" fill="${pal.inkPrimary}">${escapeXml(
    firstWord
  )}</text>

  ${
    secondWord
      ? `<text x="299" y="131" font-family="${MONO_STACK}" font-size="38" font-weight="900" letter-spacing="2" fill="${pal.accent}" opacity="0.35">${escapeXml(
          secondWord
        )}</text>
         <text x="296" y="128" font-family="${MONO_STACK}" font-size="38" font-weight="900" letter-spacing="2" fill="url(#mxNameGrad)">${escapeXml(
          secondWord
        )}</text>`
      : ''
  }

  <text x="296" y="${secondWord ? '156' : '116'}" font-family="${SANS_STACK}" font-size="14" font-weight="700" fill="${pal.inkMuted}">${escapeXml(
    roleLine
  )}</text>

  <!-- Framed Quote Box -->
  <rect x="296" y="176" width="534" height="${96 + extraBioH}" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  <text x="316" y="206" font-family="${MONO_STACK}" font-size="18" font-weight="900" fill="${pal.accent}">&#x201C;</text>
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="336" y="${212 + idx * 22}" font-family="${MONO_STACK}" font-size="13" fill="${pal.inkBody}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <text x="808" y="${256 + extraBioH}" text-anchor="end" font-family="${MONO_STACK}" font-size="18" font-weight="900" fill="${pal.accentOrange}">&#x201D;</text>

  <g transform="translate(0, ${extraBioH})">
    ${chipsSvg}
  </g>
</svg>`;
}

/**
 * 2. Matrix KPI Sparkline Cards (matrix-kpis.svg)
 */
export function generateMatrixKpisSvg(config: MixtapeConfig): string {
  const pal = getMatrixPalette(config);
  const width = 860;
  const height = 112;
  const pad = 2;

  const cards = [
    { label: 'Followers', val: formatCompactCount(config.followers), color: pal.accentGreen, bars: [10, 14, 18, 24, 32] },
    { label: 'Repositories', val: formatCompactCount(config.repoCount), color: pal.accentViolet, bars: [12, 16, 20, 26, 30] },
    { label: 'Total Stars', val: formatCompactCount(config.totalStars), color: pal.accentOrange, bars: [8, 15, 21, 27, 34] },
    { label: 'Contributions', val: formatCompactCount(config.totalContributions), color: pal.accent, bars: [14, 19, 25, 29, 34] },
  ];

  const cardW = 198;
  const gap = 14;
  const cardsSvg = cards
    .map((c, idx) => {
      const x = 14 + idx * (cardW + gap);
      const sparkBars = c.bars
        .map((bh, bi) => {
          const bx = 142 + bi * 8;
          const by = 64 - bh;
          return `<rect x="${bx}" y="${by}" width="5.5" height="${bh}" rx="1.5" fill="${c.color}" fill-opacity="${
            0.35 + bi * 0.16
          }" />`;
        })
        .join('');

      return `<g transform="translate(${x}, 14)">
        <rect x="0" y="0" width="${cardW}" height="84" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
        <circle cx="24" cy="34" r="9" fill="${c.color}" fill-opacity="0.16" />
        <circle cx="24" cy="34" r="4" fill="${c.color}" />
        <text x="42" y="38" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        c.val
      )}</text>
        <text x="42" y="59" font-family="${SANS_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${c.label}</text>
        ${sparkBars}
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Matrix KPI Sparklines">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />
  ${cardsSvg}
</svg>`;
}

/**
 * 3. Matrix Featured Repositories (matrix-repos.svg)
 */
export function generateMatrixReposSvg(config: MixtapeConfig): string {
  const pal = getMatrixPalette(config);
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const width = 860;
  const pad = 2;
  const headerH = 54;
  const cardH = 122;
  const gap = 14;
  const cardW = (width - 48 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + 20;

  const badgeColors = [pal.accentGreen, pal.accent, pal.accentViolet, pal.accentOrange];

  const cards = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const iconBg = badgeColors[idx % badgeColors.length];
      const langColor = sanitizeSvgColor(track.languageColor, pal.accent);
      const [d1, d2] = wrapTwoLines(track.description || 'Repository highlight', 38);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
        <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.1" />
        <rect x="16" y="18" width="32" height="32" rx="8" fill="${iconBg}" fill-opacity="0.18" stroke="${iconBg}" stroke-opacity="0.45" stroke-width="1" />
        <text x="32" y="38.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${iconBg}">${escapeXml(
        getLangShortBadge(track.language)
      )}</text>

        <text x="60" y="34" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 22)
      )}</text>
        <text x="${(cardW - 16).toFixed(1)}" y="34" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.accentOrange}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>

        <text x="60" y="54" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d1)}</text>
        ${d2 ? `<text x="60" y="72" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d2)}</text>` : ''}

        <circle cx="66" cy="100" r="4" fill="${escapeXml(langColor)}" />
        <text x="76" y="103.5" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 16)
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Featured Repositories">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="24" y="34" font-family="${SANS_STACK}" font-size="16.5" font-weight="800" fill="${pal.inkPrimary}"><tspan fill="${pal.accentViolet}">★</tspan> Featured Repositories</text>
  ${cards}
</svg>`;
}

/**
 * 4. Matrix Tech Stack Bars (matrix-stack.svg)
 */
export function generateMatrixStackSvg(config: MixtapeConfig): string {
  const pal = getMatrixPalette(config);
  const genres = config.genres.slice(0, 6);
  const width = 860;
  const pad = 2;
  const rowH = 34;
  const height = 74 + genres.length * rowH + 14;
  const barX = 244;
  const barW = 532;

  const rows = genres
    .map((g, idx) => {
      const y = 78 + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(12, Math.round((pct / 100) * barW));
      const color = sanitizeSvgColor(g.color, pal.accent);
      return `<g>
        <rect x="26" y="${y - 14}" width="20" height="20" rx="5" fill="${escapeXml(color)}" fill-opacity="0.2" stroke="${escapeXml(
        color
      )}" stroke-width="1" />
        <text x="36" y="${y - 0.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" fill="${escapeXml(
        color
      )}">${escapeXml(getLangShortBadge(g.name))}</text>
        <text x="58" y="${y}" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 16)
      )}</text>
        <rect x="${barX}" y="${y - 11}" width="${barW}" height="12" rx="6" fill="${pal.barTrack}" />
        <rect x="${barX}" y="${y - 11}" width="${fillW}" height="12" rx="6" fill="${escapeXml(color)}" />
        <text x="${width - 26}" y="${y}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.inkMuted}">${pct}%</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Matrix Tech Stack">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="26" y="36" font-family="${MONO_STACK}" font-size="13.5" font-weight="800" fill="${pal.accent}">&lt;/&gt; <tspan font-family="${SANS_STACK}" font-size="16.5" fill="${pal.inkPrimary}">Tech Stack</tspan></text>
  <line x1="26" y1="50" x2="${width - 26}" y2="50" stroke="${pal.divider}" stroke-width="1" />
  ${rows}
</svg>`;
}

/**
 * 5. Matrix Activity Heatmap (matrix-activity.svg)
 */
export function generateMatrixActivitySvg(config: MixtapeConfig): string {
  const pal = getMatrixPalette(config);
  const width = 860;
  const height = 228;
  const pad = 2;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 16;
  const cellGap = 4;
  const gridStartX = 28;
  const gridStartY = 62;

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-mx-${col}-${row}`);
      const jitter = (seed % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.75 + jitter * 0.45;
        if (score > 0.96) level = 4;
        else if (score > 0.72) level = 3;
        else if (score > 0.45) level = 2;
        else if (score > 0.2) level = 1;
      }
      const cx = gridStartX + col * (cellSize + cellGap);
      const cy = gridStartY + row * (cellSize + cellGap);
      const cls = config.animateReels && level === 4 ? ' class="mx-pulse"' : '';
      cells.push(
        `<rect${cls} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3.5" fill="${pal.heatPalette[level]}" />`
      );
    }
  }

  const statRows = [
    { label: 'CURRENT STREAK', val: `${config.currentStreak} days`, color: pal.accentGreen },
    { label: 'LONGEST STREAK', val: `${config.longestStreak} days`, color: pal.accentViolet },
    { label: 'ANNUAL COMMITS', val: config.totalContributions.toLocaleString(), color: pal.accent },
  ];

  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 48;
      return `<g>
        <rect x="574" y="${ry}" width="258" height="40" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <text x="588" y="${ry + 24}" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkMuted}">${item.label}</text>
        <text x="818" y="${ry + 25.5}" text-anchor="end" font-family="${SANS_STACK}" font-size="17" font-weight="800" fill="${item.color}">${escapeXml(
        item.val
      )}</text>
      </g>`;
    })
    .join('\n  ');

  const legend = pal.heatPalette
    .map((c, idx) => `<rect x="${734 + idx * 13}" y="29" width="10" height="10" rx="2.5" fill="${c}" />`)
    .join('');

  const animCss = config.animateReels
    ? `<style>@keyframes mxPulse { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } } .mx-pulse { animation: mxPulse 2.6s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Matrix Contribution Activity">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="28" y="37" font-family="${SANS_STACK}" font-size="15" font-weight="800" fill="${pal.inkPrimary}">Contribution Matrix</text>
  <text x="726" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">LESS</text>
  ${legend}
  <text x="832" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">MORE</text>
  ${cells.join('\n  ')}
  ${statsSvg}
</svg>`;
}

export interface GeneratedMatrixBundle {
  'matrix-hero.svg': string;
  'matrix-kpis.svg': string;
  'matrix-repos.svg': string;
  'matrix-stack.svg': string;
  'matrix-activity.svg': string;
}

export function generateAllMatrixSvgs(config: MixtapeConfig): GeneratedMatrixBundle {
  return {
    'matrix-hero.svg': generateMatrixHeroSvg(config),
    'matrix-kpis.svg': generateMatrixKpisSvg(config),
    'matrix-repos.svg': generateMatrixReposSvg(config),
    'matrix-stack.svg': generateMatrixStackSvg(config),
    'matrix-activity.svg': generateMatrixActivitySvg(config),
  };
}
