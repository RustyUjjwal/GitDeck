import { AnimeStyleId, MixtapeConfig } from '../../types/studio';

export interface GeneratedAnimeBundle {
  'anime-hero.svg': string;
  'anime-character.svg': string;
  'anime-arcs.svg': string;
  'anime-abilities.svg': string;
  'anime-episodes.svg': string;
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

interface AnimeVisualTheme {
  isInk: boolean;
  skyTop: string;
  skyMid: string;
  skyBot: string;
  cardBg: string;
  cardAlt: string;
  panelBg: string;
  border: string;
  borderSubtle: string;
  inkRule: string;
  heading: string;
  body: string;
  muted: string;
  primary: string;
  secondary: string;
  gold: string;
  petalA: string;
  petalB: string;
  fujiFill: string;
  fujiSnow: string;
  cityFill: string;
  cityWin: string;
  toriiFill: string;
  toriiDark: string;
  moonFill: string;
  screentoneDot: string;
  screentoneOpacity: string;
  heatmap: [string, string, string, string, string];
  heatmapBorder: string;
  barTrack: string;
  barColors: [string, string, string, string, string, string];
}

function getAnimeTheme(styleId?: AnimeStyleId): AnimeVisualTheme {
  if (styleId === 'manga-ink') {
    return {
      isInk: true,
      skyTop: '#f7f4ec',
      skyMid: '#f2ede1',
      skyBot: '#ebe4d4',
      cardBg: '#f7f4ec',
      cardAlt: '#efeae0',
      panelBg: '#ffffff',
      border: '#141416',
      borderSubtle: '#c8c0b0',
      inkRule: '#141416',
      heading: '#111113',
      body: '#2c2c30',
      muted: '#5c5852',
      primary: '#dc2626',
      secondary: '#141416',
      gold: '#b45309',
      petalA: '#dc2626',
      petalB: '#141416',
      fujiFill: '#242428',
      fujiSnow: '#f7f4ec',
      cityFill: '#18181b',
      cityWin: '#f7f4ec',
      toriiFill: '#dc2626',
      toriiDark: '#991b1b',
      moonFill: '#dc2626',
      screentoneDot: '#141416',
      screentoneOpacity: '0.11',
      heatmap: ['#ebe5d8', '#d4cdc0', '#969087', '#3f3d3a', '#dc2626'],
      heatmapBorder: '#cfc7b8',
      barTrack: '#e3dcd0',
      barColors: ['#141416', '#dc2626', '#27272a', '#b91c1c', '#3f3f46', '#991b1b'],
    };
  }

  return {
    isInk: false,
    skyTop: '#090b1c',
    skyMid: '#141332',
    skyBot: '#29173d',
    cardBg: '#0c0e21',
    cardAlt: '#131530',
    panelBg: '#151735',
    border: '#342c5c',
    borderSubtle: '#252147',
    inkRule: '#4a3d7a',
    heading: '#faf7ff',
    body: '#d8d2eb',
    muted: '#988eb8',
    primary: '#f43f5e',
    secondary: '#f9a8d4',
    gold: '#fbbf24',
    petalA: '#f9a8d4',
    petalB: '#fbcfe8',
    fujiFill: '#1c193f',
    fujiSnow: '#e9d5ff',
    cityFill: '#101028',
    cityWin: '#fbbf24',
    toriiFill: '#e11d48',
    toriiDark: '#9f1239',
    moonFill: '#fef3c7',
    screentoneDot: '#f9a8d4',
    screentoneOpacity: '0.07',
    heatmap: ['#141630', '#3d1d4f', '#8a2356', '#f43f5e', '#fbcfe8'],
    heatmapBorder: '#232044',
    barTrack: '#1c1a3d',
    barColors: ['#f43f5e', '#f9a8d4', '#fbbf24', '#a78bfa', '#38bdf8', '#fb7185'],
  };
}

function esc(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncate(value: string, max: number): string {
  const s = String(value ?? '').trim();
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length >= maxLines) break;
      }
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines) {
    const joined = lines.join(' ');
    const original = words.join(' ');
    if (joined.length < original.length && !lines[maxLines - 1].endsWith('…')) {
      lines[maxLines - 1] = truncate(lines[maxLines - 1], maxChars);
    }
  }
  return lines;
}

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}K`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return n.toLocaleString();
}

function renderHankoStamp(x: number, y: number, kanji: string, color: string): string {
  return `<g transform="translate(${x}, ${y}) rotate(-4)">
    <rect x="0" y="0" width="28" height="28" rx="4" fill="none" stroke="${color}" stroke-width="2" />
    <rect x="3" y="3" width="22" height="22" rx="2" fill="none" stroke="${color}" stroke-width="0.9" opacity="0.7" />
    <text x="14" y="19.5" text-anchor="middle" font-family="${SANS_STACK}" font-size="14" font-weight="900" fill="${color}">${kanji}</text>
  </g>`;
}

function renderAnimeCrest(slotIdx: number, x: number, y: number, color: string, bg: string): string {
  const kind = slotIdx % 4;
  if (kind === 0) {
    // Stylized Katana & Slash Crest
    return `<g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${bg}" stroke="${color}" stroke-width="1.3" />
      <path d="M 7 25 L 24 8 L 26 7 L 25 10 L 10 25 Z" fill="${color}" />
      <line x1="8" y1="20" x2="13" y2="25" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="22" cy="22" r="2" fill="${color}" opacity="0.65" />
    </g>`;
  }
  if (kind === 1) {
    // 5-Petal Sakura Crest
    return `<g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${bg}" stroke="${color}" stroke-width="1.3" />
      <g transform="translate(16, 16)" fill="${color}">
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(72)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(144)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(216)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(288)" />
        <circle cx="0" cy="0" r="2.2" fill="${bg}" />
      </g>
    </g>`;
  }
  if (kind === 2) {
    // Four-Point Shuriken Star
    return `<g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${bg}" stroke="${color}" stroke-width="1.3" />
      <path d="M 16 5 L 19 13 L 27 16 L 19 19 L 16 27 L 13 19 L 5 16 L 13 13 Z" fill="${color}" />
      <circle cx="16" cy="16" r="3" fill="${bg}" />
    </g>`;
  }
  // Lightning Kunai / Spark Emblem
  return `<g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="32" height="32" rx="6" fill="${bg}" stroke="${color}" stroke-width="1.3" />
    <polygon points="18,5 9,17 15,17 13,27 23,14 17,14" fill="${color}" />
  </g>`;
}

function generateAnimeHeroSvg(config: MixtapeConfig): string {
  const t = getAnimeTheme(config.animeStyleId);
  const W = 860;
  const H = 376;
  const username = config.username.trim() || 'developer';
  const displayName = truncate(config.displayName.trim() || username, 24);
  const roleLine =
    [config.role.trim(), config.location.trim()].filter(Boolean).join(' · ') ||
    'Anime Studio Protagonist';
  const featuredRepo = config.tracks[0]?.name || 'main-arc';
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'AN';

  const animCss = config.animateReels
    ? `<style>
    @keyframes anPetalDriftA {
      0% { transform: translate(0px, -20px) rotate(0deg); opacity: 0; }
      12% { opacity: 0.92; }
      85% { opacity: 0.85; }
      100% { transform: translate(-150px, 270px) rotate(220deg); opacity: 0; }
    }
    @keyframes anPetalDriftB {
      0% { transform: translate(0px, -16px) rotate(25deg); opacity: 0; }
      15% { opacity: 0.85; }
      82% { opacity: 0.8; }
      100% { transform: translate(-190px, 250px) rotate(-190deg); opacity: 0; }
    }
    @keyframes anLanternSway {
      0%, 100% { transform: rotate(-3.2deg); }
      50% { transform: rotate(3.2deg); }
    }
    @keyframes anStarTwinkle {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    @keyframes anProgress {
      0% { transform: scaleX(0.18); }
      50% { transform: scaleX(0.84); }
      100% { transform: scaleX(0.18); }
    }
    .an-p1 { animation: anPetalDriftA 9.5s linear infinite; }
    .an-p2 { animation: anPetalDriftB 11.2s linear infinite; }
    .an-lantern { animation: anLanternSway 4.2s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
    .an-star { animation: anStarTwinkle 3.2s ease-in-out infinite; }
    .an-bar { animation: anProgress 14s ease-in-out infinite; transform-box: fill-box; transform-origin: left center; }
  </style>`
    : '';

  const stars = [
    [108, 52, 4.5, '0s'],
    [224, 38, 3.2, '0.7s'],
    [352, 64, 4.0, '1.4s'],
    [470, 42, 3.6, '0.3s'],
    [548, 86, 4.8, '1.9s'],
    [296, 98, 2.8, '1.1s'],
  ] as const;

  const starsMarkup = t.isInk
    ? // Manga diagonal speed-lines radiating behind top-right panel
      `<g stroke="#141416" stroke-opacity="0.14" stroke-width="1.2">
        <line x1="650" y1="0" x2="430" y2="180" />
        <line x1="710" y1="0" x2="495" y2="210" />
        <line x1="780" y1="0" x2="560" y2="230" />
        <line x1="860" y1="20" x2="620" y2="250" />
        <line x1="860" y1="88" x2="650" y2="265" />
        <line x1="590" y1="0" x2="380" y2="140" />
      </g>`
    : stars
        .map(
          ([sx, sy, sr, delay]) =>
            `<path class="an-star" style="animation-delay:${delay}" d="M ${sx} ${sy - sr} L ${sx + sr * 0.28} ${sy - sr * 0.28} L ${sx + sr} ${sy} L ${sx + sr * 0.28} ${sy + sr * 0.28} L ${sx} ${sy + sr} L ${sx - sr * 0.28} ${sy + sr * 0.28} L ${sx - sr} ${sy} L ${sx - sr * 0.28} ${sy - sr * 0.28} Z" fill="#fef3c7" />`
        )
        .join('');

  const petals = [
    { x: 250, y: 12, cls: 'an-p1', delay: '0s', fill: t.petalA, scale: 1.0 },
    { x: 410, y: 20, cls: 'an-p2', delay: '1.8s', fill: t.petalB, scale: 0.88 },
    { x: 560, y: 8, cls: 'an-p1', delay: '3.6s', fill: t.petalA, scale: 1.1 },
    { x: 700, y: 16, cls: 'an-p2', delay: '5.1s', fill: t.petalB, scale: 0.92 },
    { x: 820, y: 28, cls: 'an-p1', delay: '2.4s', fill: t.petalA, scale: 0.85 },
    { x: 320, y: 6, cls: 'an-p2', delay: '6.8s', fill: t.petalB, scale: 0.95 },
    { x: 640, y: 4, cls: 'an-p1', delay: '7.5s', fill: t.petalA, scale: 0.8 },
  ];

  const petalsMarkup = petals
    .map(
      (p) => `<g transform="translate(${p.x}, ${p.y})">
        <path class="${p.cls}" style="animation-delay:${p.delay}" d="M 0 0 C ${5 * p.scale} ${-3 * p.scale}, ${11 * p.scale} ${1 * p.scale}, ${9 * p.scale} ${6 * p.scale} C ${6 * p.scale} ${10 * p.scale}, ${-1 * p.scale} ${8 * p.scale}, 0 0 Z" fill="${p.fill}" opacity="${t.isInk ? '0.68' : '0.88'}" />
      </g>`
    )
    .join('');

  const portraitX = 638;
  const portraitY = 74;
  const portraitW = 176;
  const portraitH = 196;

  const portraitContent = config.avatarDataUri
    ? `<image href="${esc(config.avatarDataUri)}" x="${portraitX}" y="${portraitY}" width="${portraitW}" height="${portraitH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#an-hero-avatar)" />`
    : `<rect x="${portraitX}" y="${portraitY}" width="${portraitW}" height="${portraitH}" fill="${t.panelBg}" clip-path="url(#an-hero-avatar)" />
       <circle cx="${portraitX + portraitW / 2}" cy="${portraitY + 86}" r="42" fill="none" stroke="${t.primary}" stroke-width="2" />
       <path d="M ${portraitX + 26} ${portraitY + 158} L ${portraitX + 150} ${portraitY + 34}" stroke="${t.primary}" stroke-width="1.6" opacity="0.45" />
       <text x="${portraitX + portraitW / 2}" y="${portraitY + 98}" text-anchor="middle" font-family="${SANS_STACK}" font-size="36" font-weight="900" fill="${t.heading}">${esc(initials)}</text>
       <text x="${portraitX + portraitW / 2}" y="${portraitY + 154}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${t.primary}">PROTAGONIST</text>`;

  const skylineBuildings = [
    [280, 266, 26, 62],
    [310, 248, 30, 80],
    [344, 272, 22, 56],
    [370, 242, 34, 86],
    [408, 258, 24, 70],
    [436, 232, 30, 96],
    [470, 264, 28, 64],
    [502, 246, 36, 82],
    [542, 260, 28, 68],
    [574, 238, 32, 90],
    [610, 268, 24, 60],
  ];

  const skylineMarkup = skylineBuildings
    .map(([bx, by, bw, bh], i) => {
      const winY = by + 10;
      const win =
        i % 2 === 0
          ? `<rect x="${bx + 6}" y="${winY}" width="4" height="5" fill="${t.cityWin}" opacity="0.7" />
             <rect x="${bx + bw - 10}" y="${winY + 12}" width="4" height="5" fill="${t.cityWin}" opacity="0.55" />`
          : `<rect x="${bx + 8}" y="${winY + 6}" width="5" height="4" fill="${t.cityWin}" opacity="0.6" />`;
      return `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${t.cityFill}" />${win}`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(displayName)} Anime Studio Opening Card">
  <defs>
    <linearGradient id="an-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.skyTop}" />
      <stop offset="58%" stop-color="${t.skyMid}" />
      <stop offset="100%" stop-color="${t.skyBot}" />
    </linearGradient>
    <linearGradient id="an-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.primary}" />
      <stop offset="100%" stop-color="${t.isInk ? '#141416' : t.gold}" />
    </linearGradient>
    <pattern id="an-screentone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.15" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
    <clipPath id="an-hero-clip">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" />
    </clipPath>
    <clipPath id="an-hero-avatar">
      <polygon points="${portraitX + 12},${portraitY} ${portraitX + portraitW},${portraitY} ${portraitX + portraitW},${portraitY + portraitH - 12} ${portraitX + portraitW - 12},${portraitY + portraitH} ${portraitX},${portraitY + portraitH} ${portraitX},${portraitY + 12}" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#an-hero-clip)">
    <!-- Anime Twilight / Manga Sky Backdrop -->
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#an-sky)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#an-screentone)" />

    <!-- Stars or Manga Speed-Lines -->
    ${starsMarkup}

    <!-- Rising Moon / Crimson Manga Sun Disc -->
    <circle cx="516" cy="116" r="46" fill="${t.moonFill}" opacity="${t.isInk ? '0.92' : '0.95'}" />
    ${
      t.isInk
        ? ''
        : `<circle cx="530" cy="106" r="40" fill="${t.skyMid}" opacity="0.2" />`
    }

    <!-- Mount Fuji Silhouette -->
    <path d="M 332 328 L 478 188 L 516 188 L 664 328 Z" fill="${t.fujiFill}" />
    <path d="M 454 211 L 478 188 L 516 188 L 540 211 L 522 204 L 508 214 L 496 202 L 481 213 L 467 204 Z" fill="${t.fujiSnow}" />

    <!-- Distant Tokyo Skyline -->
    ${skylineMarkup}

    <!-- Left Shrine Hill & Crisp Vermilion Torii Gate -->
    <path d="M 0 328 L 0 264 Q 94 248 210 286 L 284 328 Z" fill="${t.isInk ? '#26262a' : '#11102a'}" />
    <g transform="translate(56, 206)">
      <!-- Kasagi (Top Curved Lintel) -->
      <path d="M -8 4 Q 44 -4 96 4 L 92 12 Q 44 6 -4 12 Z" fill="${t.toriiFill}" />
      <rect x="2" y="12" width="84" height="4" fill="${t.toriiDark}" />
      <!-- Nuki (Lower Tie Beam) -->
      <rect x="4" y="24" width="80" height="7" fill="${t.toriiFill}" />
      <!-- Center Gakuzuka Plaque -->
      <rect x="39" y="13" width="10" height="14" fill="${t.toriiDark}" />
      <!-- Two Pillars -->
      <rect x="16" y="14" width="9" height="78" fill="${t.toriiFill}" />
      <rect x="63" y="14" width="9" height="78" fill="${t.toriiFill}" />
      <rect x="14" y="84" width="13" height="8" fill="${t.isInk ? '#141416' : '#090b1c'}" />
      <rect x="61" y="84" width="13" height="8" fill="${t.isInk ? '#141416' : '#090b1c'}" />
    </g>

    <!-- Hanging Shrine Wire & Gently Swaying Chochin Lanterns -->
    <path d="M 0 58 Q 220 96 472 52" fill="none" stroke="${t.isInk ? '#141416' : '#4a3d7a'}" stroke-width="1.3" />
    <g class="an-lantern" transform="translate(154, 74)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="${t.inkRule}" stroke-width="1.2" />
      <rect x="-8" y="9" width="16" height="22" rx="7" fill="${t.primary}" stroke="${t.isInk ? '#141416' : '#fef3c7'}" stroke-width="1.1" />
      <line x1="-7" y1="16" x2="7" y2="16" stroke="${t.toriiDark}" stroke-width="0.9" />
      <line x1="-7" y1="24" x2="7" y2="24" stroke="${t.toriiDark}" stroke-width="0.9" />
      <rect x="-5" y="7" width="10" height="3" fill="${t.isInk ? '#141416' : '#1f1638'}" />
      <rect x="-5" y="30" width="10" height="3" fill="${t.isInk ? '#141416' : '#1f1638'}" />
    </g>
    <g class="an-lantern" style="animation-delay: 1.1s" transform="translate(362, 68)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="${t.inkRule}" stroke-width="1.2" />
      <rect x="-7" y="8" width="14" height="19" rx="6" fill="${t.isInk ? '#dc2626' : '#fbbf24'}" stroke="${t.isInk ? '#141416' : '#fef3c7'}" stroke-width="1.1" />
      <line x1="-6" y1="14" x2="6" y2="14" stroke="${t.toriiDark}" stroke-width="0.8" />
      <line x1="-6" y1="21" x2="6" y2="21" stroke="${t.toriiDark}" stroke-width="0.8" />
      <rect x="-4" y="6" width="8" height="2.8" fill="${t.isInk ? '#141416' : '#1f1638'}" />
      <rect x="-4" y="26.5" width="8" height="2.8" fill="${t.isInk ? '#141416' : '#1f1638'}" />
    </g>

    <!-- Drifting Sakura Petals -->
    ${petalsMarkup}

    <!-- Top Opening Credit Header -->
    <g transform="translate(32, 24)">
      <rect x="0" y="0" width="4" height="24" fill="${t.primary}" />
      <text x="14" y="10" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.6" fill="${t.primary}">第 01 話 · OPENING</text>
      <text x="14" y="23" font-family="${MONO_STACK}" font-size="9" font-weight="600" letter-spacing="0.8" fill="${t.muted}">@${esc(username)} · SEASON ${new Date().getFullYear()}</text>
    </g>

    <!-- Top-Right Handle Ticket -->
    <g transform="translate(658, 22)">
      <polygon points="8,0 170,0 170,22 162,30 0,30 0,8" fill="${t.panelBg}" stroke="${t.border}" stroke-width="1.4" />
      <text x="85" y="19" text-anchor="middle" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${t.heading}">EP. ${String(config.repoCount).padStart(2, '0')} · ON AIR</text>
    </g>

    <!-- Hero Title Card Plate (Left Foreground, Crisp High Contrast) -->
    <g transform="translate(32, 118)">
      <polygon points="0,0 426,0 440,14 440,146 14,146 0,132" fill="${t.cardBg}" fill-opacity="${t.isInk ? '0.96' : '0.92'}" stroke="${t.border}" stroke-width="${t.isInk ? '2.2' : '1.5'}" />
      <rect x="0" y="0" width="426" height="3.5" fill="url(#an-accent)" />

      <!-- Hanko Stamp -->
      ${renderHankoStamp(394, 18, '創', t.primary)}

      <text x="22" y="34" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.primary}">MAIN PROTAGONIST</text>
      <text x="22" y="72" font-family="${SANS_STACK}" font-size="${displayName.length > 16 ? 23 : displayName.length > 12 ? 27 : 31}" font-weight="900" letter-spacing="-0.6" fill="${t.heading}">${esc(truncate(displayName, 20))}</text>
      <text x="22" y="96" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${t.muted}">${esc(truncate(roleLine, 36))}</text>

      <line x1="22" y1="110" x2="416" y2="110" stroke="${t.borderSubtle}" stroke-width="1" />
      <text x="22" y="131" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${t.body}">★ ${esc(formatCompact(config.totalStars))} STARS</text>
      <text x="154" y="131" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${t.body}">${esc(formatCompact(config.totalContributions))} FRAMES</text>
      <text x="292" y="131" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${t.primary}">${config.tracks.length} ARCS</text>
    </g>

    <!-- Right-Side Angled Manga Eyecatch Character Frame -->
    <polygon points="${portraitX + 16},${portraitY + 6} ${portraitX + portraitW + 6},${portraitY + 6} ${portraitX + portraitW + 6},${portraitY + portraitH - 6} ${portraitX + portraitW - 6},${portraitY + portraitH + 6} ${portraitX + 6},${portraitY + portraitH + 6} ${portraitX + 6},${portraitY + 16}" fill="${t.primary}" opacity="${t.isInk ? '1' : '0.85'}" />
    ${portraitContent}
    <polygon points="${portraitX + 12},${portraitY} ${portraitX + portraitW},${portraitY} ${portraitX + portraitW},${portraitY + portraitH - 12} ${portraitX + portraitW - 12},${portraitY + portraitH} ${portraitX},${portraitY + portraitH} ${portraitX},${portraitY + 12}" fill="none" stroke="${t.isInk ? '#141416' : '#faf7ff'}" stroke-width="2" />
    <rect x="${portraitX + 16}" y="${portraitY + portraitH - 12}" width="144" height="22" rx="3" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.3" />
    <text x="${portraitX + portraitW / 2}" y="${portraitY + portraitH + 2.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.primary}">LVL ${Math.max(1, config.yearsActive * 5 + config.repoCount)}</text>

    <!-- Bottom Anime Broadcast Player Bar -->
    <rect x="0" y="${H - 48}" width="${W}" height="48" fill="${t.cardBg}" />
    <line x1="0" y1="${H - 48}" x2="${W}" y2="${H - 48}" stroke="${t.border}" stroke-width="${t.isInk ? '2' : '1.2'}" />
    <rect x="28" y="${H - 36}" width="320" height="4" rx="2" fill="${t.barTrack}" />
    <rect class="an-bar" x="28" y="${H - 36}" width="320" height="4" rx="2" fill="url(#an-accent)" />
    <text x="28" y="${H - 15}" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${t.heading}">♪ NOW AIRING: <tspan fill="${t.primary}">${esc(truncate(featuredRepo, 26))}</tspan></text>
    <text x="${W - 28}" y="${H - 15}" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.muted}">ANIME STUDIO · 24 FPS</text>
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${t.border}" stroke-width="${t.isInk ? '2.5' : '1.6'}" />
</svg>`;
}

function generateAnimeCharacterSvg(config: MixtapeConfig): string {
  const t = getAnimeTheme(config.animeStyleId);
  const W = 860;
  const H = 204;
  const username = config.username.trim() || 'developer';
  const displayName = truncate(config.displayName.trim() || username, 32);
  const bioLines = wrapLines(
    config.bio || 'Shipping resilient software arcs and open-source tools.',
    64,
    2
  );
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'AN';

  const avX = 28;
  const avY = 30;
  const avSize = 114;

  const avatarMarkup = config.avatarDataUri
    ? `<image href="${esc(config.avatarDataUri)}" x="${avX}" y="${avY}" width="${avSize}" height="${avSize}" preserveAspectRatio="xMidYMid slice" clip-path="url(#an-char-clip)" />`
    : `<rect x="${avX}" y="${avY}" width="${avSize}" height="${avSize}" rx="8" fill="${t.panelBg}" />
       <text x="${avX + avSize / 2}" y="${avY + avSize / 2 + 12}" text-anchor="middle" font-family="${SANS_STACK}" font-size="34" font-weight="900" fill="${t.primary}">${esc(initials)}</text>`;

  const stats = [
    { label: 'EPISODES', value: formatCompact(config.repoCount), accent: t.heading },
    { label: 'APPLAUSE', value: formatCompact(config.totalStars), accent: t.primary },
    { label: 'FRAMES', value: formatCompact(config.totalContributions), accent: t.heading },
    { label: 'NAKAMA', value: formatCompact(config.followers), accent: t.heading },
  ];

  const statCells = stats
    .map((st, idx) => {
      const sx = 166 + idx * 168;
      return `
      <g transform="translate(${sx}, 134)">
        <polygon points="7,0 156,0 156,41 149,48 0,48 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk ? '1.6' : '1.1'}" />
        <text x="12" y="18" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">${st.label}</text>
        <text x="12" y="38" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${st.accent}">${esc(st.value)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Character Sheet — ${esc(displayName)}">
  <defs>
    <pattern id="an-char-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
    <clipPath id="an-char-clip">
      <rect x="${avX}" y="${avY}" width="${avSize}" height="${avSize}" rx="8" />
    </clipPath>
  </defs>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk ? '2.4' : '1.5'}" />
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="url(#an-char-tone)" />

  <!-- Top Japanese Production Header Strip -->
  <text x="166" y="34" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.primary}">設定資料 · CHARACTER SHEET</text>
  <line x1="382" y1="30" x2="782" y2="30" stroke="${t.borderSubtle}" stroke-width="1.2" />
  ${renderHankoStamp(804, 18, '印', t.primary)}

  <!-- Framed Portrait Bust + Class Tag -->
  <rect x="${avX + 4}" y="${avY + 4}" width="${avSize}" height="${avSize}" rx="8" fill="${t.primary}" opacity="${t.isInk ? '1' : '0.85'}" />
  ${avatarMarkup}
  <rect x="${avX}" y="${avY}" width="${avSize}" height="${avSize}" rx="8" fill="none" stroke="${t.border}" stroke-width="${t.isInk ? '2.2' : '1.6'}" />
  <rect x="${avX + 10}" y="${avY + avSize + 14}" width="${avSize - 20}" height="22" rx="4" fill="${t.panelBg}" stroke="${t.border}" stroke-width="1.2" />
  <text x="${avX + avSize / 2}" y="${avY + avSize + 28.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${t.primary}">@${esc(truncate(username, 12))}</text>

  <!-- Name, Role & Catchphrase -->
  <text x="166" y="68" font-family="${SANS_STACK}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="${t.heading}">${esc(displayName)}</text>
  <text x="166" y="92" font-family="${SANS_STACK}" font-size="13" fill="${t.body}">${esc(bioLines[0] || '')}</text>
  ${
    bioLines[1]
      ? `<text x="166" y="111" font-family="${SANS_STACK}" font-size="13" fill="${t.muted}">${esc(bioLines[1])}</text>`
      : `<text x="166" y="111" font-family="${MONO_STACK}" font-size="10.5" fill="${t.muted}">${esc(
          [config.role.trim(), config.location.trim(), `${config.yearsActive} yrs active`]
            .filter(Boolean)
            .join(' · ')
        )}</text>`
  }

  ${statCells}
</svg>`;
}

function generateAnimeArcsSvg(config: MixtapeConfig): string {
  const t = getAnimeTheme(config.animeStyleId);
  const W = 860;
  const H = 342;
  const featured = config.tracks.slice(0, 4);

  const panels = featured
    .map((repo, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const px = col === 0 ? 26 : 440;
      const py = row === 0 ? 64 : 198;
      const pw = 394;
      const ph = 118;
      const descLines = wrapLines(repo.description || 'Featured repository episode arc.', 42, 2);
      const langColor = repo.languageColor || t.primary;
      const epCode = `EP.0${idx + 1}`;
      const crestColor = t.isInk ? (idx % 2 === 0 ? '#dc2626' : '#141416') : t.barColors[idx % 6];

      return `
      <g transform="translate(${px}, ${py})">
        <!-- Crisp Manga Panel Shadow Offset -->
        <polygon points="12,4 ${pw + 4},4 ${pw + 4},${ph - 8} ${pw - 8},${ph + 4} 4,${ph + 4} 4,14" fill="${t.isInk ? '#141416' : '#060714'}" opacity="${t.isInk ? '0.92' : '0.7'}" />
        <polygon points="10,0 ${pw},0 ${pw},${ph - 10} ${pw - 10},${ph} 0,${ph} 0,10" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk ? '2' : '1.35'}" />

        <!-- Episode Header Stripe -->
        <rect x="18" y="0" width="64" height="3.2" fill="${crestColor}" />

        <!-- Custom Anime Slot Crest -->
        ${renderAnimeCrest(idx, 18, 18, crestColor, t.cardBg)}

        <text x="62" y="29" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.primary}">${epCode}</text>
        <text x="${pw - 18}" y="29" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${t.gold}">★ ${esc(formatCompact(repo.stars))}</text>

        <text x="62" y="49" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${t.heading}">${esc(truncate(repo.name, 25))}</text>

        <text x="18" y="72" font-family="${SANS_STACK}" font-size="11.5" fill="${t.body}">${esc(descLines[0] || '')}</text>
        ${descLines[1] ? `<text x="18" y="88" font-family="${SANS_STACK}" font-size="11.5" fill="${t.muted}">${esc(descLines[1])}</text>` : ''}

        <circle cx="22" cy="${ph - 14}" r="3.6" fill="${esc(langColor)}" />
        <text x="32" y="${ph - 10.5}" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${t.body}">${esc(truncate(repo.language || 'Code', 18))}</text>
        <text x="${pw - 18}" y="${ph - 10.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="0.9" fill="${t.muted}">ARC COMPLETE</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Featured Arcs — Episodes 01 to 04">
  <defs>
    <pattern id="an-arcs-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk ? '2.4' : '1.5'}" />
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="url(#an-arcs-tone)" />

  <text x="26" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">第 01–04 話 · FEATURED ARCS</text>
  <line x1="254" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${W - 26}" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">${featured.length} EPISODES</text>

  ${panels}
</svg>`;
}

function generateAnimeAbilitiesSvg(config: MixtapeConfig): string {
  const t = getAnimeTheme(config.animeStyleId);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 34;
  const H = Math.max(204, 78 + genres.length * rowH + 20);
  const barX = 228;
  const barMaxW = 524;
  const ranks = ['S', 'A+', 'A', 'B+', 'B', 'C'];

  const animCss = config.animateReels
    ? `<style>
    @keyframes anGaugeShine {
      0%, 100% { opacity: 0.25; }
      50% { opacity: 0.7; }
    }
    .an-shine { animation: anGaugeShine 2.8s ease-in-out infinite; }
  </style>`
    : '';

  const rows = genres
    .map((g, idx) => {
      const y = 78 + idx * rowH;
      const pct = Math.max(2, Math.min(100, g.percent));
      const fillW = Math.max(20, Math.round((pct / 100) * barMaxW));
      const rank = ranks[idx] || 'C';
      const barFill = t.isInk ? (idx === 0 ? '#dc2626' : '#18181b') : g.color || t.barColors[idx % 6];
      const delay = `${(idx * 0.28).toFixed(2)}s`;

      return `
      <g>
        <!-- Shonen Rank Box -->
        <polygon points="30,${y - 12} 54,${y - 12} 50,${y + 6} 26,${y + 6}" fill="${idx === 0 ? t.primary : t.panelBg}" stroke="${t.border}" stroke-width="1.2" />
        <text x="40" y="${y + 1}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10.5" font-weight="900" fill="${idx === 0 ? '#ffffff' : t.heading}">${rank}</text>

        <text x="68" y="${y + 1}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${t.heading}">${esc(truncate(g.name, 16))}</text>

        <!-- Slanted Cel-Shaded Power Meter -->
        <polygon points="${barX + 6},${y - 10} ${barX + barMaxW + 6},${y - 10} ${barX + barMaxW},${y + 4} ${barX},${y + 4}" fill="${t.barTrack}" stroke="${t.borderSubtle}" stroke-width="1" />
        <polygon points="${barX + 6},${y - 10} ${barX + fillW + 6},${y - 10} ${barX + fillW},${y + 4} ${barX},${y + 4}" fill="${barFill}" />
        <line class="an-shine" style="animation-delay:${delay}" x1="${barX + 8}" y1="${y - 7.5}" x2="${barX + fillW + 2}" y2="${y - 7.5}" stroke="#ffffff" stroke-width="1.8" opacity="0.45" />

        <text x="${W - 28}" y="${y + 1}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${idx === 0 ? t.primary : t.heading}">${pct}%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ability Arsenal — Language Techniques">
  <defs>
    <pattern id="an-ab-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>
  ${animCss}

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk ? '2.4' : '1.5'}" />
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="url(#an-ab-tone)" />

  <text x="28" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">必殺技 · ABILITY ARSENAL</text>
  <line x1="238" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${W - 28}" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">POWER GAUGE</text>

  ${rows}
</svg>`;
}

function generateAnimeEpisodesSvg(config: MixtapeConfig): string {
  const t = getAnimeTheme(config.animeStyleId);
  const W = 860;
  const H = 250;
  const bars = config.weeklyBars.length >= 26 ? config.weeklyBars.slice(-26) : config.weeklyBars;
  const padded = Array.from({ length: 26 }, (_, i) => bars[i] ?? 0);
  const maxVal = Math.max(1, ...padded);

  const animCss = config.animateReels
    ? `<style>
    @keyframes anBloom {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .an-peak { animation: anBloom 2.6s ease-in-out infinite; }
  </style>`
    : '';

  const cellSize = 16;
  const gap = 5;
  const startX = 30;
  const startY = 74;

  const cells: string[] = [];
  for (let w = 0; w < 26; w++) {
    const weekTotal = padded[w];
    for (let d = 0; d < 7; d++) {
      const hash = ((w * 37 + d * 17 + 13) % 11) / 10;
      const ratio = weekTotal / maxVal;
      let level = 0;
      if (weekTotal > 0) {
        const score = ratio * 0.78 + hash * 0.32;
        if (score > 0.86) level = 4;
        else if (score > 0.62) level = 3;
        else if (score > 0.36) level = 2;
        else if (score > 0.14) level = 1;
      }
      const x = startX + w * (cellSize + gap);
      const y = startY + d * (cellSize + gap);
      const isPeak = level >= 3;
      const cls = isPeak && config.animateReels ? ' class="an-peak"' : '';
      const delay = isPeak
        ? ` style="animation-delay: ${((w * 0.13 + d * 0.21) % 2.4).toFixed(2)}s"`
        : '';
      cells.push(
        `<rect${cls}${delay} x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="3" fill="${t.heatmap[level]}" stroke="${t.heatmapBorder}" stroke-width="0.9" />`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Broadcast Schedule — 26 Weeks Activity">
  <defs>
    <pattern id="an-ep-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>
  ${animCss}

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk ? '2.4' : '1.5'}" />
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="url(#an-ep-tone)" />

  <text x="30" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">放送記録 · 26-WEEK BROADCAST LOG</text>
  <line x1="294" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${W - 28}" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">SEASON LOG</text>

  ${cells.join('\n  ')}

  <line x1="598" y1="68" x2="598" y2="220" stroke="${t.borderSubtle}" stroke-width="1.2" />

  <g transform="translate(620, 72)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk ? '1.6' : '1.2'}" />
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">AIRING STREAK</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.primary}">${config.currentStreak} ${config.currentStreak === 1 ? 'day' : 'days'}</text>
  </g>

  <g transform="translate(620, 124)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk ? '1.6' : '1.2'}" />
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">LONGEST ARC</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.heading}">${config.longestStreak} ${config.longestStreak === 1 ? 'day' : 'days'}</text>
  </g>

  <g transform="translate(620, 176)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk ? '1.6' : '1.2'}" />
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">YEARLY FRAMES</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.gold}">${esc(config.totalContributions.toLocaleString())}</text>
  </g>
</svg>`;
}

export function generateAllAnimeSvgs(config: MixtapeConfig): GeneratedAnimeBundle {
  return {
    'anime-hero.svg': generateAnimeHeroSvg(config),
    'anime-character.svg': generateAnimeCharacterSvg(config),
    'anime-arcs.svg': generateAnimeArcsSvg(config),
    'anime-abilities.svg': generateAnimeAbilitiesSvg(config),
    'anime-episodes.svg': generateAnimeEpisodesSvg(config),
  };
}
