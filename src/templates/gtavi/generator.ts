import { MixtapeConfig, TrackItem } from '../../types/studio';

const DISPLAY_STACK =
  "'Barlow Condensed', 'Impact', 'Arial Narrow', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedGtaViBundle {
  'gtavi-hero.svg': string;
  'gtavi-dossier.svg': string;
  'gtavi-heists.svg': string;
  'gtavi-skills.svg': string;
  'gtavi-wanted.svg': string;
}

interface GtaPalette {
  isNight: boolean;
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderAccent: string;
  pink: string;
  coral: string;
  gold: string;
  cyan: string;
  cash: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  skyTop: string;
  skyMid1: string;
  skyMid2: string;
  skyHorizon: string;
  oceanTop: string;
  oceanBottom: string;
  silhouette: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): GtaPalette {
  if (config.gtaViStyleId === 'ocean-drive-day') {
    return {
      isNight: false,
      isLight: true,
      bg: '#faf4ec',
      surface: '#fffdf9',
      surfaceAlt: '#f2e8dc',
      border: '#dcd0c0',
      borderAccent: '#d93d76',
      pink: '#d93d76',
      coral: '#d65f3e',
      gold: '#b87a14',
      cyan: '#0d8a9c',
      cash: '#15803d',
      ink: '#1a1c28',
      inkMuted: '#4c5268',
      inkSubtle: '#73798f',
      skyTop: '#bae4f2',
      skyMid1: '#dff1f7',
      skyMid2: '#fce2d8',
      skyHorizon: '#fbd3be',
      oceanTop: '#6ec4cf',
      oceanBottom: '#3e9fae',
      silhouette: '#1d3544',
      barTrack: '#e6dccf',
      heat: ['#ede4d8', '#f2b8c9', '#e6789d', '#d93d76', '#0d8a9c'],
    };
  }
  const isNight = config.gtaViStyleId === 'leonida-night';
  if (isNight) {
    return {
      isNight: true,
      isLight: false,
      bg: '#0e1018',
      surface: '#151824',
      surfaceAlt: '#1d2130',
      border: '#2a3044',
      borderAccent: '#5cb3c4',
      pink: '#c9648e',
      coral: '#c97b68',
      gold: '#d4ae6a',
      cyan: '#5cb3c4',
      cash: '#68b588',
      ink: '#ececf2',
      inkMuted: '#9ea5b8',
      inkSubtle: '#6d758a',
      skyTop: '#0a0c15',
      skyMid1: '#15192b',
      skyMid2: '#272442',
      skyHorizon: '#463252',
      oceanTop: '#111424',
      oceanBottom: '#0a0c14',
      silhouette: '#0b0d16',
      barTrack: '#222738',
      heat: ['#171b29', '#2b2e4d', '#543c69', '#8f5274', '#5cb3c4'],
    };
  }
  return {
    isNight: false,
    isLight: false,
    bg: '#14101c',
    surface: '#1c1626',
    surfaceAlt: '#241d31',
    border: '#342a44',
    borderAccent: '#c96b90',
    pink: '#d47096',
    coral: '#cf8264',
    gold: '#d9b16e',
    cyan: '#68b5c2',
    cash: '#6cb88a',
    ink: '#f1ecf2',
    inkMuted: '#b3a7bd',
    inkSubtle: '#7e738c',
    skyTop: '#161221',
    skyMid1: '#35233e',
    skyMid2: '#7a425b',
    skyHorizon: '#bf7d62',
    oceanTop: '#1b1528',
    oceanBottom: '#110e1a',
    silhouette: '#130e1c',
    barTrack: '#292138',
    heat: ['#1f192b', '#492e49', '#7d465f', '#b06d62', '#d9ad6e'],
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

function computeWantedStars(config: MixtapeConfig): number {
  const score =
    config.totalContributions + config.totalStars * 8 + config.repoCount * 5 + config.longestStreak * 4;
  if (score >= 450) return 5;
  if (score >= 220) return 4;
  if (score >= 110) return 3;
  if (score >= 45) return 2;
  return 1;
}

function renderStar(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(angle)).toFixed(1)},${(cy + rad * Math.sin(angle)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1"` : ''} />`;
}

function renderWantedRow(
  x: number,
  y: number,
  litCount: number,
  size: number,
  gap: number,
  litColor: string,
  dimColor: string,
  animate: boolean
): string {
  return Array.from({ length: 5 }, (_, i) => {
    const lit = i < litCount;
    const cls = animate && lit ? ` class="gta-star star-${i % 2}"` : '';
    return `<g${cls}>${renderStar(x + i * gap, y, size, lit ? litColor : dimColor)}</g>`;
  }).join('');
}

function renderPalmTree(
  baseX: number,
  baseY: number,
  scale: number,
  flip: boolean,
  color: string,
  cls: string
): string {
  const dir = flip ? -1 : 1;
  return `<g transform="translate(${baseX}, ${baseY}) scale(${scale * dir}, ${scale})">
    <!-- Gently curved trunk -->
    <path d="M 0,0 Q 12,-58 34,-118 L 27,-120 Q 5,-60 -8,0 Z" fill="${color}" />
    <!-- Swaying palm crown -->
    <g class="${cls}" style="transform-origin: 31px -118px;">
      <path d="M 31,-118 Q 62,-142 94,-126 Q 62,-124 31,-114 Z" fill="${color}" />
      <path d="M 31,-118 Q 70,-116 96,-94 Q 62,-104 30,-113 Z" fill="${color}" />
      <path d="M 31,-118 Q 52,-154 72,-160 Q 50,-140 31,-115 Z" fill="${color}" />
      <path d="M 31,-118 Q 8,-154 -22,-144 Q 6,-136 29,-115 Z" fill="${color}" />
      <path d="M 31,-118 Q -8,-134 -36,-110 Q -2,-116 29,-114 Z" fill="${color}" />
      <path d="M 31,-118 Q 4,-104 -18,-80 Q 10,-96 30,-113 Z" fill="${color}" />
    </g>
  </g>`;
}

function renderArtDecoCorner(x: number, y: number, w: number, h: number, color: string): string {
  return `<g stroke="${color}" stroke-width="1.15" fill="none" opacity="0.42">
    <path d="M ${x},${y + 12} L ${x},${y} L ${x + 12},${y}" />
    <path d="M ${x + w - 12},${y} L ${x + w},${y} L ${x + w},${y + 12}" />
    <path d="M ${x},${y + h - 12} L ${x},${y + h} L ${x + 12},${y + h}" />
    <path d="M ${x + w - 12},${y + h} L ${x + w},${y + h} L ${x + w},${y + h - 12}" />
  </g>`;
}

function renderPortraitFallback(
  x: number,
  y: number,
  w: number,
  h: number,
  initials: string,
  p: GtaPalette,
  gradId: string
): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${gradId})" />
    <!-- Retro sun disc inside fallback -->
    <circle cx="${cx}" cy="${cy - 4}" r="${Math.min(w, h) * 0.3}" fill="${p.gold}" opacity="0.85" />
    <rect x="${x}" y="${cy + 14}" width="${w}" height="4" fill="${p.surface}" opacity="0.55" />
    <rect x="${x}" y="${cy + 24}" width="${w}" height="5" fill="${p.surface}" opacity="0.65" />
    <!-- Silhouette palm hint -->
    <path d="M ${x + w * 0.14},${y + h} Q ${x + w * 0.24},${y + h * 0.65} ${x + w * 0.34},${y + h * 0.42}" stroke="${p.silhouette}" stroke-width="5" fill="none" />
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="${Math.round(Math.min(w, h) * 0.34)}" font-weight="900" letter-spacing="3" fill="${p.silhouette}" stroke="#ffffff" stroke-width="1.2">${escapeXml(initials)}</text>
  </g>`;
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'VI').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return (parts[0] || 'VI').slice(0, 2).toUpperCase();
}

export function generateGtaViHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'LEONIDA').toUpperCase();
  const username = (config.username.trim() || 'vice').toUpperCase();
  const role = (config.role.trim() || 'DEVELOPER').toUpperCase();
  const location = (config.location.trim() || 'VICE CITY').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Cruising Ocean Drive shipping clean TypeScript builds.',
    52,
    2
  );
  const wanted = computeWantedStars(config);
  const topRepo = config.tracks[0]?.name || 'vice-city-os';
  const topLang = config.genres[0]?.name || 'TypeScript';
  const viceCash = Math.max(1500, config.totalContributions * 250 + config.totalStars * 1000);
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes palmSwayL {
      0%, 100% { transform: rotate(-2.2deg); }
      50% { transform: rotate(2.8deg); }
    }
    @keyframes palmSwayR {
      0%, 100% { transform: rotate(2.4deg); }
      50% { transform: rotate(-2.6deg); }
    }
    @keyframes cruiserStreak {
      0% { transform: translateX(-220px); opacity: 0; }
      15% { opacity: 0.95; }
      85% { opacity: 0.95; }
      100% { transform: translateX(920px); opacity: 0; }
    }
    @keyframes starPulse {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    @keyframes eqBounce {
      0%, 100% { transform: scaleY(0.45); }
      50% { transform: scaleY(1); }
    }
    .palm-l { animation: palmSwayL 6.4s ease-in-out infinite; }
    .palm-r { animation: palmSwayR 7.2s ease-in-out infinite; }
    .cruiser { animation: cruiserStreak 4.8s linear infinite; }
    .star-0 { animation: starPulse 2.2s ease-in-out 0s infinite; }
    .star-1 { animation: starPulse 2.2s ease-in-out 0.6s infinite; }
    .eq-1 { transform-origin: 492px 326px; animation: eqBounce 1.1s ease-in-out 0s infinite; }
    .eq-2 { transform-origin: 499px 326px; animation: eqBounce 0.9s ease-in-out 0.25s infinite; }
    .eq-3 { transform-origin: 506px 326px; animation: eqBounce 1.25s ease-in-out 0.5s infinite; }
  </style>`
    : '';

  // Ocean Drive Art Deco skyline buildings
  const skyline = [
    { x: 112, w: 34, h: 66, accent: p.pink },
    { x: 150, w: 28, h: 48, accent: p.cyan },
    { x: 184, w: 42, h: 82, accent: p.gold },
    { x: 232, w: 30, h: 56, accent: p.pink },
    { x: 270, w: 38, h: 72, accent: p.cyan },
    { x: 314, w: 26, h: 44, accent: p.coral },
    { x: 482, w: 36, h: 78, accent: p.pink },
    { x: 522, w: 28, h: 52, accent: p.cyan },
  ]
    .map((b) => {
      const topY = 252 - b.h;
      const winDots: string[] = [];
      for (let wy = topY + 10; wy < 244; wy += 11) {
        for (let wx = b.x + 6; wx < b.x + b.w - 6; wx += 8) {
          winDots.push(
            `<rect x="${wx}" y="${wy}" width="3.5" height="5" fill="${b.accent}" opacity="0.3" />`
          );
        }
      }
      return `<g>
        <rect x="${b.x}" y="${topY}" width="${b.w}" height="${b.h}" fill="${p.silhouette}" />
        <rect x="${b.x}" y="${topY}" width="${b.w}" height="1.8" fill="${b.accent}" opacity="0.5" />
        ${winDots.join('')}
      </g>`;
    })
    .join('');

  // Horizon water reflection bars
  const oceanShimmers = [
    { x: 382, y: 272, w: 112, h: 3, c: p.gold },
    { x: 396, y: 282, w: 84, h: 2.5, c: p.coral },
    { x: 408, y: 292, w: 60, h: 2.5, c: p.pink },
    { x: 416, y: 303, w: 44, h: 2, c: p.cyan },
    { x: 184, y: 276, w: 38, h: 2, c: p.pink },
    { x: 272, y: 286, w: 32, h: 2, c: p.cyan },
  ]
    .map(
      (s) =>
        `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="1" fill="${s.c}" opacity="0.55" />`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} GTA Vice City Hero">
  <defs>
    <clipPath id="gta-hero-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" />
    </clipPath>
    <clipPath id="gta-sun-clip">
      <rect x="340" y="96" width="200" height="156" />
    </clipPath>
    <clipPath id="gta-portrait-clip">
      <rect x="572" y="84" width="240" height="170" rx="6" />
    </clipPath>
    <linearGradient id="gta-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.skyTop}" />
      <stop offset="38%" stop-color="${p.skyMid1}" />
      <stop offset="74%" stop-color="${p.skyMid2}" />
      <stop offset="100%" stop-color="${p.skyHorizon}" />
    </linearGradient>
    <linearGradient id="gta-sun" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.gold}" />
      <stop offset="55%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.pink}" />
    </linearGradient>
    <linearGradient id="gta-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.oceanTop}" />
      <stop offset="100%" stop-color="${p.oceanBottom}" />
    </linearGradient>
    <linearGradient id="gta-vi-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.gold}" />
      <stop offset="50%" stop-color="${p.pink}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
    <linearGradient id="gta-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.pink}" />
      <stop offset="50%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
  </defs>
  ${animCss}

  <g clip-path="url(#gta-hero-outer)">
    <!-- Sky & Ocean -->
    <rect x="0" y="0" width="${W}" height="254" fill="url(#gta-sky)" />
    <rect x="0" y="254" width="${W}" height="${H - 254}" fill="url(#gta-ocean)" />

    <!-- Stars in upper twilight sky (dark styles only) -->
    ${
      p.isLight
        ? ''
        : `<circle cx="96" cy="56" r="1.2" fill="#ffffff" opacity="0.65" />
    <circle cx="218" cy="48" r="1" fill="${p.cyan}" opacity="0.7" />
    <circle cx="348" cy="64" r="1.3" fill="#ffffff" opacity="0.6" />
    <circle cx="496" cy="52" r="1.1" fill="${p.gold}" opacity="0.7" />
    <circle cx="628" cy="46" r="1" fill="#ffffff" opacity="0.55" />`
    }

    <!-- Retro Striped Sunset Sun -->
    <g clip-path="url(#gta-sun-clip)">
      <circle cx="438" cy="198" r="72" fill="url(#gta-sun)" />
      <rect x="355" y="204" width="166" height="4" fill="${p.skyMid2}" />
      <rect x="355" y="216" width="166" height="5.5" fill="${p.skyMid2}" />
      <rect x="355" y="230" width="166" height="7" fill="${p.skyHorizon}" />
      <rect x="355" y="244" width="166" height="8" fill="${p.skyHorizon}" />
    </g>

    <!-- Ocean Drive Art Deco Skyline -->
    ${skyline}

    <!-- Beachfront Causeway & Ocean Shimmer -->
    <rect x="0" y="252" width="${W}" height="12" fill="${p.silhouette}" />
    <line x1="0" y1="252" x2="${W}" y2="252" stroke="${p.pink}" stroke-width="1.4" opacity="0.8" />
    ${oceanShimmers}

    <!-- Animated Neon Sports Car Light Streak on Ocean Drive -->
    <g class="${config.animateReels ? 'cruiser' : ''}">
      <rect x="0" y="256" width="120" height="3" rx="1.5" fill="${p.pink}" />
      <rect x="92" y="256" width="32" height="3" rx="1.5" fill="${p.cyan}" />
    </g>

    <!-- Swaying Coconut Palm Silhouettes -->
    ${renderPalmTree(28, 376, 1.32, false, p.silhouette, config.animateReels ? 'palm-l' : '')}
    ${renderPalmTree(836, 376, 1.22, true, p.silhouette, config.animateReels ? 'palm-r' : '')}

    <!-- Top Vice City HUD Strip -->
    <rect x="0" y="0" width="${W}" height="42" fill="${p.isLight ? p.surface : p.silhouette}" fill-opacity="${p.isLight ? '0.92' : '0.78'}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="url(#gta-border-grad)" stroke-width="1.2" opacity="0.75" />
    <rect x="28" y="13" width="4" height="16" fill="${p.pink}" />
    <text x="40" y="25" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">WELCOME TO LEONIDA</text>
    <text x="220" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.cyan}">// VICE CITY · GTA</text>

    <!-- 5-Star Wanted Level Top Right -->
    <text x="708" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.inkMuted}">WANTED</text>
    ${renderWantedRow(724, 21, wanted, 7.5, 22, p.gold, p.isLight ? '#dfd4c6' : '#3c2c57', config.animateReels)}

    <!-- Left Foreground: Oversized GTA Emblem + Identity -->
    <text x="32" y="152" font-family="${DISPLAY_STACK}" font-size="112" font-weight="900" letter-spacing="6" fill="url(#gta-vi-grad)" opacity="0.13">GTA</text>

    <!-- Sharp shadow + Crisp Display Name -->
    <text x="36" y="114" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 15 ? 34 : 40}" font-weight="900" letter-spacing="1.8" fill="${p.isLight ? '#ffffff' : p.silhouette}" opacity="${p.isLight ? '0.75' : '1'}">${escapeXml(truncate(displayName, 20))}</text>
    <text x="34" y="112" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 15 ? 34 : 40}" font-weight="900" letter-spacing="1.8" fill="${p.ink}">${escapeXml(truncate(displayName, 20))}</text>

    <text x="34" y="136" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.1" fill="${p.cyan}">@${escapeXml(truncate(username, 15))} · ${escapeXml(truncate(role, 15))} · ${escapeXml(truncate(location, 13))}</text>

    <!-- Bio Card Panel -->
    <rect x="34" y="152" width="490" height="58" rx="8" fill="${p.isLight ? p.surface : p.silhouette}" fill-opacity="${p.isLight ? '0.94' : '0.84'}" stroke="${p.border}" stroke-width="1" />
    <rect x="34" y="160" width="3.5" height="42" rx="1.5" fill="${p.pink}" opacity="0.85" />
    <text x="50" y="176" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="50" y="195" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Vice Radio / Active Heist Bottom HUD -->
    <rect x="34" y="284" width="490" height="64" rx="9" fill="${p.surface}" fill-opacity="0.94" stroke="${p.border}" stroke-width="1.1" />
    <rect x="34" y="284" width="490" height="2" rx="1" fill="url(#gta-border-grad)" opacity="0.65" />
    <text x="50" y="305" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.4" fill="${p.pink}">VICE FM 98.4 // FEATURED HEIST <tspan fill="${p.cyan}">[${escapeXml(truncate(topLang.toUpperCase(), 11))}]</tspan></text>
    <text x="50" y="328" font-family="${DISPLAY_STACK}" font-size="20" font-weight="800" letter-spacing="1" fill="${p.ink}">${escapeXml(truncate(topRepo.toUpperCase(), 24))}</text>

    <!-- Classic GTA Cash Balance -->
    <text x="478" y="305" text-anchor="end" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">BANK</text>
    <text x="478" y="328" text-anchor="end" font-family="${MONO_STACK}" font-size="15" font-weight="800" fill="${p.cash}">$${viceCash.toLocaleString()}</text>

    <!-- Animated Vice Radio EQ Bars -->
    <rect class="${config.animateReels ? 'eq-1' : ''}" x="490" y="304" width="4" height="22" rx="1.5" fill="${p.pink}" opacity="0.85" />
    <rect class="${config.animateReels ? 'eq-2' : ''}" x="497" y="298" width="4" height="28" rx="1.5" fill="${p.coral}" opacity="0.85" />
    <rect class="${config.animateReels ? 'eq-3' : ''}" x="504" y="308" width="4" height="18" rx="1.5" fill="${p.cyan}" opacity="0.85" />

    <!-- Right Foreground: Character Postcard / Mugshot Frame -->
    <rect x="556" y="68" width="272" height="280" rx="10" fill="${p.surface}" fill-opacity="0.95" stroke="${p.border}" stroke-width="1.4" />
    ${renderArtDecoCorner(562, 74, 260, 268, p.cyan)}

    <g clip-path="url(#gta-portrait-clip)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="572" y="84" width="240" height="170" preserveAspectRatio="xMidYMid slice" />`
          : renderPortraitFallback(572, 84, 240, 170, initials, p, 'gta-sky')
      }
      <!-- Bottom overlay ribbon inside portrait -->
      <rect x="572" y="228" width="240" height="26" fill="${p.isLight ? p.surface : p.silhouette}" fill-opacity="${p.isLight ? '0.92' : '0.82'}" />
      <text x="584" y="245" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${p.gold}">LEONIDA</text>
      <text x="800" y="245" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${p.cyan}">YR.${String(config.yearsActive || 1).padStart(2, '0')}</text>
    </g>
    <rect x="572" y="84" width="240" height="170" rx="6" fill="none" stroke="${p.border}" stroke-width="1.2" />

    <!-- 3 Bottom Character Stat Chips -->
    <rect x="572" y="268" width="74" height="64" rx="6" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
    <text x="609" y="288" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">JOBS</text>
    <text x="609" y="316" text-anchor="middle" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <rect x="655" y="268" width="74" height="64" rx="6" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
    <text x="692" y="288" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">RESPECT</text>
    <text x="692" y="316" text-anchor="middle" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.gold}">${config.totalStars.toLocaleString()}</text>

    <rect x="738" y="268" width="74" height="64" rx="6" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
    <text x="775" y="288" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">CREW</text>
    <text x="775" y="316" text-anchor="middle" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.cyan}">${config.followers.toLocaleString()}</text>
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGtaViDossierSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = (config.displayName.trim() || config.username.trim() || 'LEONIDA').toUpperCase();
  const username = (config.username.trim() || 'vice').toUpperCase();
  const role = (config.role.trim() || 'DEVELOPER').toUpperCase();
  const location = (config.location.trim() || 'VICE CITY').toUpperCase();
  const bio = truncate(
    config.bio.trim() || 'Building high-octane apps from Leonida to the world.',
    84
  );
  const wanted = computeWantedStars(config);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'JOBS', value: config.repoCount.toLocaleString(), color: p.ink, accent: p.pink },
    { label: 'RESPECT ★', value: config.totalStars.toLocaleString(), color: p.gold, accent: p.gold },
    { label: 'SCORE', value: config.totalContributions.toLocaleString(), color: p.cyan, accent: p.cyan },
    { label: 'CREW', value: config.followers.toLocaleString(), color: p.cash, accent: p.cash },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      const sy = 130;
      const sw = 157;
      const sh = 52;
      return `<g>
        <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="${sx}" y="${sy + 8}" width="3.5" height="36" rx="1.5" fill="${s.accent}" />
        <text x="${sx + 14}" y="${sy + 21}" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="${sy + 42}" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Leonida State ID">
  <defs>
    <clipPath id="gta-dossier-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" />
    </clipPath>
    <clipPath id="gta-dossier-avatar">
      <rect x="28" y="64" width="118" height="118" rx="8" />
    </clipPath>
    <linearGradient id="gta-d-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.skyMid1}" />
      <stop offset="100%" stop-color="${p.skyHorizon}" />
    </linearGradient>
    <linearGradient id="gta-d-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.pink}" />
      <stop offset="50%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
  </defs>

  <g clip-path="url(#gta-dossier-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="${W}" height="3" fill="url(#gta-d-grad)" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">LEONIDA STATE ID</text>
    <text x="190" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.pink}">// VICE CITY DOSSIER</text>
    ${renderWantedRow(732, 23, wanted, 6.5, 20, p.gold, p.isLight ? p.barTrack : '#382452', false)}

    <!-- Portrait -->
    <g clip-path="url(#gta-dossier-avatar)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : renderPortraitFallback(28, 64, 118, 118, initials, p, 'gta-d-sky')
      }
    </g>
    <rect x="28" y="64" width="118" height="118" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
    <rect x="28" y="164" width="76" height="18" rx="3" fill="${p.pink}" opacity="0.9" />
    <text x="66" y="176.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" letter-spacing="1.1" fill="#ffffff">VERIFIED</text>

    <!-- Identity & Bio -->
    <text x="168" y="88" font-family="${DISPLAY_STACK}" font-size="28" font-weight="900" letter-spacing="1.8" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="85" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.cyan}">@${escapeXml(truncate(username, 14))} · ${escapeXml(truncate(role, 12))} · ${escapeXml(truncate(location, 12))}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bio)}</text>

    ${tiles}
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGtaViHeistsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const topTracks: TrackItem[] = config.tracks.slice(0, 4);
  const districts = ['OCEAN BEACH', 'VICE POINT', 'STARFISH ISL', 'LEONIDA KEYS'];
  const accents = [p.pink, p.cyan, p.coral, p.gold];

  const cards = topTracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 66 + row * 136;
      const cw = 394;
      const ch = 122;
      const accent = accents[i % 4];
      const district = districts[i % 4];
      const descLines = wrapLines(
        track.description || 'High-stakes open-source Vice City build.',
        48,
        2
      );

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        <rect x="${cx}" y="${cy}" width="${cw}" height="2" rx="1" fill="${accent}" opacity="0.7" />
        ${renderArtDecoCorner(cx + 5, cy + 6, cw - 10, ch - 11, accent)}

        <text x="${cx + 18}" y="${cy + 26}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.5" fill="${accent}">HEIST 0${i + 1} // ${district}</text>
        <text x="${cx + cw - 18}" y="${cy + 26}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.gold}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 18}" y1="${cy + 35}" x2="${cx + cw - 18}" y2="${cy + 35}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 18}" y="${cy + 57}" font-family="${DISPLAY_STACK}" font-size="20" font-weight="800" letter-spacing="1" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 18}" y="${cy + 77}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(descLines[0] || '')}</text>
        ${descLines[1] ? `<text x="${cx + 18}" y="${cy + 93}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(descLines[1])}</text>` : ''}

        <circle cx="${cx + 22}" cy="${cy + 109}" r="3.5" fill="${track.languageColor || accent}" />
        <text x="${cx + 32}" y="${cy + 112.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.9" fill="${p.ink}">${escapeXml(truncate(track.language || 'CODE', 16).toUpperCase())}</text>
        <text x="${cx + cw - 18}" y="${cy + 112.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${p.cash}">PAYOUT READY</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GTA Active Heists">
  <defs>
    <clipPath id="gta-heists-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-h-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.pink}" />
      <stop offset="50%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
  </defs>

  <g clip-path="url(#gta-heists-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="${W}" height="3" fill="url(#gta-h-grad)" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">ACTIVE HEISTS</text>
    <text x="166" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.pink}">// JOB 01 — 04</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.cyan}">LEONIDA DISTRICTS</text>

    ${cards}
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGtaViSkillsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 74 + genres.length * rowH + 18);
  const statLabels = ['CODING', 'HACKING', 'DRIVING', 'STEALTH', 'STAMINA', 'LUCK'];

  const animCss = config.animateReels
    ? `<style>
    @keyframes gtaStatGlow {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .gta-tip { animation: gtaStatGlow 2.1s ease-in-out infinite; }
  </style>`
    : '';

  const rows = genres
    .map((g, i) => {
      const ry = 64 + i * rowH;
      const statTag = statLabels[i % statLabels.length];
      const fillColor = i === 0 ? p.pink : i === 1 ? p.cyan : i === 2 ? p.coral : g.color || p.gold;
      const totalSegs = 10;
      const litSegs = Math.max(1, Math.min(totalSegs, Math.round(g.percent / 10)));
      const tier = g.percent >= 45 ? 'MAX' : g.percent >= 20 ? 'PRO' : 'VET';

      // Classic GTA 10-segment character stat bar
      const segs = Array.from({ length: totalSegs }, (_, si) => {
        const bx = 264 + si * 46;
        const by = ry + 11.5;
        const lit = si < litSegs;
        const isTip = si === litSegs - 1;
        return `<rect class="${isTip ? 'gta-tip' : ''}" x="${bx}" y="${by}" width="41" height="13" rx="2" fill="${lit ? fillColor : p.barTrack}" opacity="${lit ? '0.94' : '0.7'}" />`;
      }).join('');

      return `<g>
        <rect x="28" y="${ry}" width="804" height="36" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="36" y="${ry + 7}" width="72" height="22" rx="4" fill="${p.surfaceAlt}" stroke="${fillColor}" stroke-width="1" />
        <text x="72" y="${ry + 21.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${fillColor}">${statTag}</text>

        <text x="122" y="${ry + 22.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 14))}</text>

        ${segs}

        <text x="768" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
        <text x="818" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1" fill="${p.gold}">${tier}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GTA Character Skills">
  <defs>
    <clipPath id="gta-skills-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-s-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.pink}" />
      <stop offset="50%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
  </defs>
  ${animCss}

  <g clip-path="url(#gta-skills-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="${W}" height="3" fill="url(#gta-s-grad)" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">CHARACTER SKILLS</text>
    <text x="196" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.pink}">// LANGUAGE STAT BARS</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.cyan}">10-SEGMENT METERS</text>

    ${rows}
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGtaViWantedSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 252;
  const bars = config.weeklyBars.length === 52 ? config.weeklyBars : new Array(52).fill(1);
  const last26 = bars.slice(26);
  const maxWeek = Math.max(1, ...last26);
  const wanted = computeWantedStars(config);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = last26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const hash = ((col * 19 + row * 29 + weekVal * 11) % 100) / 100;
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
        `<rect class="${isPeak ? 'gta-peak' : ''}" x="${cx}" y="${cy}" width="15.5" height="15.5" rx="3" fill="${p.heat[level]}" />`
      );
    }
  }

  const legendSwatches = p.heat
    .map((color, idx) => {
      const lx = 404 + idx * 17;
      return `<rect x="${lx}" y="217" width="12" height="12" rx="2.5" fill="${color}" />`;
    })
    .join('');

  const animCss = config.animateReels
    ? `<style>
    @keyframes gtaPeakPulse {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    .gta-peak { animation: gtaPeakPulse 2.3s ease-in-out infinite; }
    .star-0 { animation: gtaPeakPulse 2s ease-in-out 0s infinite; }
    .star-1 { animation: gtaPeakPulse 2s ease-in-out 0.55s infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GTA Vice Heat Log">
  <defs>
    <clipPath id="gta-wanted-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-w-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.pink}" />
      <stop offset="50%" stop-color="${p.coral}" />
      <stop offset="100%" stop-color="${p.cyan}" />
    </linearGradient>
  </defs>
  ${animCss}

  <g clip-path="url(#gta-wanted-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="${W}" height="3" fill="url(#gta-w-grad)" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">VICE HEAT LOG</text>
    <text x="172" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.pink}">// 26-WEEK ACTIVITY</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.gold}">LEONIDA PD FEED</text>

    ${cells.join('\n')}

    <text x="28" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">26 WEEKS AGO</text>
    <text x="394" y="227" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">COOL</text>
    ${legendSwatches}
    <text x="494" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${p.gold}">5-STAR</text>

    <!-- Right Column: Wanted Level Showcase -->
    <rect x="566" y="66" width="266" height="72" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
    <rect x="566" y="66" width="266" height="3" rx="1.5" fill="url(#gta-w-grad)" />
    <text x="582" y="88" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.6" fill="${p.inkSubtle}">WANTED LEVEL</text>
    <text x="816" y="88" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1" fill="${p.pink}">HEAT ${wanted}/5</text>
    ${renderWantedRow(600, 114, wanted, 11.5, 48, p.gold, p.barTrack, config.animateReels)}

    <!-- 3 Vice Activity Stat Tiles -->
    <rect x="566" y="150" width="84" height="78" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="576" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">HOT</text>
    <text x="576" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">STREAK</text>
    <text x="576" y="212" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.pink}">${config.currentStreak}d</text>

    <rect x="657" y="150" width="84" height="78" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="667" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">MAX</text>
    <text x="667" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">STREAK</text>
    <text x="667" y="212" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.gold}">${config.longestStreak}d</text>

    <rect x="748" y="150" width="84" height="78" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="758" y="168" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">TOTAL</text>
    <text x="758" y="179" font-family="${MONO_STACK}" font-size="8" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">JOBS</text>
    <text x="758" y="212" font-family="${MONO_STACK}" font-size="18" font-weight="800" fill="${p.cyan}">${config.totalContributions.toLocaleString()}</text>
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateAllGtaViSvgs(config: MixtapeConfig): GeneratedGtaViBundle {
  return {
    'gtavi-hero.svg': generateGtaViHeroSvg(config),
    'gtavi-dossier.svg': generateGtaViDossierSvg(config),
    'gtavi-heists.svg': generateGtaViHeistsSvg(config),
    'gtavi-skills.svg': generateGtaViSkillsSvg(config),
    'gtavi-wanted.svg': generateGtaViWantedSvg(config),
  };
}
