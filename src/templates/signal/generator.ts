import { MixtapeConfig } from '../../types/studio';

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncate(str: string, maxLen: number): string {
  const clean = (str || '').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getLangShortBadge(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: 'TS',
    JavaScript: 'JS',
    Python: 'PY',
    MATLAB: 'ML',
    CSS: 'CS',
    HTML: 'H5',
    Rust: 'RS',
    Go: 'GO',
    Java: 'JV',
    'C++': 'C+',
    C: 'C',
    'C#': 'C#',
    Vue: 'VU',
    Svelte: 'SV',
    Ruby: 'RB',
    PHP: 'PH',
    Swift: 'SW',
    Kotlin: 'KT',
    Shell: 'SH',
    Dart: 'DT',
    Markdown: 'MD',
  };
  return map[lang] || (lang || 'CO').slice(0, 2).toUpperCase();
}

function cleanDomain(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  return trimmed.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

interface SignalPalette {
  bgStart: string;
  bgEnd: string;
  cardBg: string;
  border: string;
  gridLine: string;
  divider: string;
  dividerFaint: string;
  accent: string;
  accentLight: string;
  accentBright: string;
  accentRing: string;
  accentRule: string;
  inkPrimary: string;
  inkSecondary: string;
  inkBody: string;
  inkMuted: string;
  inkSubtle: string;
  dotHighlight: string;
  dotBase: string;
  tintMatrix: string;
  badgeFill: string;
  badgeStroke: string;
  nodeFill: string;
  nodeBg: string;
  barTrack: string;
  energyLevels: [string, string, string, string, string];
  energyHalo: string;
}

function getSignalPalette(config: MixtapeConfig): SignalPalette {
  if (config.signalStyleId === 'daylight-telemetry') {
    return {
      bgStart: '#f4f7fc',
      bgEnd: '#ebf1fa',
      cardBg: '#ffffff',
      border: '#cbd7ea',
      gridLine: '#dce5f5',
      divider: '#d4dfef',
      dividerFaint: '#e2eaf7',
      accent: '#2563eb',
      accentLight: '#3b82f6',
      accentBright: '#1d4ed8',
      accentRing: '#93b4e8',
      accentRule: '#6090e0',
      inkPrimary: '#0f172a',
      inkSecondary: '#1e293b',
      inkBody: '#475569',
      inkMuted: '#64748b',
      inkSubtle: '#7b8ba3',
      dotHighlight: '#2563eb',
      dotBase: '#94a8c9',
      tintMatrix:
        '0.48 0.25 0.12 0 0.08  0.22 0.50 0.18 0 0.10  0.14 0.24 0.62 0 0.15  0 0 0 1 0',
      badgeFill: '#e6effc',
      badgeStroke: '#b2caf2',
      nodeFill: '#3b82f6',
      nodeBg: '#f4f7fc',
      barTrack: '#e2e8f5',
      energyLevels: ['#e5ecf7', '#bfdbfe', '#60a5fa', '#2563eb', '#1e40af'],
      energyHalo: '#3b82f6',
    };
  }
  const isEmerald = config.signalStyleId === 'radar-emerald';
  if (isEmerald) {
    return {
      bgStart: '#06110e',
      bgEnd: '#091b16',
      cardBg: '#071411',
      border: '#193d32',
      gridLine: '#122f26',
      divider: '#1a3f34',
      dividerFaint: '#16342b',
      accent: '#34d399',
      accentLight: '#5eead4',
      accentBright: '#6ee7b7',
      accentRing: '#225949',
      accentRule: '#296e59',
      inkPrimary: '#f2faf7',
      inkSecondary: '#e5f5ef',
      inkBody: '#8eb5a7',
      inkMuted: '#689485',
      inkSubtle: '#547d6f',
      dotHighlight: '#6ee7b7',
      dotBase: '#2d7a62',
      tintMatrix:
        '0.22 0.28 0.16 0 0.02  0.22 0.48 0.28 0 0.08  0.16 0.34 0.32 0 0.05  0 0 0 1 0',
      badgeFill: '#12332a',
      badgeStroke: '#2d7a62',
      nodeFill: '#246652',
      nodeBg: '#091c17',
      barTrack: '#132e26',
      energyLevels: ['#122922', '#1a4235', '#246651', '#2e9e79', '#6ee7b7'],
      energyHalo: '#34d399',
    };
  }
  return {
    bgStart: '#060a16',
    bgEnd: '#091024',
    cardBg: '#070b18',
    border: '#1b2a4a',
    gridLine: '#14203b',
    divider: '#1c2c52',
    dividerFaint: '#182545',
    accent: '#4c82f7',
    accentLight: '#60a5fa',
    accentBright: '#93c5fd',
    accentRing: '#263f73',
    accentRule: '#2c4987',
    inkPrimary: '#ffffff',
    inkSecondary: '#f1f5f9',
    inkBody: '#8b9cc2',
    inkMuted: '#6b7da6',
    inkSubtle: '#5e729e',
    dotHighlight: '#93c5fd',
    dotBase: '#3b5998',
    tintMatrix:
      '0.32 0.26 0.14 0 0.03  0.22 0.36 0.24 0 0.05  0.18 0.32 0.56 0 0.12  0 0 0 1 0',
    badgeFill: '#18284a',
    badgeStroke: '#3b5ea8',
    nodeFill: '#3b5ea8',
    nodeBg: '#0a1329',
    barTrack: '#17233f',
    energyLevels: ['#16213d', '#203361', '#2e4e94', '#4c82f7', '#7aa8ff'],
    energyHalo: '#60a5fa',
  };
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const clean = (text || '').trim().replace(/\s+/g, ' ');
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else if (!current) {
      lines.push(truncate(word, maxChars));
      if (lines.length >= maxLines) return lines;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) {
        lines[maxLines - 1] = truncate(`${lines[maxLines - 1]} ${word}`, maxChars);
        return lines;
      }
      current = word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

function computeActiveDays(config: MixtapeConfig): number {
  return Math.min(
    365,
    Math.max(
      config.currentStreak,
      config.weeklyBars.reduce(
        (acc, w) => acc + Math.min(7, w > 0 ? Math.max(1, Math.round(w / 2)) : 0),
        0
      )
    )
  );
}

/**
 * Generates a procedural dot-matrix halftone portrait fallback when no avatar photo is uploaded
 */
function renderDotMatrixFallback(
  x: number,
  y: number,
  size: number,
  pal: SignalPalette
): string {
  const cols = 30;
  const rows = 30;
  const step = size / cols;
  const dots: string[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c - cols / 2) / (cols / 2); // -1..1
      const ny = (r - rows / 2) / (rows / 2); // -1..1
      const distHead = Math.hypot(nx / 0.42, (ny + 0.16) / 0.48);
      const distShoulder = Math.hypot(nx / 0.88, (ny - 0.88) / 0.56);
      const isSilhouette = distHead < 1 || distShoulder < 1;
      const isHighlight = Math.hypot(nx - 0.12, ny + 0.22) < 0.25;

      const dotX = (x + c * step + step / 2).toFixed(1);
      const dotY = (y + r * step + step / 2).toFixed(1);

      if (!isSilhouette) {
        const edgeFade = Math.max(0.08, 0.46 - Math.hypot(nx, ny) * 0.28);
        dots.push(
          `<circle cx="${dotX}" cy="${dotY}" r="1.25" fill="${pal.accentRing}" opacity="${edgeFade.toFixed(2)}" />`
        );
      } else {
        const radius = isHighlight ? '1.5' : '1.1';
        const fill = isHighlight ? pal.dotHighlight : pal.dotBase;
        const op = isHighlight ? '0.88' : '0.62';
        dots.push(`<circle cx="${dotX}" cy="${dotY}" r="${radius}" fill="${fill}" opacity="${op}" />`);
      }
    }
  }

  return dots.join('\n      ');
}

/**
 * 1. Living Identity Blueprint Hero Card (signal-hero.svg)
 */
export function generateSignalHeroSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 436;
  const pad = 2;

  // Faint blueprint grid lines
  const gridLines: string[] = [];
  for (let gx = 32; gx < width; gx += 32) {
    gridLines.push(
      `<line x1="${gx}" y1="0" x2="${gx}" y2="${height}" stroke="${pal.gridLine}" stroke-width="0.7" opacity="0.55" />`
    );
  }
  for (let gy = 32; gy < height; gy += 32) {
    gridLines.push(
      `<line x1="0" y1="${gy}" x2="${width}" y2="${gy}" stroke="${pal.gridLine}" stroke-width="0.7" opacity="0.55" />`
    );
  }

  const px = 528;
  const py = 62;
  const pSize = 250;
  const pcx = px + pSize / 2;
  const pcy = py + pSize / 2;

  const portraitContent = config.avatarDataUri
    ? `<g clip-path="url(#sigPortraitClip)">
        <image href="${escapeXml(
          config.avatarDataUri
        )}" x="${px}" y="${py}" width="${pSize}" height="${pSize}" preserveAspectRatio="xMidYMid slice" filter="url(#sigBlueTint)" opacity="0.88" />
        <!-- Halftone dot-matrix grid overlay -->
        <rect x="${px}" y="${py}" width="${pSize}" height="${pSize}" fill="url(#sigHalftoneGrid)" />
      </g>`
    : `<g clip-path="url(#sigPortraitClip)">
        <rect x="${px}" y="${py}" width="${pSize}" height="${pSize}" fill="${pal.nodeBg}" fill-opacity="0.75" />
        ${renderDotMatrixFallback(px, py, pSize, pal)}
      </g>`;

  const animCss = config.animateReels
    ? `<style>
    @keyframes sigScanSweep {
      0%, 100% { transform: translateY(0px); opacity: 0.35; }
      50% { transform: translateY(${pSize - 24}px); opacity: 0.9; }
    }
    @keyframes sigRingSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes sigDotBlink {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 1; }
    }
    .sig-scan { animation: sigScanSweep 6.4s ease-in-out infinite; }
    .sig-ring-cw { transform-origin: ${pcx}px ${pcy}px; animation: sigRingSpin 48s linear infinite; }
    .sig-ring-ccw { transform-origin: ${pcx}px ${pcy}px; animation: sigRingSpin 68s linear infinite reverse; }
    .sig-kpi-dot { animation: sigDotBlink 3s ease-in-out infinite; }
  </style>`
    : '';

  const bioLines = wrapLines(
    config.bio || 'Building thoughtful software, open tools, and durable systems.',
    58,
    2
  );
  const bioSvg = bioLines
    .map(
      (line, idx) =>
        `<text x="32" y="${216 + idx * 19}" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n    ');

  const focusChips = config.genres.slice(0, 3);
  let chipCursorX = 86;
  const focusChipsSvg = focusChips
    .map((g) => {
      const label = truncate(g.name, 14);
      const chipW = Math.max(54, Math.min(118, label.length * 6.8 + 20));
      if (chipCursorX + chipW > 492) return '';
      const x = chipCursorX;
      chipCursorX += chipW + 8;
      return `<g transform="translate(${x.toFixed(1)}, 264)">
        <rect x="0" y="0" width="${chipW.toFixed(1)}" height="22" rx="6" fill="${pal.badgeFill}" stroke="${pal.badgeStroke}" stroke-width="1" />
        <text x="${(chipW / 2).toFixed(1)}" y="14.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.accentBright}">${escapeXml(
        label
      )}</text>
      </g>`;
    })
    .filter(Boolean)
    .join('\n    ');

  const stats = [
    { label: 'REPOSITORIES', value: config.repoCount.toLocaleString() },
    { label: 'STARS', value: config.totalStars.toLocaleString() },
    { label: 'CONTRIBUTIONS', value: config.totalContributions.toLocaleString() },
    { label: 'FOLLOWERS', value: config.followers.toLocaleString() },
  ];

  const colW = (width - 64) / 4;
  const kpiSvg = stats
    .map((s, idx) => {
      const x = 32 + idx * colW;
      const dotX = x + colW - 22;
      const delay = config.animateReels ? ` style="animation-delay:-${(idx * 0.7).toFixed(1)}s"` : '';
      return `<g>
      <text x="${x.toFixed(1)}" y="370" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="${pal.inkMuted}">${s.label}</text>
      <circle class="sig-kpi-dot"${delay} cx="${dotX.toFixed(1)}" cy="366.5" r="2.8" fill="${pal.accent}" />
      <text x="${x.toFixed(1)}" y="402" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        s.value
      )}</text>
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Living Identity">
  <defs>
    <linearGradient id="sigBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgStart}" />
      <stop offset="100%" stop-color="${pal.bgEnd}" />
    </linearGradient>
    <clipPath id="sigOuterClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" />
    </clipPath>
    <clipPath id="sigPortraitClip">
      <rect x="${px}" y="${py}" width="${pSize}" height="${pSize}" rx="12" />
    </clipPath>
    <pattern id="sigHalftoneGrid" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="${pal.bgStart}" fill-opacity="0.45" />
      <circle cx="3.5" cy="3.5" r="2.3" fill="none" stroke="${pal.bgStart}" stroke-width="2.1" />
    </pattern>
    <filter id="sigBlueTint">
      <feColorMatrix type="matrix" values="${pal.tintMatrix}" />
    </filter>
    <linearGradient id="sigScanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${pal.accentLight}" stop-opacity="0" />
      <stop offset="20%" stop-color="${pal.accentLight}" stop-opacity="0.85" />
      <stop offset="80%" stop-color="${pal.accentLight}" stop-opacity="0.85" />
      <stop offset="100%" stop-color="${pal.accentLight}" stop-opacity="0" />
    </linearGradient>
  </defs>
  ${animCss}

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="url(#sigBg)" stroke="${pal.border}" stroke-width="1.4" />

  <g clip-path="url(#sigOuterClip)">
    ${gridLines.join('\n    ')}

    <!-- Top header labels -->
    <text x="32" y="38" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" letter-spacing="2.2" fill="${pal.inkMuted}">SIGNAL / LIVING IDENTITY</text>
    <text x="${width - 32}" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="600" fill="${pal.inkBody}">@${escapeXml(
      truncate(config.username || 'username', 20)
    )}</text>

    <!-- Left identity title, role, location, bio & focus chips -->
    <text x="32" y="118" font-family="${SANS_STACK}" font-size="34" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
      truncate(config.displayName, 22)
    )}</text>
    <text x="32" y="148" font-family="${MONO_STACK}" font-size="12.5" font-weight="600" fill="${pal.accentBright}">${escapeXml(
      truncate(config.role || 'Developer', 38)
    )}</text>
    <circle cx="36" cy="168.5" r="2.8" fill="${pal.accent}" />
    <text x="46" y="172" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkSubtle}">${escapeXml(
      truncate(config.location || 'Worldwide', 38)
    )}</text>
    <line x1="32" y1="192" x2="164" y2="192" stroke="${pal.accentRule}" stroke-width="1.3" />
    ${bioSvg}
    ${
      focusChipsSvg
        ? `<text x="32" y="279" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${pal.inkMuted}">FOCUS</text>
    ${focusChipsSvg}`
        : ''
    }

    <!-- Rotating concentric orbital blueprint rings behind portrait -->
    <circle class="sig-ring-cw" cx="${pcx}" cy="${pcy}" r="144" fill="none" stroke="${pal.accentRing}" stroke-width="1.1" stroke-dasharray="28 14 8 14" />
    <circle class="sig-ring-ccw" cx="${pcx}" cy="${pcy}" r="134" fill="none" stroke="${pal.accent}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="60 30" />

    <!-- Dot-matrix / halftone portrait -->
    ${portraitContent}

    <!-- Horizontal animated blueprint scanner line -->
    <g class="sig-scan">
      <rect x="${px - 10}" y="${py + 12}" width="${pSize + 20}" height="2" fill="url(#sigScanGrad)" />
    </g>

    <!-- Bottom divider + 4 KPI columns -->
    <line x1="32" y1="340" x2="${width - 32}" y2="340" stroke="${pal.dividerFaint}" stroke-width="1" />
    ${kpiSvg}
  </g>
</svg>`;
}

/**
 * 2. Current Focus — Ideas Taking Shape (signal-focus.svg)
 */
export function generateSignalFocusSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 278;
  const pad = 2;
  const focusLangs = config.genres.slice(0, 3);
  while (focusLangs.length < 3) {
    focusLangs.push({ name: 'Open Source', percent: 10, color: pal.accentLight });
  }

  const colW = (width - 64 - 48) / 3;
  const colsSvg = focusLangs
    .map((g, idx) => {
      const x = 32 + idx * (colW + 24);
      const num = String(idx + 1).padStart(2, '0');
      const status = idx === 0 ? 'Current focus' : 'In the build queue';
      return `<g transform="translate(${x.toFixed(1)}, 114)">
      <text x="0" y="28" font-family="${MONO_STACK}" font-size="28" font-weight="700" fill="${pal.accent}">${num}</text>
      <line x1="0" y1="48" x2="${(colW - 12).toFixed(1)}" y2="48" stroke="${pal.divider}" stroke-width="1" />
      <text x="0" y="82" font-family="${MONO_STACK}" font-size="14.5" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
        truncate(g.name, 18)
      )}</text>
      <text x="0" y="106" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">${status}</text>
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Current Focus — Ideas taking shape">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">CURRENT FOCUS</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Ideas taking shape</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${colsSvg}
</svg>`;
}

/**
 * 3. Technology Spectrum — The Tools Behind the Work (signal-spectrum.svg)
 */
export function generateSignalSpectrumSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const pad = 2;
  const langs = config.genres.slice(0, 8);
  const cols = 4;
  const rows = Math.max(1, Math.ceil(langs.length / cols));
  const rowH = 104;
  const startY = 122;
  const height = startY + rows * rowH + 22;
  const gapX = 24;
  const tileW = (width - 64 - gapX * (cols - 1)) / cols;

  const tilesSvg = langs
    .map((g, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = 32 + col * (tileW + gapX);
      const y = startY + row * rowH;
      const badge = getLangShortBadge(g.name);
      const pct = Math.max(1, Math.min(100, g.percent));
      const barW = tileW - 16;
      const fillW = Math.max(6, Math.round((pct / 100) * barW));

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
      <rect x="0" y="0" width="24" height="24" rx="5" fill="${escapeXml(g.color)}" fill-opacity="0.22" stroke="${escapeXml(
        g.color
      )}" stroke-opacity="0.55" stroke-width="1" />
      <text x="12" y="15.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${escapeXml(
        g.color
      )}">${escapeXml(badge)}</text>
      <text x="0" y="45" font-family="${MONO_STACK}" font-size="13" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
        truncate(g.name, 14)
      )}</text>
      <text x="0" y="63" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${pct}% of public code</text>
      <rect x="0" y="76" width="${barW.toFixed(1)}" height="2.4" rx="1.2" fill="${pal.barTrack}" />
      <rect x="0" y="76" width="${fillW}" height="2.4" rx="1.2" fill="${escapeXml(g.color)}" />
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Technology Spectrum — The tools behind the work">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">TECHNOLOGY SPECTRUM</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">The tools behind the work</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${tilesSvg}
</svg>`;
}

/**
 * 4. Project Constellation — A Universe of Work (signal-constellation.svg)
 */
export function generateSignalConstellationSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 390;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);

  const positions = [
    { cx: 430, cy: 196, r: 48, ringR: 60 }, // Center primary repo
    { cx: 168, cy: 172, r: 28, ringR: 38 }, // Left satellite
    { cx: 688, cy: 152, r: 28, ringR: 38 }, // Top-right satellite
    { cx: 648, cy: 288, r: 28, ringR: 38 }, // Bottom-right satellite
  ];

  const animCss = config.animateReels
    ? `<style>
    @keyframes constSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .const-ring { animation: constSpin 40s linear infinite; }
  </style>`
    : '';

  const arcsSvg = featured
    .slice(1)
    .map((_, i) => {
      const p0 = positions[0];
      const p = positions[i + 1];
      const mx = (p0.cx + p.cx) / 2;
      const my = (p0.cy + p.cy) / 2 - (i === 2 ? -18 : 16);
      return `<path d="M ${p0.cx} ${p0.cy} Q ${mx} ${my} ${p.cx} ${p.cy}" fill="none" stroke="${pal.accentRing}" stroke-width="1.2" stroke-dasharray="3 7" />`;
    })
    .join('\n  ');

  const nodesSvg = featured
    .map((track, idx) => {
      const pos = positions[idx];
      const color = track.languageColor || pal.accent;
      const badge = getLangShortBadge(track.language);
      const labelY = pos.cy + pos.ringR + 18;
      const metaY = labelY + 16;

      return `<g>
      <circle class="const-ring" style="transform-origin:${pos.cx}px ${pos.cy}px" cx="${pos.cx}" cy="${pos.cy}" r="${pos.ringR}" fill="none" stroke="${pal.accentRing}" stroke-width="1" stroke-dasharray="8 6" />
      <circle cx="${pos.cx}" cy="${pos.cy}" r="${pos.r}" fill="${escapeXml(color)}" fill-opacity="0.16" stroke="${escapeXml(
        color
      )}" stroke-opacity="0.58" stroke-width="1.3" />
      <rect x="${pos.cx - 12}" y="${pos.cy - 12}" width="24" height="24" rx="5" fill="${escapeXml(color)}" />
      <text x="${pos.cx}" y="${pos.cy + 4}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${pal.cardBg}">${escapeXml(
        badge
      )}</text>
      <text x="${pos.cx}" y="${labelY}" text-anchor="middle" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 20)
      )}</text>
      <text x="${pos.cx}" y="${metaY}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 12)
      )} · ${track.stars.toLocaleString()} stars</text>
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Project Constellation — A universe of work">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">PROJECT CONSTELLATION</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">A universe of work</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${arcsSvg}
  ${nodesSvg}
</svg>`;
}

/**
 * 5. Project Launch Sequence — Where the Work Went Next (signal-sequence.svg)
 */
export function generateSignalSequenceSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 396;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);
  const lineY = 228;
  const startX = 114;
  const endX = width - 114;
  const stepX = featured.length > 1 ? (endX - startX) / (featured.length - 1) : 0;
  const year = new Date().getFullYear();

  const animCss = config.animateReels
    ? `<style>
    @keyframes seqPulseMove {
      0% { transform: translateX(0px); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateX(${endX - startX}px); opacity: 0; }
    }
    .seq-traveler { animation: seqPulseMove 5.5s linear infinite; }
  </style>`
    : '';

  const stopsSvg = featured
    .map((track, idx) => {
      const cx = startX + idx * stepX;
      const above = idx % 2 === 0;
      const color = track.languageColor || pal.accent;
      const badge = getLangShortBadge(track.language);
      const stepLabel = `${String(idx + 1).padStart(2, '0')} / ${year}`;
      const r = idx === 0 ? 22 : 18;

      const textBlock = above
        ? `<text x="${cx.toFixed(1)}" y="142" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">${stepLabel}</text>
      <text x="${cx.toFixed(1)}" y="162" text-anchor="middle" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 16)
      )}</text>
      <text x="${cx.toFixed(1)}" y="179" text-anchor="middle" font-family="${SANS_STACK}" font-size="10.5" fill="${pal.inkBody}">${escapeXml(
        truncate(track.description || 'Featured repository', 26)
      )}</text>
      <text x="${cx.toFixed(1)}" y="195" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.accent}">${escapeXml(
        truncate(track.language, 11)
      )} · ${track.stars.toLocaleString()} stars</text>`
        : `<text x="${cx.toFixed(1)}" y="270" text-anchor="middle" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
            truncate(track.name, 16)
          )}</text>
      <text x="${cx.toFixed(1)}" y="287" text-anchor="middle" font-family="${SANS_STACK}" font-size="10.5" fill="${pal.inkBody}">${escapeXml(
        truncate(track.description || 'Featured repository', 26)
      )}</text>
      <text x="${cx.toFixed(1)}" y="303" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.accent}">${escapeXml(
        truncate(track.language, 11)
      )} · ${track.stars.toLocaleString()} stars</text>
      <text x="${cx.toFixed(1)}" y="319" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">${stepLabel}</text>`;

      return `<g>
      <circle cx="${cx.toFixed(1)}" cy="${lineY}" r="${r}" fill="${pal.nodeBg}" stroke="${escapeXml(
        color
      )}" stroke-width="1.5" stroke-dasharray="6 4" />
      <rect x="${(cx - 10).toFixed(1)}" y="${lineY - 10}" width="20" height="20" rx="4" fill="${escapeXml(
        color
      )}" />
      <text x="${cx.toFixed(1)}" y="${lineY + 3.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${pal.cardBg}">${escapeXml(
        badge
      )}</text>
      ${textBlock}
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Project Launch Sequence — Where the work went next">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">PROJECT LAUNCH SEQUENCE</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Where the work went next</text>

  <!-- Sequence rail -->
  <line x1="68" y1="${lineY}" x2="${width - 68}" y2="${lineY}" stroke="${pal.accentRing}" stroke-width="1.5" stroke-dasharray="6 8" />
  ${
    config.animateReels
      ? `<circle class="seq-traveler" cx="${startX}" cy="${lineY}" r="4" fill="${pal.accentLight}" />`
      : ''
  }

  ${stopsSvg}

  <line x1="32" y1="348" x2="${width - 32}" y2="348" stroke="${pal.dividerFaint}" stroke-width="1" stroke-dasharray="2 10" />
  <text x="32" y="372" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkBody}">${featured.length} featured repositories · follow the line from first signal to latest motion</text>
</svg>`;
}

/**
 * 6. Shipped Signals — Built, Shipped, Shared (signal-projects.svg)
 */
export function generateSignalProjectsSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 316;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);
  const count = Math.max(1, featured.length);
  const gap = 14;
  const tileW = (width - 64 - gap * (count - 1)) / count;
  const tileH = 172;
  const descMaxChars = count >= 4 ? 25 : count === 3 ? 34 : 52;
  const nameMaxChars = count >= 4 ? 17 : count === 3 ? 23 : 32;

  const cardsSvg = featured
    .map((track, idx) => {
      const x = 32 + idx * (tileW + gap);
      const y = 116;
      const color = track.languageColor || pal.accent;
      const badge = getLangShortBadge(track.language);
      const num = String(idx + 1).padStart(2, '0');
      const descLines = wrapLines(
        track.description || 'Featured open-source repository.',
        descMaxChars,
        3
      );

      const descSvg = descLines
        .map(
          (line, lineIdx) =>
            `<text x="14" y="${78 + lineIdx * 16}" font-family="${SANS_STACK}" font-size="10.5" fill="${pal.inkBody}">${escapeXml(
              line
            )}</text>`
        )
        .join('\n      ');

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
      <rect x="0" y="0" width="${tileW.toFixed(1)}" height="${tileH}" rx="10" fill="${pal.nodeBg}" stroke="${pal.divider}" stroke-width="1.1" />
      <rect x="14" y="0" width="${(tileW - 28).toFixed(1)}" height="2.4" rx="1.2" fill="${escapeXml(color)}" fill-opacity="0.85" />
      <text x="14" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${pal.inkMuted}">${num}</text>
      <rect x="${(tileW - 36).toFixed(1)}" y="11" width="22" height="22" rx="5" fill="${escapeXml(color)}" fill-opacity="0.2" stroke="${escapeXml(color)}" stroke-opacity="0.55" stroke-width="1" />
      <text x="${(tileW - 25).toFixed(1)}" y="25.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${escapeXml(color)}">${escapeXml(badge)}</text>
      <text x="14" y="56" font-family="${MONO_STACK}" font-size="13" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, nameMaxChars)
      )}</text>
      ${descSvg}
      <line x1="14" y1="138" x2="${(tileW - 14).toFixed(1)}" y2="138" stroke="${pal.dividerFaint}" stroke-width="1" />
      <circle cx="19" cy="154.5" r="3.2" fill="${escapeXml(color)}" />
      <text x="28" y="158" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 11)
      )}</text>
      <text x="${(tileW - 14).toFixed(1)}" y="158" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.accentBright}">★ ${track.stars.toLocaleString()}</text>
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Shipped Signals — Built, shipped, shared">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">SHIPPED SIGNALS</text>
  <text x="${width - 32}" y="40" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="${pal.accent}">${featured.length} FEATURED REPOS</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Built, shipped, shared</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${cardsSvg}
</svg>`;
}

/**
 * 7. Profile Signal — Momentum, Made Visible (signal-momentum.svg)
 */
export function generateSignalMomentumSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 310;
  const pad = 2;

  const metrics = [
    { value: config.repoCount.toLocaleString(), label: 'REPOSITORIES' },
    { value: config.totalStars.toLocaleString(), label: 'STARS' },
    { value: config.totalContributions.toLocaleString(), label: 'CONTRIBUTIONS' },
    { value: config.followers.toLocaleString(), label: 'FOLLOWERS' },
  ];

  const colW = (width - 64) / 4;

  const animCss = config.animateReels
    ? `<style>
    @keyframes momPulse {
      0%, 100% { fill-opacity: 0.25; stroke-opacity: 0.55; }
      50% { fill-opacity: 0.6; stroke-opacity: 1; }
    }
    .mom-node { animation: momPulse 3s ease-in-out infinite; }
  </style>`
    : '';

  const colsSvg = metrics
    .map((m, idx) => {
      const x = 32 + idx * colW;
      const delay = config.animateReels ? ` style="animation-delay:-${(idx * 0.65).toFixed(2)}s"` : '';
      return `<g transform="translate(${x.toFixed(1)}, 148)">
      <text x="0" y="28" font-family="${MONO_STACK}" font-size="23" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        m.value
      )}</text>
      <text x="0" y="52" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${pal.inkMuted}">${m.label}</text>
      <circle class="mom-node"${delay} cx="10" cy="96" r="8" fill="${pal.nodeFill}" fill-opacity="0.35" stroke="${pal.accentLight}" stroke-width="1.2" />
      <line x1="28" y1="96" x2="${(colW - 36).toFixed(1)}" y2="96" stroke="${pal.accentRing}" stroke-width="1.2" stroke-dasharray="6 10" />
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Profile Signal — Momentum, made visible">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">PROFILE SIGNAL</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Momentum, made visible</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${colsSvg}
</svg>`;
}

/**
 * 8. Contribution Energy — Every Day Leaves a Trace (signal-energy.svg)
 */
export function generateSignalEnergySvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 342;
  const pad = 2;
  const activeDays = computeActiveDays(config);

  const weeks = config.weeklyBars.length === 52 ? config.weeklyBars : Array(52).fill(1);
  const maxWeek = Math.max(1, ...weeks);

  const startX = 40;
  const startY = 128;
  const stepX = 15.1;
  const stepY = 20;

  const dots: string[] = [];
  for (let col = 0; col < 52; col++) {
    const weekVal = weeks[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-sig-${col}-${row}`);
      const jitter = (seed % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + jitter * 0.45;
        if (score > 0.96) level = 4;
        else if (score > 0.74) level = 3;
        else if (score > 0.48) level = 2;
        else if (score > 0.22) level = 1;
      }

      const cx = (startX + col * stepX).toFixed(1);
      const cy = (startY + row * stepY).toFixed(1);
      const r = level === 4 ? '5.4' : level === 3 ? '3.8' : level === 2 ? '2.8' : level === 1 ? '2.2' : '1.7';
      const fill = pal.energyLevels[level];

      const twinkle = config.animateReels && level >= 3 ? ' en-star' : '';
      const delay =
        config.animateReels && level >= 3
          ? ` style="animation-delay:-${((col * 0.27 + row * 0.4) % 4).toFixed(2)}s"`
          : '';

      if (level === 4) {
        dots.push(
          `<circle cx="${cx}" cy="${cy}" r="9.5" fill="${pal.energyHalo}" opacity="0.18" />`
        );
      }
      dots.push(`<circle class="${twinkle}"${delay} cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />`);
    }
  }

  const animCss = config.animateReels
    ? `<style>
    @keyframes enTwinkle {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .en-star { animation: enTwinkle 3.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Contribution Energy — Every day leaves a trace">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">CONTRIBUTION ENERGY</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Every day leaves a trace</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />

  ${dots.join('\n  ')}

  <rect x="86" y="280" width="66" height="2.4" rx="1.2" fill="${pal.accent}" />
  <text x="32" y="314" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkBody}">${config.totalContributions.toLocaleString()} contributions · brighter stars mark busier days</text>
  <text x="${width - 32}" y="314" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.accentBright}">${config.currentStreak}d current streak · ${activeDays} active days</text>
</svg>`;
}

/**
 * 9. Open Channel — Build the Next Chapter (signal-channel.svg)
 */
export function generateSignalChannelSvg(config: MixtapeConfig): string {
  const pal = getSignalPalette(config);
  const width = 860;
  const height = 264;
  const pad = 2;
  const domain = cleanDomain(config.website) || `github.com/${config.username || 'username'}`;

  const rcx = 716;
  const rcy = 180;
  const outerR = 62;
  const sweepR = 59;
  const sweepEndX = (rcx + sweepR * Math.cos(-Math.PI / 6)).toFixed(1);
  const sweepEndY = (rcy + sweepR * Math.sin(-Math.PI / 6)).toFixed(1);

  const ticksSvg = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 * Math.PI) / 180;
    const isMajor = idx % 3 === 0;
    const r1 = isMajor ? outerR - 6 : outerR - 3.5;
    const x1 = (rcx + r1 * Math.cos(angle)).toFixed(1);
    const y1 = (rcy + r1 * Math.sin(angle)).toFixed(1);
    const x2 = (rcx + outerR * Math.cos(angle)).toFixed(1);
    const y2 = (rcy + outerR * Math.sin(angle)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${
      isMajor ? pal.accentLight : pal.accentRing
    }" stroke-opacity="${isMajor ? '0.78' : '0.75'}" stroke-width="${isMajor ? '1.3' : '1'}" />`;
  }).join('\n    ');

  const thirdChannel = config.email.trim()
    ? {
        badge: '@',
        label: 'EMAIL',
        value: truncate(config.email.trim(), 34),
      }
    : config.twitter.trim()
      ? {
          badge: 'X',
          label: 'X / TWITTER',
          value: `@${truncate(config.twitter.trim().replace(/^@+/, ''), 30)}`,
        }
      : config.linkedin.trim()
        ? {
            badge: 'IN',
            label: 'LINKEDIN',
            value: truncate(cleanDomain(config.linkedin.trim()), 34),
          }
        : {
            badge: 'TX',
            label: 'BEACON',
            value: `${truncate(config.location.trim() || 'Worldwide', 20)} · Accepting signals`,
          };

  const animCss = config.animateReels
    ? `<style>
    @keyframes chOrbitSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes chSweepSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes chCorePulse {
      0% { transform: scale(0.65); opacity: 0.85; }
      75% { transform: scale(2.45); opacity: 0; }
      100% { transform: scale(2.45); opacity: 0; }
    }
    @keyframes chBlipPing {
      0%, 100% { opacity: 0.3; }
      45% { opacity: 1; }
    }
    .ch-orbit { transform-origin: ${rcx}px ${rcy}px; animation: chOrbitSpin 34s linear infinite reverse; }
    .ch-sweep { transform-origin: ${rcx}px ${rcy}px; animation: chSweepSpin 7.2s linear infinite; }
    .ch-pulse { transform-origin: ${rcx}px ${rcy}px; animation: chCorePulse 3.2s ease-out infinite; }
    .ch-blip { animation: chBlipPing 3.6s ease-in-out infinite; }
    .ch-live-dot { animation: chBlipPing 2.4s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Open Channel — Build the next chapter">
  <defs>
    <radialGradient id="chScopeGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0.22" />
      <stop offset="68%" stop-color="${pal.badgeFill}" stop-opacity="0.48" />
      <stop offset="100%" stop-color="${pal.nodeBg}" stop-opacity="0.92" />
    </radialGradient>
    <linearGradient id="chSweepGrad" x1="${rcx}" y1="${rcy - sweepR}" x2="${sweepEndX}" y2="${sweepEndY}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0" />
      <stop offset="100%" stop-color="${pal.accentLight}" stop-opacity="0.34" />
    </linearGradient>
    <clipPath id="chScopeClip">
      <circle cx="${rcx}" cy="${rcy}" r="${outerR - 1}" />
    </clipPath>
  </defs>
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="18" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${pal.inkMuted}">OPEN CHANNEL</text>
  <rect x="${width - 148}" y="25" width="116" height="22" rx="11" fill="${pal.badgeFill}" fill-opacity="0.7" stroke="${pal.badgeStroke}" stroke-width="1" />
  <circle class="ch-live-dot" cx="${width - 134}" cy="36" r="3" fill="${pal.accent}" />
  <text x="${width - 124}" y="39.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${pal.accentBright}">SIGNAL LIVE</text>
  <text x="32" y="72" font-family="${MONO_STACK}" font-size="20" font-weight="600" fill="${pal.inkSecondary}">Build the next chapter</text>
  <line x1="32" y1="96" x2="${width - 32}" y2="96" stroke="${pal.divider}" stroke-width="1" stroke-dasharray="4 10" />

  <!-- Subtle channel subtitle -->
  <text x="36" y="122" font-family="${SANS_STACK}" font-size="11.5" fill="${pal.inkBody}">Working with people who care about craft, context, and shipping the useful version.</text>

  <!-- GitHub channel row -->
  <g transform="translate(36, 142)">
    <circle cx="11" cy="11" r="10.5" fill="${pal.badgeFill}" stroke="${pal.accent}" stroke-width="1.1" />
    <text x="11" y="14.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${pal.accentBright}">GH</text>
    <text x="38" y="15" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${pal.inkMuted}">GITHUB</text>
    <text x="148" y="15" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkPrimary}">@${escapeXml(
      truncate(config.username || 'username', 26)
    )}</text>
  </g>

  <!-- Website channel row -->
  <g transform="translate(36, 180)">
    <rect x="0.5" y="0.5" width="21" height="21" rx="6" fill="${pal.badgeFill}" stroke="${pal.badgeStroke}" stroke-width="1.1" />
    <path d="M8 14L14 8M9.5 8H14V12.5" fill="none" stroke="${pal.accentBright}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
    <text x="38" y="15" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${pal.inkMuted}">WEBSITE</text>
    <text x="148" y="15" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
      truncate(domain, 34)
    )}</text>
  </g>

  <!-- Third direct channel / beacon row -->
  <g transform="translate(36, 218)">
    <rect x="0.5" y="0.5" width="21" height="21" rx="6" fill="${pal.badgeFill}" stroke="${pal.badgeStroke}" stroke-width="1.1" />
    <text x="11" y="14.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${pal.accentBright}">${escapeXml(
      thirdChannel.badge
    )}</text>
    <text x="38" y="15" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${pal.inkMuted}">${escapeXml(
      thirdChannel.label
    )}</text>
    <text x="148" y="15" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
      thirdChannel.value
    )}</text>
  </g>

  <!-- Right live radar scanner & signal transmission beacon -->
  <g>
    <circle cx="${rcx}" cy="${rcy}" r="${outerR}" fill="url(#chScopeGlow)" stroke="${pal.accentRule}" stroke-width="1.4" />
    <g clip-path="url(#chScopeClip)">
      <!-- Orthogonal blueprint crosshairs -->
      <line x1="${rcx - outerR + 6}" y1="${rcy}" x2="${rcx + outerR - 6}" y2="${rcy}" stroke="${pal.accentRing}" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 5" />
      <line x1="${rcx}" y1="${rcy - outerR + 6}" x2="${rcx}" y2="${rcy + outerR - 6}" stroke="${pal.accentRing}" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 5" />

      <!-- Concentric range rings -->
      <circle cx="${rcx}" cy="${rcy}" r="46" fill="none" stroke="${pal.accentRing}" stroke-opacity="0.65" stroke-width="0.95" />
      <circle cx="${rcx}" cy="${rcy}" r="30" fill="none" stroke="${pal.accentRing}" stroke-opacity="0.6" stroke-width="0.9" stroke-dasharray="4 4" />
      <circle cx="${rcx}" cy="${rcy}" r="15" fill="none" stroke="${pal.accent}" stroke-opacity="0.35" stroke-width="0.9" />

      <!-- Rotating radar sweep cone & scan beam -->
      <g class="ch-sweep">
        <path d="M ${rcx} ${rcy} L ${rcx} ${rcy - sweepR} A ${sweepR} ${sweepR} 0 0 1 ${sweepEndX} ${sweepEndY} Z" fill="url(#chSweepGrad)" />
        <line x1="${rcx}" y1="${rcy}" x2="${sweepEndX}" y2="${sweepEndY}" stroke="${pal.accentBright}" stroke-opacity="0.88" stroke-width="1.35" stroke-linecap="round" />
      </g>

      <!-- Counter-rotating orbital track with satellite nodes -->
      <g class="ch-orbit">
        <circle cx="${rcx}" cy="${rcy}" r="46" fill="none" stroke="${pal.accent}" stroke-opacity="0.52" stroke-width="1.1" stroke-dasharray="18 12 4 12" />
        <circle cx="${rcx}" cy="${rcy - 46}" r="5.5" fill="${pal.accent}" fill-opacity="0.22" />
        <circle cx="${rcx}" cy="${rcy - 46}" r="2.5" fill="${pal.accentBright}" />
        <circle cx="${rcx}" cy="${rcy + 46}" r="2.1" fill="${pal.accentLight}" />
      </g>

      <!-- Detected signal target blips -->
      <g class="ch-blip">
        <circle cx="${rcx + 25}" cy="${rcy - 25}" r="6" fill="${pal.accentLight}" fill-opacity="0.22" />
        <circle cx="${rcx + 25}" cy="${rcy - 25}" r="2.4" fill="${pal.accentBright}" />
      </g>
      <g class="ch-blip"${config.animateReels ? ' style="animation-delay:-1.3s"' : ''}>
        <circle cx="${rcx - 27}" cy="${rcy - 14}" r="5.2" fill="${pal.accent}" fill-opacity="0.2" />
        <circle cx="${rcx - 27}" cy="${rcy - 14}" r="2.1" fill="${pal.accentLight}" />
      </g>
      <g class="ch-blip"${config.animateReels ? ' style="animation-delay:-2.5s"' : ''}>
        <circle cx="${rcx + 16}" cy="${rcy + 24}" r="5" fill="${pal.accent}" fill-opacity="0.18" />
        <circle cx="${rcx + 16}" cy="${rcy + 24}" r="2" fill="${pal.accentBright}" />
      </g>

      <!-- Central pulsing transmission core -->
      ${
        config.animateReels
          ? `<circle class="ch-pulse" cx="${rcx}" cy="${rcy}" r="12" fill="none" stroke="${pal.accentLight}" stroke-width="1.2" />`
          : `<circle cx="${rcx}" cy="${rcy}" r="20" fill="none" stroke="${pal.accentLight}" stroke-opacity="0.35" stroke-width="1.1" />`
      }
      <circle cx="${rcx}" cy="${rcy}" r="9.5" fill="${pal.cardBg}" stroke="${pal.accentBright}" stroke-width="1.35" />
      <circle cx="${rcx}" cy="${rcy}" r="3.6" fill="${pal.accentBright}" />
    </g>

    <!-- Perimeter degree tick marks -->
    ${ticksSvg}
  </g>
</svg>`;
}

export interface GeneratedSignalBundle {
  'signal-hero.svg': string;
  'signal-focus.svg': string;
  'signal-spectrum.svg': string;
  'signal-constellation.svg': string;
  'signal-sequence.svg': string;
  'signal-projects.svg': string;
  'signal-momentum.svg': string;
  'signal-energy.svg': string;
  'signal-channel.svg': string;
}

export function generateAllSignalSvgs(config: MixtapeConfig): GeneratedSignalBundle {
  return {
    'signal-hero.svg': generateSignalHeroSvg(config),
    'signal-focus.svg': generateSignalFocusSvg(config),
    'signal-spectrum.svg': generateSignalSpectrumSvg(config),
    'signal-constellation.svg': generateSignalConstellationSvg(config),
    'signal-sequence.svg': generateSignalSequenceSvg(config),
    'signal-projects.svg': generateSignalProjectsSvg(config),
    'signal-momentum.svg': generateSignalMomentumSvg(config),
    'signal-energy.svg': generateSignalEnergySvg(config),
    'signal-channel.svg': generateSignalChannelSvg(config),
  };
}
