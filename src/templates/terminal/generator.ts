import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  sanitizeSvgColor,
  truncate,
  wrapAllLines,
  wrapTwoLines,
} from '../shared/svgUtils';
import { getTerminalPalette, TerminalPalette } from './palette';

function renderDotMatrixPortrait(
  x: number,
  y: number,
  size: number,
  config: MixtapeConfig,
  pal: TerminalPalette,
  animate: boolean
): string {
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const framePad = 8;
  const cols = 18;
  const pitch = (size - framePad * 2) / cols;

  // Dotted ASCII border frame
  const cornerMarks = [
    `<text x="${x + 2}" y="${y + 10}" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">+</text>`,
    `<text x="${x + size - 8}" y="${y + 10}" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">+</text>`,
    `<text x="${x + 2}" y="${y + size - 2}" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">+</text>`,
    `<text x="${x + size - 8}" y="${y + size - 2}" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}">+</text>`,
  ].join('');

  if (safeUri) {
    // Halftone duotone SVG filter + dotted grid mask
    const maskDots: string[] = [];
    for (let r = 0; r < cols; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = x + framePad + c * pitch + pitch / 2;
        const cy = y + framePad + r * pitch + pitch / 2;
        maskDots.push(
          `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(pitch * 0.42).toFixed(1)}" fill="#ffffff" />`
        );
      }
    }
    return `<defs>
      <filter id="termDuotone" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.06 0.48 0.96" />
          <feFuncG type="table" tableValues="0.08 0.24 0.55" />
          <feFuncB type="table" tableValues="0.16 0.92 0.78" />
        </feComponentTransfer>
      </filter>
      <mask id="termBrailleMask">
        ${maskDots.join('\n        ')}
      </mask>
    </defs>
    <g>
      <rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.2" stroke-dasharray="3 3" />
      <image href="${escapeXml(safeUri)}" x="${x + framePad}" y="${y + framePad}" width="${size - framePad * 2}" height="${size - framePad * 2}" preserveAspectRatio="xMidYMid slice" filter="url(#termDuotone)" mask="url(#termBrailleMask)" />
      ${cornerMarks}
    </g>`;
  }

  // Deterministic halftone ASCII-dot bust portrait fallback
  const dots: string[] = [];
  const seed = hashSeed(config.username || 'terminal');
  for (let r = 0; r < cols; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c + 0.5 - cols / 2) / (cols / 2);
      const ny = (r + 0.5 - cols / 2) / (cols / 2);
      const head = Math.hypot(nx / 0.44, (ny + 0.14) / 0.48);
      const shoulders = Math.hypot(nx / 0.88, (ny - 0.9) / 0.55);
      const eyeL = Math.hypot((nx + 0.14) / 0.09, (ny + 0.16) / 0.07) < 1;
      const eyeR = Math.hypot((nx - 0.14) / 0.09, (ny + 0.16) / 0.07) < 1;
      const cx = (x + framePad + c * pitch + pitch / 2).toFixed(1);
      const cy = (y + framePad + r * pitch + pitch / 2).toFixed(1);

      let radius = 0;
      let fill = pal.duotoneMid;
      let opacity = 0.2;

      if (head < 0.96) {
        if (eyeL || eyeR) {
          radius = pitch * 0.4;
          fill = pal.prompt;
          opacity = 0.95;
        } else if (ny < -0.22) {
          radius = pitch * 0.36;
          fill = pal.duotoneMid;
          opacity = 0.82;
        } else {
          const light = Math.hypot(nx - 0.12, ny + 0.05);
          radius = light < 0.35 ? pitch * 0.42 : pitch * 0.3;
          fill = light < 0.35 ? pal.duotoneBright : pal.promptAccent;
          opacity = light < 0.35 ? 0.94 : 0.7;
        }
      } else if (shoulders < 0.95) {
        radius = pitch * 0.34;
        fill = pal.duotoneMid;
        opacity = 0.72;
      } else if ((hashSeed(`${seed}-${r}-${c}`) % 7) === 0) {
        radius = pitch * 0.16;
        fill = pal.inkMuted;
        opacity = 0.25;
      }

      if (radius > 0) {
        const animCls = animate && (r + c) % 5 === 0 ? ' class="tm-dot"' : '';
        dots.push(
          `<circle${animCls} cx="${cx}" cy="${cy}" r="${radius.toFixed(1)}" fill="${fill}" fill-opacity="${opacity.toFixed(2)}" />`
        );
      }
    }
  }

  return `<g>
    <rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.2" stroke-dasharray="3 3" />
    ${dots.join('\n    ')}
    ${cornerMarks}
  </g>`;
}

/**
 * 1. Terminal Hero Window (terminal-hero.svg)
 */
export function generateTerminalHeroSvg(config: MixtapeConfig): string {
  const pal = getTerminalPalette(config);
  const bioLines = wrapAllLines(config.bio || 'Building open-source software and tools.', 44);
  const extraBioH = Math.max(0, bioLines.length - 2) * 20;
  const width = 860;
  const height = 390 + extraBioH;
  const pad = 2;
  const handle = truncate((config.username || 'developer').toLowerCase(), 14);
  const roleText = truncate(config.role || 'Software Engineer', 28);
  const locText = truncate(config.location || 'Worldwide', 24);
  const chips = config.genres.slice(0, 6);

  const animCss = config.animateReels
    ? `<style>
    @keyframes tmBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0.12; }
    }
    @keyframes tmDotPulse {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .tm-cursor { animation: tmBlink 1.1s steps(1) infinite; }
    .tm-dot { animation: tmDotPulse 2.8s ease-in-out infinite; }
  </style>`
    : '';

  const chipBadges = chips
    .map((g, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const bx = 616 + col * 74;
      const by = 222 + row * 28;
      const color = sanitizeSvgColor(g.color, pal.promptAccent);
      return `<g>
        <rect x="${bx}" y="${by}" width="68" height="22" rx="4" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <circle cx="${bx + 10}" cy="${by + 11}" r="3" fill="${escapeXml(color)}" />
        <text x="${bx + 18}" y="${by + 14.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkBody}">${escapeXml(
        truncate(g.name, 7)
      )}</text>
      </g>`;
    })
    .join('');

  const kpis = [
    { label: 'Followers', val: formatCompactCount(config.followers), color: pal.kpiColors[0] },
    { label: 'Repositories', val: formatCompactCount(config.repoCount), color: pal.kpiColors[1] },
    { label: 'Total Stars', val: formatCompactCount(config.totalStars), color: pal.kpiColors[2] },
    { label: 'Contributions', val: formatCompactCount(config.totalContributions), color: pal.kpiColors[3] },
  ];

  const kpiRow = kpis
    .map((k, idx) => {
      const kx = 26 + idx * 204;
      const ky = 294 + extraBioH;
      return `<g>
        <rect x="${kx}" y="${ky}" width="194" height="72" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.1" />
        <circle cx="${kx + 18}" cy="${ky + 28}" r="5" fill="${k.color}" />
        <text x="${kx + 32}" y="${ky + 32}" font-family="${SANS_STACK}" font-size="20" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        k.val
      )}</text>
        <text x="${kx + 32}" y="${ky + 53}" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${k.label}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Terminal Profile">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.4" />

  <!-- Terminal Window Titlebar -->
  <path d="M${pad} 14 A12 12 0 0 1 14 ${pad} H${width - 14} A12 12 0 0 1 ${width - pad} 14 V38 H${pad} Z" fill="${pal.titleBar}" />
  <line x1="${pad}" y1="38" x2="${width - pad}" y2="38" stroke="${pal.divider}" stroke-width="1" />
  <circle cx="24" cy="20" r="5.5" fill="#ef4444" />
  <circle cx="42" cy="20" r="5.5" fill="#f59e0b" />
  <circle cx="60" cy="20" r="5.5" fill="#22c55e" />
  <text x="84" y="24" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${escapeXml(
    handle
  )} / README.md</text>
  <rect x="784" y="10" width="52" height="20" rx="4" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
  <text x="810" y="23.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkBody}">Raw</text>

  <!-- Left Braille/Halftone Portrait -->
  ${renderDotMatrixPortrait(26, 56, 212, config, pal, config.animateReels)}

  <!-- Center Command Output -->
  <text x="258" y="76" font-family="${MONO_STACK}" font-size="13" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">whoami</tspan></text>
  <text x="258" y="106" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${pal.prompt}">&gt; ${escapeXml(
    truncate(config.displayName, 17)
  )}</text>
  <rect class="tm-cursor" x="${Math.min(590, 290 + truncate(config.displayName, 17).length * 13.5).toFixed(1)}" y="87" width="9" height="21" rx="1.5" fill="${pal.prompt}" />

  <text x="258" y="152" font-family="${MONO_STACK}" font-size="13" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">cat about.md</tspan></text>
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="258" y="${178 + idx * 20}" font-family="${MONO_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <rect class="tm-cursor" x="258" y="${170 + bioLines.length * 20}" width="8" height="14" rx="1" fill="${pal.promptAccent}" />

  <!-- Right Metadata Sidebar -->
  <line x1="600" y1="58" x2="600" y2="${274 + extraBioH}" stroke="${pal.divider}" stroke-width="1" />
  <text x="616" y="74" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.promptAccent}">SYS_INFO</text>
  <text x="616" y="98" font-family="${SANS_STACK}" font-size="12" font-weight="600" fill="${pal.inkBody}">${escapeXml(roleText)}</text>
  <text x="616" y="120" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkMuted}">⌖ ${escapeXml(locText)}</text>
  <text x="616" y="142" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">@ github.com/${escapeXml(handle)}</text>
  <text x="616" y="164" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}"># ${config.yearsActive} yrs coding</text>

  <text x="616" y="206" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.prompt}">Tech I love</text>
  ${chipBadges}

  ${kpiRow}
</svg>`;
}

/**
 * 2. Terminal Stats & Commit Tail (terminal-stats.svg)
 */
export function generateTerminalStatsSvg(config: MixtapeConfig): string {
  const pal = getTerminalPalette(config);
  const width = 860;
  const height = 168;
  const pad = 2;
  const handle = truncate((config.username || 'developer').toLowerCase(), 14);
  const commits = config.recentCommits.slice(0, 3);

  const statRows = [
    { label: 'Commits this year', value: config.totalContributions.toLocaleString(), color: pal.kpiColors[0] },
    { label: 'Pull requests', value: (config.pullRequests ?? 0).toLocaleString(), color: pal.kpiColors[1] },
    { label: 'Open source repos', value: config.repoCount.toLocaleString(), color: pal.kpiColors[2] },
    { label: 'Longest streak', value: `${config.longestStreak} days`, color: pal.kpiColors[3] },
  ];

  const statsSvg = statRows
    .map((s, idx) => {
      const y = 64 + idx * 24;
      return `<text x="28" y="${y}" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${s.color}">${escapeXml(
        s.value
      )}</text>
      <text x="128" y="${y}" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkMuted}">${s.label}</text>`;
    })
    .join('\n  ');

  const commitsSvg = commits
    .map((msg, idx) => {
      const y = 66 + idx * 28;
      const hash = hashSeed(msg).toString(16).slice(0, 7).padStart(7, '0');
      return `<g>
        <text x="418" y="${y}" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.promptAccent}">${hash}</text>
        <text x="484" y="${y}" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.inkBody}">${escapeXml(
        truncate(msg, 44)
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Terminal Stats and Git Log">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <line x1="392" y1="18" x2="392" y2="${height - 18}" stroke="${pal.divider}" stroke-width="1" />

  <text x="28" y="34" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">stats</tspan></text>
  ${statsSvg}

  <text x="418" y="34" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">git log -n 3 --oneline</tspan></text>
  ${commitsSvg}
</svg>`;
}

/**
 * 3. Terminal Projects Directory (terminal-projects.svg)
 */
export function generateTerminalProjectsSvg(config: MixtapeConfig): string {
  const pal = getTerminalPalette(config);
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const width = 860;
  const pad = 2;
  const headerH = 54;
  const cardH = 126;
  const gap = 14;
  const cardW = (width - 48 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + 22;
  const handle = truncate((config.username || 'developer').toLowerCase(), 14);

  const cards = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const color = sanitizeSvgColor(track.languageColor, pal.promptAccent);
      const [d1, d2] = wrapTwoLines(track.description || 'Repository build', 42);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
        <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.1" />
        <text x="16" y="24" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">drwxr-xr-x  ${escapeXml(
        handle
      )}</text>
        <text x="${(cardW - 16).toFixed(1)}" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.kpiColors[2]}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>
        <text x="16" y="48" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${pal.promptAccent}">./${escapeXml(
        truncate(track.name, 26)
      )}</text>
        <text x="16" y="70" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d1)}</text>
        ${d2 ? `<text x="16" y="88" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d2)}</text>` : ''}
        <circle cx="21" cy="108" r="4" fill="${escapeXml(color)}" />
        <text x="32" y="111.5" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 16)
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Terminal Featured Repositories">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="24" y="34" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">ls -la ./projects</tspan></text>
  <text x="${width - 24}" y="34" text-anchor="end" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">total ${featured.length}</text>
  ${cards}
</svg>`;
}

/**
 * 4. Terminal Tech Stack Bars (terminal-stack.svg)
 */
export function generateTerminalStackSvg(config: MixtapeConfig): string {
  const pal = getTerminalPalette(config);
  const genres = config.genres.slice(0, 6);
  const width = 860;
  const pad = 2;
  const rowH = 30;
  const height = 74 + genres.length * rowH + 14;
  const handle = truncate((config.username || 'developer').toLowerCase(), 14);
  const barX = 240;
  const barW = 540;

  const rows = genres
    .map((g, idx) => {
      const y = 76 + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(10, Math.round((pct / 100) * barW));
      const color = sanitizeSvgColor(g.color, pal.promptAccent);

      return `<g>
        <circle cx="32" cy="${y - 4.5}" r="4.5" fill="${escapeXml(color)}" />
        <text x="46" y="${y}" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 16)
      )}</text>
        <rect x="${barX}" y="${y - 11}" width="${barW}" height="12" rx="4" fill="${pal.barTrack}" />
        <rect x="${barX}" y="${y - 11}" width="${fillW}" height="12" rx="4" fill="${escapeXml(color)}" />
        <text x="${width - 26}" y="${y}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.inkMuted}">${pct}%</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Terminal Tech Stack">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="26" y="36" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">tech --stack</tspan></text>
  <line x1="26" y1="50" x2="${width - 26}" y2="50" stroke="${pal.divider}" stroke-width="1" />
  ${rows}
</svg>`;
}

/**
 * 5. Terminal Activity Heatmap (terminal-activity.svg)
 */
export function generateTerminalActivitySvg(config: MixtapeConfig): string {
  const pal = getTerminalPalette(config);
  const width = 860;
  const height = 228;
  const pad = 2;
  const handle = truncate((config.username || 'developer').toLowerCase(), 14);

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
      const seed = hashSeed(`${config.username}-term-${col}-${row}`);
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
      const cls = config.animateReels && level === 4 ? ' class="tm-dot"' : '';
      cells.push(
        `<rect${cls} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3" fill="${pal.heatPalette[level]}" />`
      );
    }
  }

  const statRows = [
    { label: 'CURRENT STREAK', val: `${config.currentStreak} days`, color: pal.prompt },
    { label: 'LONGEST STREAK', val: `${config.longestStreak} days`, color: pal.inkPrimary },
    { label: 'THIS YEAR', val: config.totalContributions.toLocaleString(), color: pal.promptAccent },
  ];

  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 48;
      return `<g>
        <rect x="574" y="${ry}" width="258" height="40" rx="6" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <text x="588" y="${ry + 24}" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkMuted}">${item.label}</text>
        <text x="818" y="${ry + 25.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${item.color}">${escapeXml(
        item.val
      )}</text>
      </g>`;
    })
    .join('\n  ');

  const legend = pal.heatPalette
    .map((c, idx) => `<rect x="${734 + idx * 13}" y="29" width="10" height="10" rx="2" fill="${c}" />`)
    .join('');

  const animCss = config.animateReels
    ? `<style>@keyframes tmDotPulse { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } } .tm-dot { animation: tmDotPulse 2.6s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Terminal Contribution Heatmap">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="28" y="37" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.prompt}">${escapeXml(
    handle
  )}@github:~$ <tspan fill="${pal.inkPrimary}">git log --heatmap</tspan></text>
  <text x="726" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">LESS</text>
  ${legend}
  <text x="832" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">MORE</text>
  ${cells.join('\n  ')}
  ${statsSvg}
</svg>`;
}

export interface GeneratedTerminalBundle {
  'terminal-hero.svg': string;
  'terminal-stats.svg': string;
  'terminal-projects.svg': string;
  'terminal-stack.svg': string;
  'terminal-activity.svg': string;
}

export function generateAllTerminalSvgs(config: MixtapeConfig): GeneratedTerminalBundle {
  return {
    'terminal-hero.svg': generateTerminalHeroSvg(config),
    'terminal-stats.svg': generateTerminalStatsSvg(config),
    'terminal-projects.svg': generateTerminalProjectsSvg(config),
    'terminal-stack.svg': generateTerminalStackSvg(config),
    'terminal-activity.svg': generateTerminalActivitySvg(config),
  };
}
