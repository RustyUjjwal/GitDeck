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

function wrapTwoLines(str: string, maxCharsPerLine: number): [string, string] {
  const clean = (str || '').trim();
  if (clean.length <= maxCharsPerLine) return [clean, ''];
  const splitIdx = clean.lastIndexOf(' ', maxCharsPerLine);
  if (splitIdx > Math.floor(maxCharsPerLine * 0.45)) {
    const line1 = clean.slice(0, splitIdx).trim();
    const rest = clean.slice(splitIdx + 1).trim();
    return [line1, truncate(rest, maxCharsPerLine)];
  }
  return [clean.slice(0, maxCharsPerLine), truncate(clean.slice(maxCharsPerLine), maxCharsPerLine)];
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function formatCompactCount(n: number): string {
  if (n >= 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString();
}

function getLangShortBadge(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: 'TS',
    JavaScript: 'JS',
    Python: 'PY',
    MATLAB: 'ML',
    CSS: 'CS',
    HTML: 'HT',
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
  };
  return map[lang] || (lang || 'CO').slice(0, 2).toUpperCase();
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

/**
 * Generates an animated 2-frame 8x8 symmetric retro pixel-art creature/invader sprite seeded by repo name
 */
function renderPixelInvaderSprite(
  seed: string,
  x: number,
  y: number,
  size: number,
  color: string,
  animate: boolean,
  cardIndex: number
): string {
  const h = hashSeed(seed || 'pixel');
  const pad = 10;
  const grid = 8;
  const cell = (size - pad * 2) / grid;
  const w = (cell - 0.5).toFixed(2);

  const buildFramePixels = (frame: 0 | 1): string[] => {
    const out: string[] = [];
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < 4; c++) {
        const bitIndex = (r * 4 + c) % 28;
        const isCore = r >= 2 && r <= 5 && c >= 1 && c <= 3;
        let on =
          ((h >> bitIndex) & 1) === 1 ||
          (r >= 2 && r <= 5 && c === 3 && ((h >> (r + 3)) & 1) === 1);

        // In Frame 2, animate outer arms/antennae/legs like a classic 2-frame arcade sprite
        if (frame === 1 && !isCore) {
          const shiftedRow = r <= 1 ? (r + 1) % 2 : r >= 6 ? 6 + ((r + 1) % 2) : r;
          const altBit = (shiftedRow * 4 + ((c + 1) % 4)) % 28;
          on = ((h >> altBit) & 1) === 1;
        }

        if (!on) continue;

        const isHighlight = ((h >> ((bitIndex + (frame === 1 ? 8 : 5)) % 28)) & 1) === 1;
        const fillOpacity = isHighlight ? '1' : '0.6';

        const leftX = x + pad + c * cell;
        const rightX = x + pad + (grid - 1 - c) * cell;
        const py = y + pad + r * cell;

        out.push(
          `<rect x="${leftX.toFixed(1)}" y="${py.toFixed(1)}" width="${w}" height="${w}" fill="${escapeXml(
            color
          )}" fill-opacity="${fillOpacity}" />`
        );
        out.push(
          `<rect x="${rightX.toFixed(1)}" y="${py.toFixed(1)}" width="${w}" height="${w}" fill="${escapeXml(
            color
          )}" fill-opacity="${fillOpacity}" />`
        );
      }
    }
    return out;
  };

  const frameA = buildFramePixels(0);
  const frameB = animate ? buildFramePixels(1) : [];
  const delay = `-${(cardIndex * 0.27).toFixed(2)}s`;

  if (!animate) {
    return `<g>
    <rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="${escapeXml(
      color
    )}" fill-opacity="0.16" stroke="${escapeXml(color)}" stroke-opacity="0.28" stroke-width="1" />
    ${frameA.join('\n    ')}
  </g>`;
  }

  return `<g>
    <rect class="px-tile-glow" style="animation-delay:${delay}" x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="${escapeXml(
      color
    )}" fill-opacity="0.16" stroke="${escapeXml(color)}" stroke-opacity="0.32" stroke-width="1.1" />
    <g class="px-sprite-bob" style="animation-delay:${delay}">
      <g class="px-frame-a" style="animation-delay:${delay}">
        ${frameA.join('\n        ')}
      </g>
      <g class="px-frame-b" style="animation-delay:${delay}">
        ${frameB.join('\n        ')}
      </g>
    </g>
  </g>`;
}

function renderPixelPortraitFallback(x: number, y: number, size: number): string {
  const s = size / 12;
  const cells: Array<[number, number, number, number, string]> = [
    [0, 0, 12, 12, '#f5e2a8'],
    [2, 1, 8, 2, '#1f232c'],
    [1, 2, 10, 3, '#1f232c'],
    [3, 3, 6, 5, '#e8c4a0'],
    [2, 4, 1, 3, '#1f232c'],
    [9, 4, 1, 3, '#1f232c'],
    [3, 5, 2, 1, '#262b36'],
    [7, 5, 2, 1, '#262b36'],
    [5, 5, 2, 1, '#b89476'],
    [5, 7, 2, 1, '#c9937a'],
    [2, 8, 8, 4, '#1b1f28'],
    [4, 8, 4, 1, '#3b4252'],
    [1, 10, 10, 2, '#161a22'],
  ];

  return `<g transform="translate(${x}, ${y})">
    ${cells
      .map(
        ([cx, cy, cw, ch, fill]) =>
          `<rect x="${(cx * s).toFixed(1)}" y="${(cy * s).toFixed(1)}" width="${(
            cw * s +
            0.3
          ).toFixed(1)}" height="${(ch * s + 0.3).toFixed(1)}" fill="${fill}" />`
      )
      .join('\n    ')}
  </g>`;
}

interface PixelPalette {
  isLight: boolean;
  wallBase: string;
  wallStripe: string;
  winFrame: string;
  winGlass: string;
  moonFill: string;
  screenTop: string;
  screenBot: string;
  monitorOuter: string;
  monitorInner: string;
  monitorStandA: string;
  monitorStandB: string;
  crtPrompt: string;
  crtLineA: string;
  crtLineB: string;
  ledColor: string;
  heroBorder: string;
  cardBg: string;
  cardBorder: string;
  divider: string;
  accent: string;
  inkPrimary: string;
  inkBody: string;
  inkMuted: string;
  avatarFrame: string;
  avatarInnerBorder: string;
  floorBase: string;
  floorHighlight: string;
  floorLine: string;
  woodMain: string;
  woodDark: string;
  woodLeg: string;
  chairMain: string;
  chairDark: string;
  lampPole: string;
  lampBase: string;
  plaqueBorder: string;
  heatPalette: [string, string, string, string, string];
}

function getPixelPalette(config: MixtapeConfig): PixelPalette {
  if (config.pixelStyleId === 'sunlit-studio') {
    return {
      isLight: true,
      wallBase: '#f7f2e7',
      wallStripe: '#efe7d6',
      winFrame: '#8c6239',
      winGlass: '#8ed3f4',
      moonFill: '#facc15',
      screenTop: '#16241f',
      screenBot: '#0f1b17',
      monitorOuter: '#dcd4c4',
      monitorInner: '#bfb5a2',
      monitorStandA: '#c9bfa9',
      monitorStandB: '#b5aa94',
      crtPrompt: '#e6f5ec',
      crtLineA: '#4ade80',
      crtLineB: '#86efac',
      ledColor: '#16a34a',
      heroBorder: '#cfc5b2',
      cardBg: '#faf7f0',
      cardBorder: '#d6ccba',
      divider: '#e0d7c7',
      accent: '#15803d',
      inkPrimary: '#1c1917',
      inkBody: '#44403c',
      inkMuted: '#78716c',
      avatarFrame: '#292524',
      avatarInnerBorder: '#e7dfd0',
      floorBase: '#c99768',
      floorHighlight: '#d9ac80',
      floorLine: '#ad7c50',
      woodMain: '#b57b4c',
      woodDark: '#8f5d35',
      woodLeg: '#9e683d',
      chairMain: '#5b6778',
      chairDark: '#434d5c',
      lampPole: '#6e7685',
      lampBase: '#4c5463',
      plaqueBorder: '#574a3a',
      heatPalette: ['#e8e1d3', '#bbf7d0', '#4ade80', '#16a34a', '#166534'],
    };
  }
  const isAmber = config.pixelStyleId === 'amber-crt';
  if (isAmber) {
    return {
      isLight: false,
      wallBase: '#201916',
      wallStripe: '#29201c',
      winFrame: '#16110f',
      winGlass: '#36232c',
      moonFill: '#fde4b8',
      screenTop: '#1c140b',
      screenBot: '#140e07',
      monitorOuter: '#54463c',
      monitorInner: '#3b3029',
      monitorStandA: '#453930',
      monitorStandB: '#5c4d42',
      crtPrompt: '#fff0d6',
      crtLineA: '#f0b354',
      crtLineB: '#fcd58d',
      ledColor: '#f0b354',
      heroBorder: '#3d3027',
      cardBg: '#161311',
      cardBorder: '#382f28',
      divider: '#332a23',
      accent: '#e5a54b',
      inkPrimary: '#faf4ec',
      inkBody: '#d9cfc3',
      inkMuted: '#9e9082',
      avatarFrame: '#efe4d4',
      avatarInnerBorder: '#0d1117',
      floorBase: '#3a2518',
      floorHighlight: '#523624',
      floorLine: '#2c1b11',
      woodMain: '#6e482c',
      woodDark: '#4d311d',
      woodLeg: '#593922',
      chairMain: '#2e3545',
      chairDark: '#252b38',
      lampPole: '#3b4354',
      lampBase: '#2c3342',
      plaqueBorder: '#0d1117',
      heatPalette: ['#241e19', '#5c3b14', '#8c5818', '#c47d20', '#f0b354'],
    };
  }
  return {
    isLight: false,
    wallBase: '#171f33',
    wallStripe: '#1d263e',
    winFrame: '#0d1322',
    winGlass: '#0d1b38',
    moonFill: '#fef9c3',
    screenTop: '#0d1724',
    screenBot: '#09111c',
    monitorOuter: '#3a4760',
    monitorInner: '#273145',
    monitorStandA: '#333e54',
    monitorStandB: '#46546e',
    crtPrompt: '#e2e8f0',
    crtLineA: '#4ade80',
    crtLineB: '#86efac',
    ledColor: '#4ade80',
    heroBorder: '#242e45',
    cardBg: '#11151d',
    cardBorder: '#262e3d',
    divider: '#222b3a',
    accent: '#4ade80',
    inkPrimary: '#ffffff',
    inkBody: '#d0d7de',
    inkMuted: '#8b949e',
    avatarFrame: '#e6edf3',
    avatarInnerBorder: '#0d1117',
    floorBase: '#3a2518',
    floorHighlight: '#523624',
    floorLine: '#2c1b11',
    woodMain: '#6e482c',
    woodDark: '#4d311d',
    woodLeg: '#593922',
    chairMain: '#2e3545',
    chairDark: '#252b38',
    lampPole: '#3b4354',
    lampBase: '#2c3342',
    plaqueBorder: '#0d1117',
    heatPalette: ['#1c2330', '#14532d', '#15803d', '#22c55e', '#4ade80'],
  };
}

/**
 * 1. Cozy Pixel Studio Room with Continuously Scrolling Recent Commits Monitor (pixel-hero.svg)
 */
export function generatePixelHeroSvg(config: MixtapeConfig): string {
  const pal = getPixelPalette(config);
  const width = 860;
  const height = 412;
  const pad = 2;

  // Vertical wallpaper stripes
  const stripes: string[] = [];
  for (let x = 0; x < width; x += 28) {
    stripes.push(
      `<rect x="${x}" y="0" width="14" height="316" fill="${pal.wallStripe}" opacity="0.55" />`
    );
  }

  // Shelf books — one pixel book per language in config.genres
  const books = config.genres.slice(0, 6);
  let bookX = 674;
  const booksSvg = books
    .map((g, idx) => {
      const bw = Math.max(12, Math.min(24, Math.round(12 + (g.percent / 100) * 18)));
      const bh = 32 + ((idx * 7) % 14);
      const by = 160 - bh;
      const bx = bookX;
      bookX += bw + 4;
      return `<g>
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${escapeXml(g.color)}" />
      <rect x="${bx + 2}" y="${by + 5}" width="${Math.max(4, bw - 4)}" height="3" fill="#ffffff" opacity="0.32" />
      <rect x="${bx}" y="${by}" width="3" height="${bh}" fill="#000000" opacity="0.18" />
    </g>`;
    })
    .join('\n    ');

  // Build terminal log lines for the continuously scrolling monitor screen
  const rawCommits =
    Array.isArray(config.recentCommits) && config.recentCommits.length > 0
      ? config.recentCommits
      : config.tracks.slice(0, 6).map((t, idx) => {
          const verbs = ['feat', 'fix', 'chore', 'refactor', 'docs', 'perf'];
          return `${t.name}: ${verbs[idx % verbs.length]}: ${t.description || 'update source'}`;
        });

  const terminalLines: Array<{ text: string; isPrompt?: boolean }> = [
    { text: '$ git log --oneline', isPrompt: true },
    ...rawCommits.slice(0, 10).map((c) => ({ text: truncate(c, 34), isPrompt: false })),
  ];

  const lineH = 17;
  const loopHeight = terminalLines.length * lineH;

  // Render TWO identical consecutive stacks so translateY(0 -> -loopHeight) loops seamlessly forever
  const renderLogStack = (offsetY: number) =>
    terminalLines
      .map((line, idx) => {
        const y = offsetY + idx * lineH;
        const fill = line.isPrompt ? pal.crtPrompt : idx % 2 === 1 ? pal.crtLineA : pal.crtLineB;
        return `<text x="328" y="${y}" font-family="${MONO_STACK}" font-size="10.2" font-weight="${
          line.isPrompt ? '700' : '600'
        }" fill="${fill}">${escapeXml(line.text)}</text>`;
      })
      .join('\n      ');

  const scrollDuration = Math.max(10, Math.round(terminalLines.length * 1.75));
  const animCss = config.animateReels
    ? `<style>
    @keyframes pixelCommitScroll {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-${loopHeight}px); }
    }
    @keyframes pixelStarBlink {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    @keyframes pixelSteam {
      0% { transform: translateY(0px); opacity: 0.55; }
      100% { transform: translateY(-9px); opacity: 0; }
    }
    @keyframes pixelTail {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-10deg); }
    }
    .tv-commit-feed { animation: pixelCommitScroll ${scrollDuration}s linear infinite; }
    .win-star { animation: pixelStarBlink 3.2s ease-in-out infinite; }
    .mug-steam { animation: pixelSteam 2.4s ease-out infinite; }
    .cat-tail { transform-origin: 693px 318px; animation: pixelTail 3.6s ease-in-out infinite; }
  </style>`
    : '';

  const plaqueName = truncate((config.displayName || config.username || 'DEVELOPER').toUpperCase(), 18);
  const plaqueW = Math.max(210, plaqueName.length * 14 + 34);
  const plaqueX = Math.round(426 - plaqueW / 2);

  // Subtle CRT scanlines over TV screen
  const scanlines: string[] = [];
  for (let sy = 114; sy < 236; sy += 4) {
    scanlines.push(`<rect x="320" y="${sy}" width="214" height="1" fill="#000000" opacity="0.22" />`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Pixel Studio">
  <defs>
    <clipPath id="pxRoomClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" />
    </clipPath>
    <clipPath id="pxMonitorScreenClip">
      <rect x="321" y="113" width="212" height="122" />
    </clipPath>
    <linearGradient id="pxLampCone" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#f7d969" stop-opacity="${pal.isLight ? '0.14' : '0.26'}" />
      <stop offset="100%" stop-color="#f7d969" stop-opacity="0.02" />
    </linearGradient>
    <linearGradient id="pxScreenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${pal.screenTop}" />
      <stop offset="100%" stop-color="${pal.screenBot}" />
    </linearGradient>
  </defs>
  ${animCss}

  <g clip-path="url(#pxRoomClip)">
    <!-- Striped Wall -->
    <rect x="0" y="0" width="${width}" height="316" fill="${pal.wallBase}" />
    ${stripes.join('\n    ')}

    <!-- Wooden Plank Floor -->
    <rect x="0" y="316" width="${width}" height="96" fill="${pal.floorBase}" />
    <rect x="0" y="316" width="${width}" height="8" fill="${pal.floorHighlight}" />
    <rect x="0" y="344" width="${width}" height="3" fill="${pal.floorLine}" />
    <rect x="0" y="370" width="${width}" height="3" fill="${pal.floorLine}" />
    <rect x="0" y="394" width="${width}" height="3" fill="${pal.floorLine}" />

    <!-- Sky Window (Top Left) -->
    <rect x="34" y="42" width="194" height="156" fill="${pal.winFrame}" />
    <rect x="42" y="50" width="84" height="66" fill="${pal.winGlass}" />
    <rect x="134" y="50" width="86" height="66" fill="${pal.winGlass}" />
    <rect x="42" y="124" width="84" height="66" fill="${pal.winGlass}" />
    <rect x="134" y="124" width="86" height="66" fill="${pal.winGlass}" />
    ${
      pal.isLight
        ? `<!-- Daytime pixel sun & fluffy clouds -->
    <rect x="166" y="64" width="22" height="22" fill="${pal.moonFill}" />
    <rect x="170" y="60" width="14" height="4" fill="#fde047" />
    <rect x="170" y="86" width="14" height="4" fill="#fde047" />
    <rect x="52" y="76" width="38" height="12" fill="#ffffff" opacity="0.92" />
    <rect x="60" y="68" width="22" height="8" fill="#ffffff" opacity="0.92" />
    <rect x="148" y="146" width="44" height="12" fill="#ffffff" opacity="0.88" />
    <rect x="158" y="138" width="24" height="8" fill="#ffffff" opacity="0.88" />
    <rect x="60" y="156" width="34" height="10" fill="#ffffff" opacity="0.82" />`
        : `<!-- Pixel stars & crescent moon -->
    <rect class="win-star" x="64" y="72" width="4" height="4" fill="#ffffff" />
    <rect class="win-star" style="animation-delay:-1.4s" x="80" y="148" width="4" height="4" fill="#e2e8f0" />
    <rect class="win-star" style="animation-delay:-2.1s" x="176" y="156" width="4" height="4" fill="#93c5fd" />
    <rect x="154" y="64" width="4" height="4" fill="#cbd5e1" opacity="0.65" />
    <rect x="166" y="72" width="8" height="22" fill="${pal.moonFill}" />
    <rect x="174" y="86" width="14" height="8" fill="${pal.moonFill}" />
    <rect x="190" y="102" width="4" height="4" fill="#94a3b8" opacity="0.5" />`
    }
    <!-- Windowsill -->
    <rect x="24" y="196" width="214" height="12" fill="${pal.woodMain}" />
    <rect x="24" y="204" width="214" height="4" fill="${pal.woodDark}" />

    <!-- Potted Pixel Plant -->
    <rect x="136" y="288" width="48" height="40" fill="#9c502b" />
    <rect x="130" y="282" width="60" height="10" fill="#b35c32" />
    <rect x="156" y="226" width="8" height="56" fill="#2ea043" />
    <rect x="134" y="238" width="22" height="10" fill="#3fb950" />
    <rect x="128" y="256" width="28" height="10" fill="#2ea043" />
    <rect x="164" y="232" width="26" height="10" fill="#3fb950" />
    <rect x="164" y="252" width="24" height="10" fill="#3fb950" />

    <!-- Framed Nameplate Plaque -->
    <rect x="${plaqueX}" y="38" width="${plaqueW}" height="44" fill="#f3ebd8" stroke="${pal.plaqueBorder}" stroke-width="4" />
    <text x="${plaqueX + plaqueW / 2}" y="68" text-anchor="middle" font-family="${MONO_STACK}" font-size="22" font-weight="800" letter-spacing="2.2" fill="#171b24">${escapeXml(
      plaqueName
    )}</text>

    <!-- Analog Wall Clock (Top Right) -->
    <circle cx="754" cy="60" r="24" fill="#f3ebd8" stroke="${pal.plaqueBorder}" stroke-width="4" />
    <rect x="752" y="42" width="3" height="5" fill="#1e2430" opacity="0.35" />
    <rect x="752" y="73" width="3" height="5" fill="#1e2430" opacity="0.35" />
    <rect x="736" y="59" width="5" height="3" fill="#1e2430" opacity="0.35" />
    <rect x="767" y="59" width="5" height="3" fill="#1e2430" opacity="0.35" />
    <line x1="754" y1="60" x2="770" y2="55" stroke="#1e2430" stroke-width="3" stroke-linecap="square" />
    <line x1="754" y1="60" x2="746" y2="69" stroke="#1e2430" stroke-width="3" stroke-linecap="square" />
    <circle cx="754" cy="60" r="2.5" fill="#0d1117" />

    <!-- Desk Lamp Light Cone -->
    <polygon points="266,140 314,140 348,242 234,242" fill="url(#pxLampCone)" />
    <rect x="266" y="124" width="48" height="18" fill="#f7d969" />
    <rect x="266" y="138" width="48" height="4" fill="#d9b44a" />
    <rect x="286" y="142" width="8" height="98" fill="${pal.lampPole}" />
    <rect x="268" y="236" width="44" height="6" fill="${pal.lampBase}" />

    <!-- Pixel TV / Monitor Housing -->
    <rect x="311" y="103" width="232" height="142" fill="${pal.monitorOuter}" />
    <rect x="315" y="107" width="224" height="134" fill="${pal.monitorInner}" />
    <rect x="321" y="113" width="212" height="122" fill="url(#pxScreenGlow)" />
    <!-- Subtle power LED -->
    <rect x="536" y="186" width="4" height="10" fill="${pal.ledColor}" opacity="0.7" />
    <!-- Monitor Stand -->
    <rect x="406" y="245" width="42" height="12" fill="${pal.monitorStandA}" />
    <rect x="386" y="253" width="82" height="6" fill="${pal.monitorStandB}" />

    <!-- Continuously Scrolling Commit Log on TV Screen -->
    <g clip-path="url(#pxMonitorScreenClip)">
      <g class="tv-commit-feed">
        ${renderLogStack(129)}
        ${renderLogStack(129 + loopHeight)}
      </g>
      ${scanlines.join('\n      ')}
    </g>

    <!-- Wooden Desk -->
    <rect x="248" y="242" width="358" height="18" fill="${pal.woodMain}" />
    <rect x="248" y="256" width="358" height="6" fill="${pal.woodDark}" />
    <rect x="264" y="262" width="12" height="58" fill="${pal.woodLeg}" />
    <rect x="578" y="262" width="12" height="58" fill="${pal.woodLeg}" />

    <!-- White Coffee Mug + Steam -->
    <rect x="528" y="216" width="24" height="26" fill="#e6edf3" />
    <rect x="552" y="222" width="7" height="12" fill="#cbd5e1" />
    <rect class="mug-steam" x="534" y="205" width="4" height="7" fill="${pal.isLight ? '#94a3b8' : '#cbd5e1'}" />
    <rect class="mug-steam" style="animation-delay:-1.1s" x="543" y="202" width="4" height="7" fill="${pal.isLight ? '#94a3b8' : '#cbd5e1'}" />

    <!-- Desk Chair Silhouette -->
    <rect x="472" y="220" width="12" height="50" fill="${pal.chairMain}" />
    <rect x="418" y="270" width="66" height="12" fill="${pal.chairMain}" />
    <rect x="446" y="282" width="12" height="48" fill="${pal.chairDark}" />

    <!-- Upper Language Bookshelf -->
    ${booksSvg}
    <rect x="668" y="160" width="172" height="10" fill="${pal.woodMain}" />
    <rect x="668" y="167" width="172" height="3" fill="${pal.woodDark}" />

    <!-- Lower Trophy Shelf -->
    <g transform="translate(782, 206)">
      ${[0, 20, 40]
        .map(
          (tx) => `<g transform="translate(${tx}, 0)">
        <rect x="0" y="0" width="14" height="12" fill="#facc15" />
        <rect x="4" y="12" width="6" height="5" fill="#eab308" />
        <rect x="2" y="17" width="10" height="4" fill="#ca8a04" />
      </g>`
        )
        .join('')}
    </g>
    <rect x="668" y="227" width="172" height="10" fill="${pal.woodMain}" />
    <rect x="668" y="234" width="172" height="3" fill="${pal.woodDark}" />

    <!-- Sleeping Orange Pixel Cat -->
    <g>
      <rect class="cat-tail" x="668" y="314" width="26" height="8" fill="#d9873b" />
      <rect x="692" y="302" width="62" height="24" fill="#e89c4c" />
      <rect x="738" y="290" width="22" height="22" fill="#e89c4c" />
      <rect x="738" y="284" width="6" height="6" fill="#e89c4c" />
      <rect x="754" y="284" width="6" height="6" fill="#e89c4c" />
      <rect x="743" y="298" width="4" height="3" fill="#2c1c12" />
      <rect x="753" y="298" width="4" height="3" fill="#2c1c12" />
      <rect x="706" y="318" width="16" height="4" fill="#c77930" />
    </g>
  </g>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="none" stroke="${pal.heroBorder}" stroke-width="1.4" />
</svg>`;
}

/**
 * 2. Pixel Studio About Card (> ABOUT) (pixel-about.svg)
 */
export function generatePixelAboutSvg(config: MixtapeConfig): string {
  const pal = getPixelPalette(config);
  const width = 860;
  const height = 166;
  const pad = 2;
  const [bio1, bio2] = wrapTwoLines(config.bio || 'Building open-source software.', 56);

  const metaParts: string[] = [];
  if (config.location.trim()) metaParts.push(config.location.trim());
  if (config.role.trim()) metaParts.push(config.role.trim());
  metaParts.push(`${config.followers.toLocaleString()} followers`);
  metaParts.push(`${config.repoCount.toLocaleString()} repositories`);
  const metaLine = metaParts.join(' · ');

  const avX = 724;
  const avY = 36;
  const avSize = 94;

  const avatarContent = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="${avX}" y="${avY}" width="${avSize}" height="${avSize}" preserveAspectRatio="xMidYMid slice" image-rendering="pixelated" />`
    : renderPixelPortraitFallback(avX, avY, avSize);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="About ${escapeXml(
    config.displayName
  )}">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.3" />

  <text x="30" y="38" font-family="${MONO_STACK}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${pal.accent}">&gt; ABOUT</text>
  <text x="30" y="74" font-family="${SANS_STACK}" font-size="25" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
    truncate(config.displayName, 34)
  )}</text>
  <text x="30" y="102" font-family="${SANS_STACK}" font-size="14" fill="${pal.inkBody}">${escapeXml(bio1)}</text>
  ${
    bio2
      ? `<text x="30" y="121" font-family="${SANS_STACK}" font-size="14" fill="${pal.inkBody}">${escapeXml(
          bio2
        )}</text>`
      : ''
  }
  <text x="30" y="146" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">${escapeXml(
    truncate(metaLine, 84)
  )}</text>

  <!-- Crisp framed square pixel avatar -->
  <rect x="${avX - 4}" y="${avY - 4}" width="${avSize + 8}" height="${avSize + 8}" fill="${pal.avatarFrame}" />
  <rect x="${avX - 1}" y="${avY - 1}" width="${avSize + 2}" height="${avSize + 2}" fill="${pal.avatarInnerBorder}" />
  ${avatarContent}
</svg>`;
}

/**
 * 3. Pixel Studio 4-Column KPI Strip (pixel-stats.svg)
 */
export function generatePixelStatsSvg(config: MixtapeConfig): string {
  const pal = getPixelPalette(config);
  const width = 860;
  const height = 84;
  const pad = 2;

  const stats = [
    { value: formatCompactCount(config.totalContributions), label: 'COMMITS' },
    { value: formatCompactCount(config.pullRequests ?? 0), label: 'PULL REQS' },
    { value: formatCompactCount(config.totalStars), label: 'STARS' },
    { value: `${config.longestStreak}D`, label: 'BEST STREAK' },
  ];

  const innerW = width - pad * 2;
  const colW = innerW / 4;

  const dividersSvg = [1, 2, 3]
    .map((idx) => {
      const dx = pad + idx * colW;
      return `<line x1="${dx}" y1="18" x2="${dx}" y2="${height - 18}" stroke="${pal.divider}" stroke-width="1" />`;
    })
    .join('\n  ');

  const colsSvg = stats
    .map((item, idx) => {
      const cx = pad + idx * colW + colW / 2;
      return `<g>
      <text x="${cx}" y="40" text-anchor="middle" font-family="${MONO_STACK}" font-size="28" font-weight="800" letter-spacing="1.2" fill="${pal.inkPrimary}">${escapeXml(
        item.value
      )}</text>
      <text x="${cx}" y="62" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="600" letter-spacing="1.5" fill="${pal.inkMuted}">${
        item.label
      }</text>
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Developer Stats">
  <rect x="${pad}" y="${pad}" width="${innerW}" height="${height - pad * 2}" rx="12" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.3" />
  ${dividersSvg}
  ${colsSvg}
</svg>`;
}

/**
 * 4. Pixel Studio Projects Grid (> PROJECTS) (pixel-projects.svg)
 */
export function generatePixelProjectsSvg(config: MixtapeConfig): string {
  const pal = getPixelPalette(config);
  const width = 860;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const headerH = 44;
  const cardH = 132;
  const gap = 16;
  const cardW = (width - pad * 2 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + pad * 2;

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = pad + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const color = track.languageColor || '#3b82f6';
      const [desc1, desc2] = wrapTwoLines(track.description || 'Repository project', 34);
      const badge = getLangShortBadge(track.language);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
      <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="12" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.3" />

      <!-- Animated symmetric 8x8 pixel-art sprite -->
      ${renderPixelInvaderSprite(track.name, 16, 20, 74, color, config.animateReels, idx)}

      <text x="108" y="38" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 22)
      )}</text>
      <text x="108" y="59" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkMuted}">${escapeXml(
        desc1
      )}</text>
      ${
        desc2
          ? `<text x="108" y="76" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkMuted}">${escapeXml(
              desc2
            )}</text>`
          : ''
      }

      <!-- Bottom star count & square language icon -->
      <text x="108" y="112" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${pal.accent}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>

      <g transform="translate(${(cardW - 118).toFixed(1)}, 98)">
        <rect x="0" y="0" width="16" height="16" rx="2.5" fill="${escapeXml(color)}" />
        <text x="8" y="11.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" fill="#0b1018">${escapeXml(
          badge
        )}</text>
        <text x="22" y="12.5" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.inkMuted}">${escapeXml(
          truncate(track.language, 12)
        )}</text>
      </g>
    </g>`;
    })
    .join('\n  ');

  const animCss = config.animateReels
    ? `<style>
    @keyframes pxFrameA {
      0%, 49.9% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes pxFrameB {
      0%, 49.9% { opacity: 0; }
      50%, 100% { opacity: 1; }
    }
    @keyframes pxSpriteBob {
      0%, 49.9% { transform: translateY(0px); }
      50%, 100% { transform: translateY(-2.5px); }
    }
    @keyframes pxTilePulse {
      0%, 100% { fill-opacity: 0.14; stroke-opacity: 0.28; }
      50% { fill-opacity: 0.24; stroke-opacity: 0.52; }
    }
    .px-frame-a { animation: pxFrameA 1.1s steps(1) infinite; }
    .px-frame-b { animation: pxFrameB 1.1s steps(1) infinite; }
    .px-sprite-bob { animation: pxSpriteBob 1.1s steps(1) infinite; }
    .px-tile-glow { animation: pxTilePulse 2.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Pixel Studio Projects">
  ${animCss}
  <text x="4" y="24" font-family="${MONO_STACK}" font-size="16" font-weight="800" letter-spacing="2" fill="${pal.accent}">&gt; PROJECTS</text>
  <line x1="142" y1="19" x2="${width - 4}" y2="19" stroke="${pal.divider}" stroke-width="1.5" stroke-dasharray="4 6" />
  ${cardsSvg}
</svg>`;
}

/**
 * 5. Pixel Studio Activity Card (> ACTIVITY) (pixel-activity.svg)
 */
export function generatePixelActivitySvg(config: MixtapeConfig): string {
  const pal = getPixelPalette(config);
  const width = 860;
  const height = 228;
  const pad = 2;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 16;
  const cellGap = 4;
  const gridStartX = 30;
  const gridStartY = 62;
  const palette = pal.heatPalette;

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-pixel-${col}-${row}`);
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
      const isPeak = level === 4;
      const pulseClass = config.animateReels && isPeak ? 'px-cell-glow' : '';
      const delay = isPeak
        ? ` style="animation-delay:-${((col * 0.35 + row * 0.25) % 3).toFixed(2)}s"`
        : '';

      cells.push(
        `<rect class="${pulseClass}"${delay} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="2" fill="${palette[level]}" />`
      );
    }
  }

  const legendSwatches = palette
    .map(
      (color, idx) =>
        `<rect x="${732 + idx * 13}" y="29" width="10" height="10" rx="2" fill="${color}" />`
    )
    .join('');

  const statRows = [
    {
      label: 'CURRENT STREAK',
      value: `${config.currentStreak} ${config.currentStreak === 1 ? 'day' : 'days'}`,
      valueColor: pal.accent,
    },
    {
      label: 'BEST STREAK',
      value: `${config.longestStreak} ${config.longestStreak === 1 ? 'day' : 'days'}`,
      valueColor: pal.inkPrimary,
    },
    {
      label: 'THIS YEAR',
      value: config.totalContributions.toLocaleString(),
      valueColor: pal.inkPrimary,
    },
  ];

  // Grid spans y = 62..198 (136px). Three 40px rows + two 8px gaps = 136px exact alignment.
  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 48;
      return `<g>
      <rect x="574" y="${ry}" width="256" height="40" rx="6" fill="${pal.heatPalette[0]}" fill-opacity="0.55" stroke="${pal.divider}" stroke-width="1" />
      <text x="588" y="${ry + 23.5}" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.2">${item.label}</text>
      <text x="816" y="${ry + 25.5}" text-anchor="end" font-family="${SANS_STACK}" font-size="18" font-weight="800" fill="${item.valueColor}">${escapeXml(
        item.value
      )}</text>
    </g>`;
    })
    .join('\n  ');

  const animCss = config.animateReels
    ? `<style>
    @keyframes pxHeatGlow {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .px-cell-glow { animation: pxHeatGlow 2.8s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Pixel Studio Activity">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.3" />

  <text x="30" y="38" font-family="${MONO_STACK}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${pal.accent}">&gt; ACTIVITY</text>
  <text x="724" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1" fill="${pal.inkMuted}">LESS</text>
  ${legendSwatches}
  <text x="830" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="1" fill="${pal.inkMuted}">MORE</text>

  ${cells.join('\n  ')}

  ${statsSvg}
</svg>`;
}

export interface GeneratedPixelBundle {
  'pixel-hero.svg': string;
  'pixel-about.svg': string;
  'pixel-stats.svg': string;
  'pixel-projects.svg': string;
  'pixel-activity.svg': string;
}

export function generateAllPixelSvgs(config: MixtapeConfig): GeneratedPixelBundle {
  return {
    'pixel-hero.svg': generatePixelHeroSvg(config),
    'pixel-about.svg': generatePixelAboutSvg(config),
    'pixel-stats.svg': generatePixelStatsSvg(config),
    'pixel-projects.svg': generatePixelProjectsSvg(config),
    'pixel-activity.svg': generatePixelActivitySvg(config),
  };
}
