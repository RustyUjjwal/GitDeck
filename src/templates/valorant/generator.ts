import { resolveValorantRank } from '../../config/presets';
import { MixtapeConfig, TrackItem, ValorantRankMeta } from '../../types/studio';

const DISPLAY_STACK =
  "'Barlow Condensed', 'DIN Condensed', 'Arial Narrow', 'Impact', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const VALORANT_CUSTOM_FONT_FAMILY = 'ValorantCustom';

export function buildValorantFontFaceCss(config: MixtapeConfig): string {
  const uri = config.valorantFontDataUri?.trim();
  if (!uri) return '';
  const name = (config.valorantFontName || '').toLowerCase();
  let format = 'truetype';
  if (name.endsWith('.woff2') || uri.startsWith('data:font/woff2')) {
    format = 'woff2';
  } else if (name.endsWith('.woff') || uri.startsWith('data:font/woff')) {
    format = 'woff';
  } else if (
    name.endsWith('.otf') ||
    uri.startsWith('data:font/otf') ||
    uri.includes('opentype')
  ) {
    format = 'opentype';
  }
  return `
    @font-face {
      font-family: '${VALORANT_CUSTOM_FONT_FAMILY}';
      src: url("${uri}") format("${format}");
      font-weight: 100 900;
      font-style: normal;
    }`;
}

function getValorantTypography(config: MixtapeConfig) {
  const fontFaceCss = buildValorantFontFaceCss(config);
  const hasFont = Boolean(fontFaceCss);
  const applyAll = hasFont && config.valorantFontScope === 'all';
  return {
    hasFont,
    display: hasFont ? `'${VALORANT_CUSTOM_FONT_FAMILY}', ${DISPLAY_STACK}` : DISPLAY_STACK,
    headerTitle: applyAll ? `'${VALORANT_CUSTOM_FONT_FAMILY}', ${MONO_STACK}` : MONO_STACK,
    label: applyAll ? `'${VALORANT_CUSTOM_FONT_FAMILY}', ${SANS_STACK}` : SANS_STACK,
    sans: SANS_STACK,
    mono: MONO_STACK,
    styleBlock(extraCss = ''): string {
      const combined = `${fontFaceCss}${extraCss}`.trim();
      return combined ? `<style>\n${combined}\n  </style>` : '';
    },
  };
}

export interface GeneratedValorantBundle {
  'valorant-hero.svg': string;
  'valorant-agent.svg': string;
  'valorant-missions.svg': string;
  'valorant-loadout.svg': string;
  'valorant-career.svg': string;
}

interface ValorantPalette {
  isLight: boolean;
  isRankEdition: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  gridLine: string;
  watermark: string;
  crimson: string;
  crimsonDim: string;
  crimsonInk: string;
  radianite: string;
  radianiteDim: string;
  radianiteInk: string;
  gold: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
  keycapBg: string;
  keycapInk: string;
}

function getPalette(config: MixtapeConfig, rank: ValorantRankMeta): ValorantPalette {
  if (config.valorantStyleId === 'rank-edition') {
    const darkInkOnPrimary = rank.id !== 'immortal';
    return {
      isLight: false,
      isRankEdition: true,
      bg: rank.bg,
      surface: rank.surface,
      surfaceAlt: rank.surfaceAlt,
      border: rank.border,
      borderStrong: rank.borderStrong,
      gridLine: rank.gridLine,
      watermark: rank.watermark,
      crimson: rank.primary,
      crimsonDim: rank.primaryDim,
      crimsonInk: darkInkOnPrimary ? '#0f1419' : '#ffffff',
      radianite: rank.secondary,
      radianiteDim: rank.secondaryDim,
      radianiteInk: '#0f1419',
      gold: rank.gold,
      ink: rank.ink,
      inkMuted: rank.inkMuted,
      inkSubtle: rank.inkSubtle,
      barTrack: rank.barTrack,
      heat: rank.heat,
      keycapBg: rank.ink,
      keycapInk: rank.bg,
    };
  }
  const isLight = config.valorantStyleId === 'radianite-light';
  if (isLight) {
    return {
      isLight: true,
      isRankEdition: false,
      bg: '#ece8e1',
      surface: '#e3ded5',
      surfaceAlt: '#dbd5ca',
      border: '#bfb7aa',
      borderStrong: '#0f1923',
      gridLine: '#d6cfc3',
      watermark: '#dfd9ce',
      crimson: '#ff4655',
      crimsonDim: '#e13444',
      crimsonInk: '#ffffff',
      radianite: '#0f8b7d',
      radianiteDim: '#0b685d',
      radianiteInk: '#ffffff',
      gold: '#c27b14',
      ink: '#0f1923',
      inkMuted: '#3e4a56',
      inkSubtle: '#68737e',
      barTrack: '#d1cabd',
      heat: ['#dcd6ca', '#f6b8bd', '#f47b85', '#ff4655', '#0f8b7d'],
      keycapBg: '#0f1923',
      keycapInk: '#ece8e1',
    };
  }
  return {
    isLight: false,
    isRankEdition: false,
    bg: '#0f1923',
    surface: '#152230',
    surfaceAlt: '#1b2b3b',
    border: '#25374a',
    borderStrong: '#364f69',
    gridLine: '#172534',
    watermark: '#162433',
    crimson: '#ff4655',
    crimsonDim: '#c73240',
    crimsonInk: '#ffffff',
    radianite: '#2ee8c2',
    radianiteDim: '#199d84',
    radianiteInk: '#0f1923',
    gold: '#f5c451',
    ink: '#ece8e1',
    inkMuted: '#9db0c4',
    inkSubtle: '#60768c',
    barTrack: '#1c2c3c',
    heat: ['#162433', '#4b2330', '#9c2d3c', '#ff4655', '#2ee8c2'],
    keycapBg: '#ece8e1',
    keycapInk: '#0f1923',
  };
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncate(str: string, max: number): string {
  if (!str) return '';
  return str.length > max ? `${str.slice(0, max - 1).trimEnd()}…` : str;
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = (text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(truncate(current, maxChars));
  }
  return lines.slice(0, maxLines);
}

function chamferPoly(x: number, y: number, w: number, h: number, c: number): string {
  return [
    `${x + c},${y}`,
    `${x + w},${y}`,
    `${x + w},${y + h - c}`,
    `${x + w - c},${y + h}`,
    `${x},${y + h}`,
    `${x},${y + c}`,
  ].join(' ');
}

function renderCrosshair(x: number, y: number, color: string, size = 4): string {
  return `<g stroke="${color}" stroke-width="1" opacity="0.75">
    <line x1="${x - size}" y1="${y}" x2="${x + size}" y2="${y}" />
    <line x1="${x}" y1="${y - size}" x2="${x}" y2="${y + size}" />
  </g>`;
}

function renderValorantVMark(x: number, y: number, color: string, scale = 1): string {
  return `<g transform="translate(${x}, ${y}) scale(${scale})" fill="${color}">
    <polygon points="0,2 9,14 4.2,14 0,8.2" />
    <polygon points="18,2 10.6,12 13.8,12 18,6.5" />
    <polygon points="5.5,2 11.4,10.2 14.5,10.2 8.8,2" opacity="0.88" />
  </g>`;
}

function renderRoleEmblem(index: number, x: number, y: number, color: string): string {
  const role = index % 4;
  if (role === 0) {
    // Duelist — 4-point kinetic spark
    return `<g transform="translate(${x}, ${y})" fill="${color}">
      <polygon points="9,0 11.4,6.6 18,9 11.4,11.4 9,18 6.6,11.4 0,9 6.6,6.6" />
      <rect x="7.5" y="7.5" width="3" height="3" fill="#0f1923" transform="rotate(45 9 9)" />
    </g>`;
  }
  if (role === 1) {
    // Initiator — tactical radar burst
    return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.6">
      <polygon points="9,1 16,5 16,13 9,17 2,13 2,5" />
      <polygon points="9,4.5 13,9 9,13.5 5,9" fill="${color}" stroke="none" />
    </g>`;
  }
  if (role === 2) {
    // Controller — double split chevron / orbital ring
    return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.7">
      <circle cx="9" cy="9" r="6.8" stroke-dasharray="14 4" />
      <circle cx="9" cy="9" r="2.6" fill="${color}" stroke="none" />
      <line x1="9" y1="0" x2="9" y2="3.2" />
      <line x1="9" y1="14.8" x2="9" y2="18" />
    </g>`;
  }
  // Sentinel — tactical shield
  return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.6">
    <polygon points="9,1 16,4 15,12.5 9,17 3,12.5 2,4" />
    <line x1="9" y1="4.5" x2="9" y2="13.5" />
    <line x1="5.2" y1="8.8" x2="12.8" y2="8.8" />
  </g>`;
}

const ROLE_NAMES = ['DUELIST', 'INITIATOR', 'CONTROLLER', 'SENTINEL'];

function renderAgentPortraitFallback(
  x: number,
  y: number,
  w: number,
  h: number,
  initials: string,
  p: ValorantPalette,
  displayFont = DISPLAY_STACK
): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.isLight ? '#162432' : '#0b131c'}" />
    <line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y}" stroke="${p.crimson}" stroke-width="1.2" opacity="0.28" />
    <line x1="${x + 12}" y1="${y + h}" x2="${x + w}" y2="${y + 12}" stroke="${p.radianite}" stroke-width="0.9" opacity="0.22" />
    <polygon points="${cx},${cy - 34} ${cx + 28},${cy - 14} ${cx + 22},${cy + 26} ${cx},${cy + 36} ${cx - 22},${cy + 26} ${cx - 28},${cy - 14}" fill="none" stroke="${p.crimson}" stroke-width="1.8" />
    <polygon points="${cx},${cy - 26} ${cx + 20},${cy - 10} ${cx + 15},${cy + 19} ${cx},${cy + 27} ${cx - 15},${cy + 19} ${cx - 20},${cy - 10}" fill="${p.crimson}" fill-opacity="0.14" stroke="${p.radianite}" stroke-width="1" opacity="0.7" />
    <text x="${cx}" y="${cy + 9}" text-anchor="middle" font-family="${displayFont}" font-size="28" font-weight="900" letter-spacing="2" fill="#ece8e1">${escapeXml(initials)}</text>
  </g>`;
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'AG').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return (parts[0] || 'AG').slice(0, 2).toUpperCase();
}

function renderRankEmblem(rank: ValorantRankMeta, x: number, y: number, scale = 1): string {
  const c1 = rank.primary;
  const c2 = rank.secondary;
  const c3 = rank.primaryDim;
  let body = '';

  switch (rank.id) {
    case 'iron':
      body = `
        <polygon points="24,4 42,14 42,36 24,46 6,36 6,14" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,11 35,18 35,32 24,39 13,32 13,18" fill="${c3}" opacity="0.9" />
        <line x1="17" y1="21" x2="31" y2="21" stroke="${c2}" stroke-width="2.2" />
        <line x1="17" y1="26" x2="31" y2="26" stroke="${c2}" stroke-width="2.2" />
        <line x1="17" y1="31" x2="31" y2="31" stroke="${c2}" stroke-width="2.2" />`;
      break;
    case 'bronze':
      body = `
        <polygon points="24,3 44,18 37,43 24,48 11,43 4,18" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,10 37,20 32,38 24,42 16,38 11,20" fill="${c1}" opacity="0.88" />
        <polyline points="15,24 24,17 33,24" fill="none" stroke="${c2}" stroke-width="2.2" />
        <polyline points="16,31 24,24 32,31" fill="none" stroke="${c2}" stroke-width="2.2" />`;
      break;
    case 'silver':
      body = `
        <polygon points="24,2 44,14 40,38 24,49 8,38 4,14" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,9 38,18 35,35 24,43 13,35 10,18" fill="${c1}" opacity="0.85" />
        <polygon points="24,14 31,25 24,36 17,25" fill="${c2}" />`;
      break;
    case 'gold':
      body = `
        <polygon points="24,2 45,16 39,40 24,49 9,40 3,16" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,8 39,19 34,37 24,43 14,37 9,19" fill="${c1}" opacity="0.9" />
        <polygon points="15,21 20,16 24,21 28,16 33,21 31,32 17,32" fill="${c2}" />`;
      break;
    case 'platinum':
      body = `
        <polygon points="24,2 46,24 24,49 2,24" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,9 39,24 24,42 9,24" fill="${c1}" opacity="0.88" />
        <polygon points="24,15 32,24 24,35 16,24" fill="${c2}" />
        <line x1="24" y1="2" x2="24" y2="49" stroke="${c2}" stroke-width="1" opacity="0.65" />`;
      break;
    case 'diamond':
      body = `
        <polygon points="24,2 46,20 38,44 24,50 10,44 2,20" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,8 39,22 24,43 9,22" fill="${c1}" opacity="0.9" />
        <polygon points="24,14 32,23 24,35 16,23" fill="${c2}" />
        <line x1="9" y1="22" x2="39" y2="22" stroke="${c2}" stroke-width="1.2" opacity="0.7" />`;
      break;
    case 'ascendant':
      body = `
        <polygon points="24,2 46,16 42,40 24,50 6,40 2,16" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,8 39,22 34,39 24,44 14,39 9,22" fill="${c1}" opacity="0.88" />
        <polygon points="24,13 28,22 36,24 28,27 24,37 20,27 12,24 20,22" fill="${c2}" />`;
      break;
    case 'immortal':
      body = `
        <polygon points="10,4 19,14 24,5 29,14 38,4 44,24 36,43 24,50 12,43 4,24" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="1.8" />
        <polygon points="24,12 37,24 31,39 24,44 17,39 11,24" fill="${c1}" opacity="0.92" />
        <polygon points="24,18 30,26 24,36 18,26" fill="${c2}" />`;
      break;
    case 'radiant':
      body = `
        <polygon points="24,1 31,11 44,9 39,21 47,30 35,36 34,47 24,42 14,47 13,36 1,30 9,21 4,9 17,11" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="1.6" />
        <polygon points="24,8 37,22 32,39 24,44 16,39 11,22" fill="${c1}" opacity="0.92" />
        <polygon points="24,14 28,22 35,25 28,28 24,36 20,28 13,25 20,22" fill="${c2}" />`;
      break;
  }

  return `<g transform="translate(${x}, ${y}) scale(${scale})">${body}</g>`;
}

function renderTacticalGrid(w: number, h: number, color: string): string {
  const lines: string[] = [];
  for (let x = 40; x < w; x += 40) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="0.75" />`);
  }
  for (let y = 40; y < h; y += 40) {
    lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-width="0.75" />`);
  }
  return `<g opacity="0.65">${lines.join('')}</g>`;
}

export function generateValorantHeroSvg(config: MixtapeConfig): string {
  const rank = resolveValorantRank(config);
  const p = getPalette(config, rank);
  const typo = getValorantTypography(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'AGENT').toUpperCase();
  const username = (config.username.trim() || 'agent').toUpperCase();
  const role = (config.role.trim() || 'DUELIST').toUpperCase();
  const location = (config.location.trim() || 'EARTH-01').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Tactical software engineer deploying high-precision builds.',
    54,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const abilities = (
    config.genres.length > 0
      ? config.genres.slice(0, 4)
      : [
          { name: 'TypeScript', percent: 50, color: p.crimson },
          { name: 'Python', percent: 25, color: p.radianite },
          { name: 'Rust', percent: 15, color: p.gold },
          { name: 'Shell', percent: 10, color: '#94a3b8' },
        ]
  ).slice(0, 4);

  const keycaps = ['C', 'Q', 'E', 'X'];

  const abilityCards = abilities
    .map((g, i) => {
      const ax = 28 + i * 124;
      const ay = 224;
      const aw = 114;
      const ah = 66;
      const filledPips = Math.max(1, Math.min(4, Math.ceil((g.percent / 100) * 4 + 0.35)));
      const accent = i === 3 ? p.crimson : i === 0 ? p.radianite : g.color || p.crimson;
      const pips = [0, 1, 2, 3]
        .map((pi) => {
          const px = ax + 14 + pi * 14;
          const py = ay + 53;
          const active = pi < filledPips;
          return `<polygon points="${px},${py - 3.5} ${px + 3.5},${py} ${px},${py + 3.5} ${px - 3.5},${py}" fill="${active ? accent : p.barTrack}" />`;
        })
        .join('');

      return `<g>
        <polygon points="${chamferPoly(ax, ay, aw, ah, 8)}" fill="${p.surface}" stroke="${i === 3 ? p.crimson : p.border}" stroke-width="${i === 3 ? '1.3' : '1'}" />
        <rect x="${ax + 10}" y="${ay + 9}" width="18" height="17" fill="${i === 3 ? p.crimson : p.keycapBg}" />
        <text x="${ax + 19}" y="${ay + 21}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${i === 3 ? p.crimsonInk : p.keycapInk}">${keycaps[i]}</text>
        <text x="${ax + aw - 10}" y="${ay + 21}" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">${g.percent}%</text>
        <text x="${ax + 10}" y="${ay + 41}" font-family="${typo.label}" font-size="11.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name.toUpperCase(), 12))}</text>
        ${pips}
      </g>`;
    })
    .join('\n');

  const ultBlocks = Array.from({ length: 16 }, (_, i) => {
    const bx = 240 + i * 29;
    const by = 327;
    const isLit = i < 13;
    const fill = i >= 10 ? p.crimson : p.radianite;
    return `<polygon class="${config.animateReels && isLit ? `ult-seg seg-${i % 4}` : ''}" points="${bx + 4},${by} ${bx + 25},${by} ${bx + 21},${by + 16} ${bx},${by + 16}" fill="${isLit ? fill : p.barTrack}" opacity="${isLit ? '0.92' : '0.55'}" />`;
  }).join('');

  const animRules = config.animateReels
    ? `
    @keyframes valReticleSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes valSpikePulse {
      0%, 100% { opacity: 0.45; transform: scale(0.95); }
      50% { opacity: 1; transform: scale(1.06); }
    }
    @keyframes valBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    @keyframes valUltWave {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .val-reticle { transform-origin: 760px 190px; animation: valReticleSpin 18s linear infinite; }
    .val-spike { transform-origin: 760px 190px; animation: valSpikePulse 2.4s ease-in-out infinite; }
    .val-dot { animation: valBlink 1.8s ease-in-out infinite; }
    .seg-0 { animation: valUltWave 2.4s ease-in-out 0s infinite; }
    .seg-1 { animation: valUltWave 2.4s ease-in-out 0.35s infinite; }
    .seg-2 { animation: valUltWave 2.4s ease-in-out 0.7s infinite; }
    .seg-3 { animation: valUltWave 2.4s ease-in-out 1.05s infinite; }`
    : '';
  const animCss = typo.styleBlock(animRules);

  const agentNumber = String(Math.max(1, Math.min(99, config.yearsActive || 1))).padStart(2, '0');
  const portraitClipId = 'val-hero-portrait-clip';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Valorant Agent Select">
  <defs>
    <clipPath id="val-hero-outer">
      <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 16)}" />
    </clipPath>
    <clipPath id="${portraitClipId}">
      <polygon points="${chamferPoly(560, 82, 118, 134, 10)}" />
    </clipPath>
  </defs>
  ${animCss}

  <!-- Outer chamfered tactical hull -->
  <g clip-path="url(#val-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderTacticalGrid(W, H, p.gridLine)}

    <!-- Oversized editorial watermark -->
    <text x="530" y="310" font-family="${typo.display}" font-size="112" font-weight="900" letter-spacing="8" fill="${p.watermark}" opacity="0.8">${p.isRankEdition ? rank.label.toUpperCase() : 'PROTOCOL'}</text>

    <!-- Diagonal Valorant accent slash -->
    <polygon points="780,0 860,0 860,120 740,0" fill="${p.crimson}" opacity="${p.isLight ? '0.92' : '0.88'}" />
    <polygon points="752,0 766,0 860,94 860,108" fill="${p.radianite}" opacity="0.85" />
    <polygon points="0,330 22,376 0,376" fill="${p.crimson}" />

    <!-- Top Tactical Header Bar -->
    <rect x="0" y="0" width="${W}" height="46" fill="${p.surface}" fill-opacity="0.92" />
    <line x1="0" y1="46" x2="${W}" y2="46" stroke="${p.border}" stroke-width="1" />
    ${renderValorantVMark(28, 15, p.crimson, 1.05)}
    <text x="56" y="27" font-family="${typo.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">VALORANT PROTOCOL</text>
    <text x="218" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.isLight ? rank.primaryDim : rank.primary}">// ${rank.title}<tspan font-weight="600" fill="${p.inkSubtle}">  ·  AGENT_${agentNumber}</tspan></text>

    <!-- Live status right (clear of @username) -->
    <circle class="val-dot" cx="614" cy="23" r="3.5" fill="${p.radianite}" />
    <text x="624" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.radianite}">MATCH READY</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1" fill="${p.inkMuted}">@${escapeXml(truncate(username, 12))}</text>

    <!-- Corner calibration crosshairs -->
    ${renderCrosshair(18, 62, p.crimson, 4)}
    ${renderCrosshair(528, 62, p.inkSubtle, 4)}
    ${renderCrosshair(842, 62, p.radianite, 4)}
    ${renderCrosshair(18, 304, p.inkSubtle, 4)}

    <!-- Left Column: Agent Callsign & Briefing -->
    <rect x="28" y="74" width="5" height="56" fill="${p.crimson}" />
    <text x="44" y="88" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.crimson}">AGENT // ${escapeXml(truncate(role, 16))} · ${escapeXml(truncate(location, 14))}</text>
    <text x="44" y="128" font-family="${typo.display}" font-size="${displayName.length > 15 ? 32 : 38}" font-weight="900" letter-spacing="1.8" fill="${p.ink}">${escapeXml(truncate(displayName, 19))}</text>

    <!-- Briefing lines -->
    <text x="28" y="156" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="28" y="174" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Divider rule with ruler ticks -->
    <line x1="28" y1="194" x2="516" y2="194" stroke="${p.border}" stroke-width="1" />
    <rect x="28" y="192.5" width="38" height="3" fill="${p.crimson}" />
    <text x="28" y="213" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="${p.inkSubtle}">TACTICAL KIT // EQUIPPED LANGUAGES</text>

    <!-- 4 Ability Keycap Slots -->
    ${abilityCards}

    <!-- Right Column: Agent Select Viewport -->
    <polygon points="${chamferPoly(544, 64, 288, 172, 12)}" fill="${p.surface}" stroke="${p.borderStrong}" stroke-width="1.2" />
    <line x1="544" y1="64" x2="610" y2="64" stroke="${p.crimson}" stroke-width="2.5" />

    <!-- Embedded Portrait / Emblem -->
    <g clip-path="url(#${portraitClipId})">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="560" y="82" width="118" height="134" preserveAspectRatio="xMidYMid slice" />`
          : renderAgentPortraitFallback(560, 82, 118, 134, initials, p, typo.display)
      }
    </g>
    <polygon points="${chamferPoly(560, 82, 118, 134, 10)}" fill="none" stroke="${p.crimson}" stroke-width="1.6" />
    <!-- Portrait corner ticks -->
    <rect x="560" y="200" width="54" height="16" fill="${p.crimson}" />
    <text x="587" y="211.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1" fill="${p.crimsonInk}">NO.${agentNumber}</text>

    <!-- Right-side Telemetry & Rotating Spike Reticle -->
    <text x="694" y="92" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.5" fill="${p.inkSubtle}">CONTRACTS</text>
    <text x="816" y="92" text-anchor="end" font-family="${MONO_STACK}" font-size="13" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>
    <line x1="694" y1="101" x2="816" y2="101" stroke="${p.border}" stroke-width="1" />

    <text x="694" y="119" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.5" fill="${p.inkSubtle}">COMBAT OPS</text>
    <text x="816" y="119" text-anchor="end" font-family="${MONO_STACK}" font-size="13" font-weight="800" fill="${p.radianite}">${config.totalContributions.toLocaleString()}</text>
    <line x1="694" y1="128" x2="816" y2="128" stroke="${p.border}" stroke-width="1" />

    <!-- Animated Spike Reticle Widget -->
    <g class="val-reticle">
      <circle cx="760" cy="190" r="30" fill="none" stroke="${p.borderStrong}" stroke-width="1" stroke-dasharray="10 5" />
      <circle cx="760" cy="190" r="22" fill="none" stroke="${p.radianite}" stroke-width="1.2" stroke-dasharray="6 8" opacity="0.8" />
    </g>
    <g class="val-spike">
      <polygon points="760,174 773,197 747,197" fill="none" stroke="${p.crimson}" stroke-width="1.8" />
      <polygon points="760,181 767,194 753,194" fill="${p.crimson}" opacity="0.85" />
      <circle cx="760" cy="190" r="2.5" fill="${p.radianite}" />
    </g>
    <text x="694" y="148" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.crimson}">SPIKE RADAR</text>

    <!-- Match Combat Strip (3 mini KPI chips under viewport) -->
    <polygon points="${chamferPoly(544, 246, 90, 44, 6)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="554" y="261" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">STREAK</text>
    <text x="554" y="281" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.crimson}">${config.currentStreak}D</text>

    <polygon points="${chamferPoly(643, 246, 90, 44, 6)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="653" y="261" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">MVPS ★</text>
    <text x="653" y="281" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.gold}">${config.totalStars.toLocaleString()}</text>

    <polygon points="${chamferPoly(742, 246, 90, 44, 6)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="752" y="261" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">ALLIES</text>
    <text x="752" y="281" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.ink}">${config.followers.toLocaleString()}</text>

    <!-- Bottom Ultimate Charge Bar -->
    <polygon points="${chamferPoly(28, 316, 804, 38, 8)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="38" y="325" width="22" height="20" fill="${p.crimson}" />
    <text x="49" y="339" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.crimsonInk}">X</text>
    <text x="70" y="339" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${p.ink}">ULTIMATE // READY</text>

    ${ultBlocks}

    <text x="818" y="339" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1" fill="${p.radianite}">${config.totalContributions.toLocaleString()} PTS</text>
  </g>

  <!-- Crisp Outer Border -->
  <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 16)}" fill="none" stroke="${p.borderStrong}" stroke-width="1.5" />
</svg>`;
}

export function generateValorantAgentSvg(config: MixtapeConfig): string {
  const rank = resolveValorantRank(config);
  const p = getPalette(config, rank);
  const typo = getValorantTypography(config);
  const W = 860;
  const H = 206;
  const displayName = (config.displayName.trim() || config.username.trim() || 'AGENT').toUpperCase();
  const username = config.username.trim() || 'agent';
  const role = (config.role.trim() || 'DUELIST').toUpperCase();
  const location = (config.location.trim() || 'EARTH-01').toUpperCase();
  const bio = truncate(
    config.bio.trim() || 'Tactical developer crafting resilient TypeScript systems.',
    84
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'CONTRACTS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'MVPS ★', value: config.totalStars.toLocaleString(), color: p.gold },
    { label: 'COMBAT OPS', value: config.totalContributions.toLocaleString(), color: p.radianite },
    { label: 'ALLIES', value: config.followers.toLocaleString(), color: p.crimson },
  ];

  const statTiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      const sy = 130;
      const sw = 157;
      const sh = 52;
      return `<g>
        <polygon points="${chamferPoly(sx, sy, sw, sh, 7)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="${sx}" y="${sy + 10}" width="3" height="32" fill="${i === 0 ? p.crimson : s.color}" />
        <text x="${sx + 14}" y="${sy + 21}" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="${sy + 42}" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Valorant Agent Dossier">
  <defs>
    <clipPath id="val-agent-outer">
      <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" />
    </clipPath>
    <clipPath id="val-agent-avatar">
      <polygon points="${chamferPoly(28, 64, 118, 118, 10)}" />
    </clipPath>
  </defs>
  ${typo.styleBlock()}

  <g clip-path="url(#val-agent-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderTacticalGrid(W, H, p.gridLine)}

    <!-- Top header strip -->
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${p.crimson}" />
    ${renderValorantVMark(22, 14, p.crimson, 0.95)}
    <text x="48" y="26.5" font-family="${typo.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">// AGENT DOSSIER</text>
    <text x="196" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.isLight ? rank.primaryDim : rank.primary}">RANK // ${rank.title}</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.radianite}">@${escapeXml(username.toUpperCase())} · ${escapeXml(truncate(location, 14))}</text>

    <!-- Portrait Frame -->
    <g clip-path="url(#val-agent-avatar)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : renderAgentPortraitFallback(28, 64, 118, 118, initials, p, typo.display)
      }
    </g>
    <polygon points="${chamferPoly(28, 64, 118, 118, 10)}" fill="none" stroke="${p.crimson}" stroke-width="1.6" />
    <rect x="28" y="166" width="62" height="16" fill="${p.radianite}" />
    <text x="59" y="177" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" letter-spacing="1" fill="${p.radianiteInk}">ACTIVE</text>

    <!-- Identity & Bio -->
    <text x="168" y="88" font-family="${typo.display}" font-size="28" font-weight="900" letter-spacing="1.8" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <polygon points="${chamferPoly(666, 65, 166, 26, 6)}" fill="${p.crimson}" />
    <text x="749" y="82" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.5" fill="${p.crimsonInk}">${escapeXml(truncate(role, 16))}</text>

    <text x="168" y="113" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bio)}</text>

    <!-- 4 Combat KPI Tiles -->
    ${statTiles}
  </g>

  <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" fill="none" stroke="${p.borderStrong}" stroke-width="1.5" />
</svg>`;
}

export function generateValorantMissionsSvg(config: MixtapeConfig): string {
  const p = getPalette(config, resolveValorantRank(config));
  const typo = getValorantTypography(config);
  const W = 860;
  const H = 346;
  const topTracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = topTracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 66 + row * 136;
      const cw = 394;
      const ch = 122;
      const code = `OP-0${i + 1}`;
      const roleName = ROLE_NAMES[i % 4];
      const accent = i % 2 === 0 ? p.crimson : p.radianite;
      const descLines = wrapLines(
        track.description || 'Tactical open-source repository deployment.',
        48,
        2
      );

      return `<g>
        <polygon points="${chamferPoly(cx, cy, cw, ch, 10)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        <rect x="${cx}" y="${cy + 10}" width="4" height="${ch - 20}" fill="${accent}" />
        <!-- Header row -->
        <text x="${cx + 18}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${accent}">${code} // ${roleName}</text>
        ${renderRoleEmblem(i, cx + cw - 92, cy + 12, accent)}
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.gold}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 18}" y1="${cy + 34}" x2="${cx + cw - 16}" y2="${cy + 34}" stroke="${p.border}" stroke-width="0.9" />

        <!-- Repo title & description -->
        <text x="${cx + 18}" y="${cy + 56}" font-family="${typo.display}" font-size="19" font-weight="800" letter-spacing="1" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 18}" y="${cy + 76}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(descLines[0] || '')}</text>
        ${descLines[1] ? `<text x="${cx + 18}" y="${cy + 92}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(descLines[1])}</text>` : ''}

        <!-- Footer telemetry -->
        <circle cx="${cx + 22}" cy="${cy + 109}" r="3.5" fill="${track.languageColor || accent}" />
        <text x="${cx + 32}" y="${cy + 112.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${p.ink}">${escapeXml(truncate(track.language || 'CODE', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 112.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${p.radianite}">DEPLOYED</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Valorant Active Contracts">
  <defs>
    <clipPath id="val-missions-outer">
      <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" />
    </clipPath>
  </defs>
  ${typo.styleBlock()}

  <g clip-path="url(#val-missions-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderTacticalGrid(W, H, p.gridLine)}

    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${p.crimson}" />
    ${renderValorantVMark(22, 14, p.crimson, 0.95)}
    <text x="48" y="26.5" font-family="${typo.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">// ACTIVE CONTRACTS</text>
    <text x="228" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${p.inkSubtle}">OP-01 — 04</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.inkMuted}">DEPLOYED REPOSITORIES</text>

    ${cards}
  </g>

  <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" fill="none" stroke="${p.borderStrong}" stroke-width="1.5" />
</svg>`;
}

export function generateValorantLoadoutSvg(config: MixtapeConfig): string {
  const p = getPalette(config, resolveValorantRank(config));
  const typo = getValorantTypography(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 74 + genres.length * rowH + 18);

  const weaponClasses = ['RIFLE', 'CARBINE', 'SNIPER', 'SIDEARM', 'SMG', 'MELEE'];
  const animRules = config.animateReels
    ? `
    @keyframes valLoadPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .val-bar-tip { animation: valLoadPulse 2.2s ease-in-out infinite; }`
    : '';
  const animCss = typo.styleBlock(animRules);

  const rows = genres
    .map((g, i) => {
      const ry = 64 + i * rowH;
      const cls = weaponClasses[i % weaponClasses.length];
      const barColor = i === 0 ? p.crimson : i === 1 ? p.radianite : g.color || p.crimson;
      const totalCells = 24;
      const litCells = Math.max(1, Math.min(totalCells, Math.round((g.percent / 100) * totalCells)));
      const credits = Math.max(500, Math.round(g.percent * 58 / 50) * 50);

      const cells = Array.from({ length: totalCells }, (_, ci) => {
        const bx = 258 + ci * 18.5;
        const by = ry + 11;
        const lit = ci < litCells;
        const isTip = ci === litCells - 1;
        return `<polygon class="${isTip ? 'val-bar-tip' : ''}" points="${bx + 3},${by} ${bx + 15.5},${by} ${bx + 12.5},${by + 14} ${bx},${by + 14}" fill="${lit ? barColor : p.barTrack}" opacity="${lit ? (isTip ? '1' : '0.88') : '0.65'}" />`;
      }).join('');

      return `<g>
        <polygon points="${chamferPoly(28, ry, 804, 36, 7)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <polygon points="${chamferPoly(36, ry + 7, 74, 22, 4)}" fill="${i === 0 ? p.crimson : p.surfaceAlt}" stroke="${i === 0 ? p.crimson : p.borderStrong}" stroke-width="1" />
        <text x="73" y="${ry + 21.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${i === 0 ? p.crimsonInk : p.inkMuted}">${cls}</text>

        <circle cx="126" cy="${ry + 18}" r="3.8" fill="${barColor}" />
        <text x="138" y="${ry + 22.5}" font-family="${typo.label}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 14))}</text>

        ${cells}

        <text x="752" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
        <text x="820" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.radianite}">¤ ${credits.toLocaleString()}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Valorant Weapon Loadout Languages">
  <defs>
    <clipPath id="val-loadout-outer">
      <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#val-loadout-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderTacticalGrid(W, H, p.gridLine)}

    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${p.crimson}" />
    ${renderValorantVMark(22, 14, p.crimson, 0.95)}
    <text x="48" y="26.5" font-family="${typo.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">// WEAPON LOADOUT</text>
    <text x="220" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${p.inkSubtle}">BUY PHASE ARSENAL</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${p.radianite}">CREDITS // ¤ 9,000</text>

    ${rows}
  </g>

  <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" fill="none" stroke="${p.borderStrong}" stroke-width="1.5" />
</svg>`;
}

export function generateValorantCareerSvg(config: MixtapeConfig): string {
  const rank = resolveValorantRank(config);
  const p = getPalette(config, rank);
  const typo = getValorantTypography(config);
  const W = 860;
  const H = 252;
  const bars = config.weeklyBars.length === 52 ? config.weeklyBars : new Array(52).fill(1);
  const last26 = bars.slice(26);
  const maxWeek = Math.max(1, ...last26);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = last26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const hash = ((col * 17 + row * 31 + weekVal * 13) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      const cx = 28 + col * 20;
      const cy = 68 + row * 20;
      const isPeak = level === 4 && config.animateReels;
      cells.push(
        `<polygon class="${isPeak ? 'val-peak' : ''}" points="${chamferPoly(cx, cy, 15.5, 15.5, 3)}" fill="${p.heat[level]}" />`
      );
    }
  }

  const legendSwatches = p.heat
    .map((color, idx) => {
      const lx = 408 + idx * 17;
      return `<polygon points="${chamferPoly(lx, 217, 12, 12, 2.5)}" fill="${color}" />`;
    })
    .join('');

  const animRules = config.animateReels
    ? `
    @keyframes valPeakPulse {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    .val-peak { animation: valPeakPulse 2.4s ease-in-out infinite; }`
    : '';
  const animCss = typo.styleBlock(animRules);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Valorant Career Act Log">
  <defs>
    <clipPath id="val-career-outer">
      <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#val-career-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderTacticalGrid(W, H, p.gridLine)}

    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${p.crimson}" />
    ${renderValorantVMark(22, 14, p.crimson, 0.95)}
    <text x="48" y="26.5" font-family="${typo.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">// CAREER ACT LOG</text>
    <text x="218" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${p.inkSubtle}">26-WEEK MATCH MATRIX</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.crimson}">COMPETITIVE</text>

    <!-- 26x7 Tactical Heatmap -->
    ${cells.join('\n')}

    <!-- Legend -->
    <text x="28" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">26 WEEKS AGO</text>
    <text x="398" y="227" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">IDLE</text>
    ${legendSwatches}
    <text x="498" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${p.radianite}">ACE</text>

    <!-- Right Column: Act Rank Emblem Card -->
    <polygon points="${chamferPoly(566, 66, 266, 72, 10)}" fill="${p.surface}" stroke="${p.borderStrong}" stroke-width="1.2" />
    <rect x="566" y="76" width="4" height="52" fill="${rank.primary}" />

    <!-- Custom Geometric Act Rank Crest -->
    ${renderRankEmblem(rank, 584, 76, 1)}

    <text x="646" y="92" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.6" fill="${p.inkSubtle}">CURRENT ACT RANK</text>
    <text x="646" y="116" font-family="${typo.display}" font-size="22" font-weight="900" letter-spacing="1.4" fill="${p.isLight ? rank.primaryDim : rank.primary}">${rank.title}</text>
    <text x="818" y="115" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${p.inkMuted}">${rank.tier}</text>

    <!-- 3 Career Stat Boxes -->
    <polygon points="${chamferPoly(566, 150, 84, 78, 7)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="576" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">WIN</text>
    <text x="576" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">STREAK</text>
    <text x="576" y="212" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.crimson}">${config.currentStreak}d</text>

    <polygon points="${chamferPoly(657, 150, 84, 78, 7)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="667" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">BEST</text>
    <text x="667" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">STREAK</text>
    <text x="667" y="212" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.gold}">${config.longestStreak}d</text>

    <polygon points="${chamferPoly(748, 150, 84, 78, 7)}" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="758" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">ACT</text>
    <text x="758" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">MATCHES</text>
    <text x="758" y="212" font-family="${MONO_STACK}" font-size="18" font-weight="800" fill="${p.radianite}">${config.totalContributions.toLocaleString()}</text>
  </g>

  <polygon points="${chamferPoly(2, 2, W - 4, H - 4, 14)}" fill="none" stroke="${p.borderStrong}" stroke-width="1.5" />
</svg>`;
}

export function generateAllValorantSvgs(config: MixtapeConfig): GeneratedValorantBundle {
  return {
    'valorant-hero.svg': generateValorantHeroSvg(config),
    'valorant-agent.svg': generateValorantAgentSvg(config),
    'valorant-missions.svg': generateValorantMissionsSvg(config),
    'valorant-loadout.svg': generateValorantLoadoutSvg(config),
    'valorant-career.svg': generateValorantCareerSvg(config),
  };
}
