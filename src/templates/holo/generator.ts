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

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

function getRarityLabel(config: MixtapeConfig): string {
  if (config.totalStars >= 500 || config.totalContributions >= 1500) return 'LEGENDARY';
  if (config.totalStars >= 100 || config.totalContributions >= 700) return 'EPIC';
  if (config.totalStars >= 20 || config.totalContributions >= 300) return 'RARE';
  if (config.totalStars >= 5 || config.repoCount >= 15) return 'UNCOMMON';
  return 'COMMON';
}

interface HoloPalette {
  isPearl: boolean;
  bgStart: string;
  bgEnd: string;
  outerStroke: string;
  ambientGlow: string;
  ambientOpacity: string;
  cardBg: string;
  cardSurface: string;
  cardSurfaceAlt: string;
  cardBorderSubtle: string;
  divider: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  inkSubtle: string;
  labelAccent: string;
  pwrColor: string;
  starColor: string;
  sparkleColor: string;
  trackBg: string;
  stat1: string;
  stat2: string;
  stat3: string;
  stat4: string;
  prismStops: [string, string, string, string, string];
  border2Stops: [string, string, string];
  border4Stops: [string, string, string];
  border5Stops: [string, string, string];
  cardAccents: Array<{ label: string; gradA: string; gradB: string }>;
  levelColors: [string, string, string, string, string];
}

function getHoloPalette(config: MixtapeConfig): HoloPalette {
  const isPearl = config.holoStyleId === 'pearl-foil';
  if (isPearl) {
    return {
      isPearl: true,
      bgStart: '#f6f4ef',
      bgEnd: '#eeeae2',
      outerStroke: '#d6cfe0',
      ambientGlow: '#a855f7',
      ambientOpacity: '0.09',
      cardBg: '#ffffff',
      cardSurface: '#fbfaf7',
      cardSurfaceAlt: '#f1edf6',
      cardBorderSubtle: '#ddd6e8',
      divider: '#e3ddec',
      inkPrimary: '#181526',
      inkSecondary: '#4c4663',
      inkMuted: '#6a6382',
      inkSubtle: '#847d9c',
      labelAccent: '#7c3aed',
      pwrColor: '#0d9488',
      starColor: '#0f766e',
      sparkleColor: '#7c3aed',
      trackBg: '#e8e3f0',
      stat1: '#0284c7',
      stat2: '#be185d',
      stat3: '#059669',
      stat4: '#b45309',
      prismStops: ['#38bdf8', '#2dd4bf', '#f59e0b', '#ec4899', '#8b5cf6'],
      border2Stops: ['#8b5cf6', '#db2777', '#0284c7'],
      border4Stops: ['#0284c7', '#8b5cf6', '#db2777'],
      border5Stops: ['#8b5cf6', '#0284c7', '#059669'],
      cardAccents: [
        { label: '#0284c7', gradA: '#38bdf8', gradB: '#8b5cf6' },
        { label: '#be185d', gradA: '#ec4899', gradB: '#f59e0b' },
        { label: '#059669', gradA: '#10b981', gradB: '#0284c7' },
        { label: '#b45309', gradA: '#f59e0b', gradB: '#8b5cf6' },
      ],
      levelColors: ['#eae5f2', '#d8b4fe', '#a855f7', '#db2777', '#0284c7'],
    };
  }
  return {
    isPearl: false,
    bgStart: '#0d0b18',
    bgEnd: '#090811',
    outerStroke: '#231d36',
    ambientGlow: '#7c3aed',
    ambientOpacity: '0.08',
    cardBg: '#131020',
    cardSurface: '#100e1c',
    cardSurfaceAlt: '#171429',
    cardBorderSubtle: '#2c2547',
    divider: '#2c2445',
    inkPrimary: '#ffffff',
    inkSecondary: '#e8e4f5',
    inkMuted: '#9a90b8',
    inkSubtle: '#7d749c',
    labelAccent: '#c084fc',
    pwrColor: '#5eead4',
    starColor: '#5eead4',
    sparkleColor: '#ffffff',
    trackBg: '#1b172e',
    stat1: '#38bdf8',
    stat2: '#f472b6',
    stat3: '#34d399',
    stat4: '#fbbf24',
    prismStops: ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a855f7'],
    border2Stops: ['#a855f7', '#ec4899', '#38bdf8'],
    border4Stops: ['#38bdf8', '#a855f7', '#ec4899'],
    border5Stops: ['#a855f7', '#38bdf8', '#34d399'],
    cardAccents: [
      { label: '#38bdf8', gradA: '#38bdf8', gradB: '#a855f7' },
      { label: '#f472b6', gradA: '#ec4899', gradB: '#fbbf24' },
      { label: '#34d399', gradA: '#34d399', gradB: '#38bdf8' },
      { label: '#fbbf24', gradA: '#fbbf24', gradB: '#c084fc' },
    ],
    levelColors: ['#1b172c', '#4c2c7a', '#7c3aed', '#d946ef', '#22d3ee'],
  };
}

function renderMiniGemIcon(seed: string, x: number, y: number, size: number, color: string): string {
  const h = hashSeed(seed || 'gem');
  const cell = size / 3;
  const clipId = `hgem-${h}-${Math.round(x)}-${Math.round(y)}`;
  const palette = [color, '#c084fc', '#38bdf8', '#1e1b2e'];
  const rects: string[] = [];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const sc = c === 2 ? 0 : c;
      const bit = (h >> ((r * 2 + sc) * 2)) & 3;
      rects.push(
        `<rect x="${(x + c * cell).toFixed(2)}" y="${(y + r * cell).toFixed(2)}" width="${(
          cell + 0.15
        ).toFixed(2)}" height="${(cell + 0.15).toFixed(2)}" fill="${palette[bit]}" />`
      );
    }
  }

  return `<g>
    <defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="2.5" /></clipPath></defs>
    <g clip-path="url(#${clipId})">${rects.join('')}</g>
  </g>`;
}

function renderPortraitFallback(cx: number, cy: number, scale: number, initials: string): string {
  return `<g transform="translate(${cx}, ${cy}) scale(${scale})">
    <circle cx="0" cy="-12" r="24" fill="#d4a373" />
    <!-- Hair -->
    <path d="M-25 -14 C-26 -38 -12 -44 0 -44 C14 -44 26 -36 25 -14 C21 -24 12 -28 0 -28 C-12 -28 -20 -24 -25 -14 Z" fill="#1e222b" />
    <!-- Shoulders / Sweater -->
    <path d="M-44 48 C-44 20 -24 10 0 10 C24 10 44 20 44 48 Z" fill="#2c3e55" />
    <!-- Glasses -->
    <rect x="-17" y="-16" width="14" height="9" rx="2.5" fill="#ffffff" fill-opacity="0.22" stroke="#181b22" stroke-width="2" />
    <rect x="3" y="-16" width="14" height="9" rx="2.5" fill="#ffffff" fill-opacity="0.22" stroke="#181b22" stroke-width="2" />
    <line x1="-3" y1="-12" x2="3" y2="-12" stroke="#181b22" stroke-width="2" />
    <!-- Eyes -->
    <circle cx="-10" cy="-11.5" r="1.8" fill="#181b22" />
    <circle cx="10" cy="-11.5" r="1.8" fill="#181b22" />
    <!-- Smile -->
    <path d="M-7 -1 Q0 5 7 -1" fill="none" stroke="#181b22" stroke-width="1.8" stroke-linecap="round" />
    <text x="0" y="34" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="#cbd5e1" opacity="0.75">${escapeXml(
      initials
    )}</text>
  </g>`;
}

/**
 * 1. Holographic Collector Trading Card Hero SVG (holo-hero.svg)
 */
export function generateHoloHeroSvg(config: MixtapeConfig): string {
  const pal = getHoloPalette(config);
  const width = 860;
  const height = 384;
  const currentYear = new Date().getFullYear();
  const sinceYear = Math.max(2008, currentYear - Math.max(1, config.yearsActive));
  const rarity = getRarityLabel(config);
  const topLang = config.genres[0]?.name || 'Developer';

  const initials =
    config.displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'UK';

  const topSkills = config.genres.slice(0, 3);
  const skillsSvg = topSkills
    .map((g, i) => {
      const y = 266 + i * 24;
      return `
      <g transform="translate(54, ${y})">
        ${renderMiniGemIcon(g.name, 0, -10, 12, g.color)}
        <text x="19" y="0" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
          truncate(g.name, 16)
        )}</text>
        <text x="242" y="0" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.pwrColor}">${
          g.percent
        } PWR</text>
      </g>`;
    })
    .join('');

  const shimmerCss = config.animateReels
    ? `
      @keyframes cardToAndFro {
        0%, 100% { transform: translate(-3px, 1px) rotate(-1.5deg); }
        50% { transform: translate(3px, -2px) rotate(1.5deg); }
      }
      @keyframes holoSweep {
        0%, 100% { transform: translateX(-290px); }
        50% { transform: translateX(310px); }
      }
      @keyframes sparklePulse {
        0%, 100% { opacity: 0.45; }
        50% { opacity: 1; }
      }
      .holo-card-sway {
        transform-origin: 0px 0px;
        animation: cardToAndFro 5.2s ease-in-out infinite;
      }
      .holo-sheen {
        animation: holoSweep 5.2s ease-in-out infinite;
      }
      .sparkle {
        animation: sparklePulse 2.4s ease-in-out infinite;
      }
    `
    : '';

  const artContent = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="52" y="64" width="246" height="156" preserveAspectRatio="xMidYMid slice" clip-path="url(#holoArtClip)" />`
    : `<g clip-path="url(#holoArtClip)">
        <rect x="52" y="64" width="246" height="156" fill="url(#holoArtBg)" />
        ${renderPortraitFallback(175, 168, 1.45, initials)}
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Holo Collector Card">
  <defs>
    <style>${shimmerCss}</style>
    <linearGradient id="holoPrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.prismStops[0]}" />
      <stop offset="28%" stop-color="${pal.prismStops[1]}" />
      <stop offset="56%" stop-color="${pal.prismStops[2]}" />
      <stop offset="80%" stop-color="${pal.prismStops[3]}" />
      <stop offset="100%" stop-color="${pal.prismStops[4]}" />
    </linearGradient>
    <linearGradient id="holoBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgStart}" />
      <stop offset="100%" stop-color="${pal.bgEnd}" />
    </linearGradient>
    <linearGradient id="holoArtBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d8e7f4" />
      <stop offset="50%" stop-color="#e8dff5" />
      <stop offset="100%" stop-color="#d7efe8" />
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="35%" stop-color="#38bdf8" stop-opacity="${pal.isPearl ? '0.12' : '0.16'}" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="${pal.isPearl ? '0.55' : '0.42'}" />
      <stop offset="65%" stop-color="#f472b6" stop-opacity="${pal.isPearl ? '0.12' : '0.18'}" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <clipPath id="holoCardClip">
      <rect x="34" y="22" width="282" height="340" rx="14" />
    </clipPath>
    <clipPath id="holoArtClip">
      <rect x="52" y="64" width="246" height="156" rx="8" />
    </clipPath>
  </defs>

  <!-- Outer Canvas -->
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="12" fill="url(#holoBg)" stroke="${pal.outerStroke}" stroke-width="1.5" />

  <!-- Subtle radial ambient glow behind collector card -->
  <ellipse cx="175" cy="192" rx="160" ry="155" fill="${pal.ambientGlow}" opacity="${pal.ambientOpacity}" />

  <!-- LEFT: Holographic Foil Collector Trading Card with subtle continuous to-and-fro motion -->
  <g transform="translate(175, 192)">
    <g class="holo-card-sway">
      <g id="trading-card" transform="translate(-175, -192)">
        <g clip-path="url(#holoCardClip)">
          <rect x="34" y="22" width="282" height="340" fill="${pal.cardBg}" />
          <!-- Subtle holo top accent tint -->
          <rect x="34" y="22" width="282" height="340" fill="url(#holoPrism)" opacity="${pal.isPearl ? '0.06' : '0.07'}" />

          <!-- Card Header: Name & Star Rating -->
          <text x="52" y="48" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.2">${escapeXml(
            truncate(config.displayName, 18)
          )}</text>
          <text x="298" y="48" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.starColor}">★ ${
            config.totalStars
          }</text>

          <!-- Framed Portrait Art Window -->
          ${artContent}
          <rect x="52" y="64" width="246" height="156" rx="8" fill="none" stroke="url(#holoPrism)" stroke-width="1.4" opacity="0.85" />

          <!-- Subtle Holo Sparkles on Portrait Corners -->
          <text class="sparkle" x="62" y="82" font-size="11" fill="${pal.sparkleColor}" opacity="0.8">✦</text>
          <text class="sparkle" x="282" y="210" font-size="10" fill="${pal.sparkleColor}" opacity="0.7">✦</text>

          <!-- Rarity & Repo Edition Line -->
          <text x="54" y="240" font-family="${MONO_STACK}" font-size="8.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="0.9">${rarity}  ·  ${
            config.repoCount
          } REPOS  ·  SINCE ${sinceYear}</text>
          <line x1="52" y1="248" x2="298" y2="248" stroke="${pal.divider}" stroke-width="1" />

          <!-- Top 3 Language Powers -->
          ${skillsSvg}

          <!-- Continuous Diagonal Holographic Foil Shimmer Overlay -->
          ${
            config.animateReels
              ? `<g class="holo-sheen">
                  <polygon points="10,0 130,0 40,390 -80,390" fill="url(#sheenGrad)" />
                </g>`
              : ''
          }
        </g>

        <!-- Iridescent Prismatic Outer Foil Border -->
        <rect x="34" y="22" width="282" height="340" rx="14" fill="none" stroke="url(#holoPrism)" stroke-width="2.6" />
      </g>
    </g>
  </g>

  <!-- RIGHT: Collector's Edition Stats Panel -->
  <g transform="translate(382, 56)">
    <text x="0" y="12" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkMuted}" letter-spacing="1.8">COLLECTOR&apos;S EDITION  ·  ${currentYear}</text>

    <text x="0" y="54" font-family="${SANS_STACK}" font-size="31" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.6">@${escapeXml(
      truncate(config.username, 22)
    )}</text>
    <text x="0" y="78" font-family="${SANS_STACK}" font-size="14" font-weight="500" fill="${pal.inkMuted}">${escapeXml(
      truncate(topLang, 28)
    )}</text>

    <!-- Subtle iridescent divider -->
    <line x1="0" y1="100" x2="430" y2="100" stroke="url(#holoPrism)" stroke-opacity="${pal.isPearl ? '0.45' : '0.35'}" stroke-width="1.2" />

    <!-- 2x2 Vibrant Collector Metric Grid -->
    <!-- Row 1 -->
    <g transform="translate(0, 148)">
      <text x="0" y="0" font-family="${SANS_STACK}" font-size="32" font-weight="800" fill="${pal.stat1}">${config.totalStars.toLocaleString()}</text>
      <text x="0" y="20" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkSubtle}" letter-spacing="1.2">STARS</text>

      <text x="215" y="0" font-family="${SANS_STACK}" font-size="32" font-weight="800" fill="${pal.stat2}">${config.followers.toLocaleString()}</text>
      <text x="215" y="20" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkSubtle}" letter-spacing="1.2">FOLLOWERS</text>
    </g>

    <!-- Row 2 -->
    <g transform="translate(0, 236)">
      <text x="0" y="0" font-family="${SANS_STACK}" font-size="32" font-weight="800" fill="${pal.stat3}">${config.totalContributions.toLocaleString()}</text>
      <text x="0" y="20" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkSubtle}" letter-spacing="1.2">CONTRIBUTIONS</text>

      <text x="215" y="0" font-family="${SANS_STACK}" font-size="32" font-weight="800" fill="${pal.stat4}">${config.currentStreak}</text>
      <text x="215" y="20" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkSubtle}" letter-spacing="1.2">DAY STREAK</text>
    </g>
  </g>

  <text x="826" y="362" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkSubtle}">holo-card</text>
</svg>`;
}

/**
 * 2. Collector Card Bio Header SVG (holo-profile.svg)
 */
export function generateHoloProfileSvg(config: MixtapeConfig): string {
  const pal = getHoloPalette(config);
  const width = 860;
  const height = 160;

  const metaParts: string[] = [];
  if (config.location.trim()) metaParts.push(config.location.trim());
  if (config.role.trim()) metaParts.push(config.role.trim());
  metaParts.push(`${config.followers.toLocaleString()} followers`);
  metaParts.push(`${config.repoCount.toLocaleString()} repositories`);
  metaParts.push(`★ ${config.totalStars.toLocaleString()} stars`);
  const metaLine = metaParts.join('  ·  ');

  const initials =
    config.displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'UK';

  const avatarContent = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="742" y="38" width="84" height="84" preserveAspectRatio="xMidYMid slice" clip-path="url(#holoProfAvatar)" />`
    : `<g clip-path="url(#holoProfAvatar)">
        <rect x="742" y="38" width="84" height="84" fill="#d9e4f1" />
        ${renderPortraitFallback(784, 86, 0.92, initials)}
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Collector Profile">
  <defs>
    <linearGradient id="holoBorder2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.border2Stops[0]}" />
      <stop offset="50%" stop-color="${pal.border2Stops[1]}" />
      <stop offset="100%" stop-color="${pal.border2Stops[2]}" />
    </linearGradient>
    <clipPath id="holoProfAvatar">
      <rect x="742" y="38" width="84" height="84" rx="12" />
    </clipPath>
  </defs>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${pal.cardSurface}" stroke="url(#holoBorder2)" stroke-width="1.5" />

  <text x="28" y="34" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.labelAccent}" letter-spacing="1.5">COLLECTOR CARD</text>

  <text x="28" y="68" font-family="${SANS_STACK}" font-size="25" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.4">${escapeXml(
    truncate(config.displayName, 34)
  )}</text>
  <text x="28" y="94" font-family="${SANS_STACK}" font-size="13.5" font-weight="400" fill="${pal.inkMuted}">${escapeXml(
    truncate(config.bio, 78)
  )}</text>

  <!-- Subtle metadata bar -->
  <rect x="28" y="112" width="680" height="28" rx="6" fill="${pal.cardSurfaceAlt}" stroke="${pal.cardBorderSubtle}" stroke-width="1" />
  <text x="40" y="130" font-family="${MONO_STACK}" font-size="11" font-weight="500" fill="${pal.inkMuted}">${escapeXml(
    truncate(metaLine, 84)
  )}</text>

  <!-- Rounded Square Holographic Framed Avatar -->
  ${avatarContent}
  <rect x="742" y="38" width="84" height="84" rx="12" fill="none" stroke="url(#holoBorder2)" stroke-width="2" />
</svg>`;
}

/**
 * 3. 2x2 Grid of Collector Repository Cards (holo-cards.svg)
 */
export function generateHoloCardsSvg(config: MixtapeConfig): string {
  const pal = getHoloPalette(config);
  const width = 860;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const pad = 2;
  const gap = 16;
  const cardW = (width - pad * 2 - gap) / 2;
  const cardH = 136;
  const height = rows * cardH + (rows - 1) * gap + pad * 2;

  const cardAccents = pal.cardAccents;

  const defsGrads = cardAccents
    .map(
      (a, idx) => `
      <linearGradient id="cardGrad${idx}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${a.gradA}" stop-opacity="0.9" />
        <stop offset="100%" stop-color="${a.gradB}" stop-opacity="0.9" />
      </linearGradient>`
    )
    .join('');

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = pad + col * (cardW + gap);
      const y = pad + row * (cardH + gap);
      const accent = cardAccents[idx % cardAccents.length];
      const [line1, line2] = wrapTwoLines(track.description, 48);

      return `
      <g transform="translate(${x}, ${y})">
        <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="10" fill="${pal.cardSurface}" stroke="url(#cardGrad${
          idx % 4
        })" stroke-width="1.5" />

        <text x="20" y="25" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${
          accent.label
        }" letter-spacing="1.4">CARD 0${idx + 1}</text>
        <text x="${cardW - 20}" y="25" text-anchor="end" font-size="11" fill="${
          accent.label
        }" opacity="0.65">✦</text>

        <text x="20" y="52" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
          truncate(track.name, 34)
        )}</text>

        <text x="20" y="73" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkMuted}">${escapeXml(
          line1
        )}</text>
        ${
          line2
            ? `<text x="20" y="90" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkMuted}">${escapeXml(
                line2
              )}</text>`
            : ''
        }

        <line x1="20" y1="104" x2="${cardW - 20}" y2="104" stroke="${pal.divider}" stroke-width="1" />

        <text x="20" y="122" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSubtle}">★ ${
          track.stars
        }</text>
        <g transform="translate(76, 112)">
          ${renderMiniGemIcon(track.language, 0, 0, 11, track.languageColor)}
          <text x="17" y="10" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSecondary}">${escapeXml(
            truncate(track.language, 16)
          )}</text>
        </g>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Collector Repository Cards">
  <defs>
    ${defsGrads}
  </defs>
  ${cardsSvg}
</svg>`;
}

/**
 * 4. "POWERS" Language Breakdown Card SVG (holo-powers.svg)
 */
export function generateHoloPowersSvg(config: MixtapeConfig): string {
  const pal = getHoloPalette(config);
  const width = 860;
  const genres = config.genres.slice(0, 6);
  const rowH = 34;
  const topOffset = 52;
  const height = Math.max(130, topOffset + genres.length * rowH + 18);
  const maxPct = Math.max(1, ...genres.map((g) => g.percent));
  const trackX = 204;
  const trackW = 568;

  const barGradients = [
    ['#38bdf8', '#818cf8'],
    ['#fb923c', '#f43f5e'],
    ['#60a5fa', '#a855f7'],
    ['#a855f7', '#ec4899'],
    ['#facc15', '#fb923c'],
    ['#34d399', '#38bdf8'],
  ];

  const defsGrads = barGradients
    .map(
      ([c1, c2], idx) => `
      <linearGradient id="pwrBar${idx}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>`
    )
    .join('');

  const rowsSvg = genres
    .map((g, idx) => {
      const y = topOffset + idx * rowH;
      const fillW = Math.max(18, Math.round((g.percent / maxPct) * (trackW * 0.94)));

      return `
      <g transform="translate(0, ${y})">
        ${renderMiniGemIcon(g.name, 28, 2, 13, g.color)}
        <text x="50" y="13" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
          truncate(g.name, 16)
        )}</text>

        <rect x="${trackX}" y="3.5" width="${trackW}" height="10" rx="5" fill="${pal.trackBg}" />
        <rect x="${trackX}" y="3.5" width="${fillW}" height="10" rx="5" fill="url(#pwrBar${
          idx % barGradients.length
        })" />

        <text x="830" y="13" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.inkSecondary}">${
          g.percent
        }%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Powers Language Breakdown">
  <defs>
    <linearGradient id="holoBorder4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.border4Stops[0]}" />
      <stop offset="50%" stop-color="${pal.border4Stops[1]}" />
      <stop offset="100%" stop-color="${pal.border4Stops[2]}" />
    </linearGradient>
    ${defsGrads}
  </defs>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${pal.cardSurface}" stroke="url(#holoBorder4)" stroke-width="1.5" />
  <text x="28" y="32" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.labelAccent}" letter-spacing="1.5">POWERS</text>

  ${rowsSvg}
</svg>`;
}

/**
 * 5. "SEASON · 26 WEEKS" Holographic Heatmap & Streak Card SVG (holo-season.svg)
 */
export function generateHoloSeasonSvg(config: MixtapeConfig): string {
  const pal = getHoloPalette(config);
  const width = 860;
  const height = 210;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 12;
  const cellGap = 4;
  const startX = 28;
  const startY = 54;

  // Deterministic 26x7 daily heatmap derived from weekly contribution intensities
  const levelColors = pal.levelColors;
  const cells: string[] = [];

  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const weekRatio = weekVal / maxWeek;

    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-${col}-${row}`);
      let level = 0;
      if (weekVal > 0) {
        const threshold = (seed % 100) / 100;
        if (threshold < Math.min(0.92, 0.22 + weekRatio * 0.72)) {
          const intensity = weekRatio * 0.75 + ((seed >> 4) % 100) / 300;
          if (intensity > 0.8) level = 4;
          else if (intensity > 0.56) level = 3;
          else if (intensity > 0.34) level = 2;
          else level = 1;
        }
      }

      const cx = startX + col * (cellSize + cellGap);
      const cy = startY + row * (cellSize + cellGap);
      const isPeak = level >= 3;
      const pulseClass = config.animateReels && isPeak ? 'heat-glow' : '';
      const delay = isPeak ? ` style="animation-delay: -${((col * 0.19 + row * 0.31) % 3).toFixed(2)}s"` : '';

      cells.push(
        `<rect class="${pulseClass}"${delay} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3" fill="${levelColors[level]}" />`
      );
    }
  }

  const animCss = config.animateReels
    ? `
      @keyframes heatPulse {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .heat-glow {
        animation: heatPulse 2.8s ease-in-out infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Season 26 Weeks Activity">
  <defs>
    <style>${animCss}</style>
    <linearGradient id="holoBorder5" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.border5Stops[0]}" />
      <stop offset="50%" stop-color="${pal.border5Stops[1]}" />
      <stop offset="100%" stop-color="${pal.border5Stops[2]}" />
    </linearGradient>
  </defs>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${pal.cardSurface}" stroke="url(#holoBorder5)" stroke-width="1.5" />
  <text x="28" y="32" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.labelAccent}" letter-spacing="1.5">SEASON · 26 WEEKS</text>

  <!-- 26x7 Holographic Contribution Matrix -->
  <g id="holo-heatmap">
    ${cells.join('')}
  </g>

  <!-- Vertical divider -->
  <line x1="478" y1="48" x2="478" y2="176" stroke="${pal.divider}" stroke-width="1" />

  <!-- Right Stacked Streak & Total Readouts -->
  <g transform="translate(516, 48)">
    <text x="0" y="10" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">CURRENT STREAK</text>
    <text x="0" y="34" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.currentStreak} ${
      config.currentStreak === 1 ? 'day' : 'days'
    }</text>

    <text x="0" y="66" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">LONGEST STREAK</text>
    <text x="0" y="90" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.longestStreak} ${
      config.longestStreak === 1 ? 'day' : 'days'
    }</text>

    <text x="0" y="122" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">THIS YEAR</text>
    <text x="0" y="146" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.totalContributions.toLocaleString()}</text>
  </g>
</svg>`;
}

export interface GeneratedHoloBundle {
  'holo-hero.svg': string;
  'holo-profile.svg': string;
  'holo-cards.svg': string;
  'holo-powers.svg': string;
  'holo-season.svg': string;
}

export function generateAllHoloSvgs(config: MixtapeConfig): GeneratedHoloBundle {
  return {
    'holo-hero.svg': generateHoloHeroSvg(config),
    'holo-profile.svg': generateHoloProfileSvg(config),
    'holo-cards.svg': generateHoloCardsSvg(config),
    'holo-powers.svg': generateHoloPowersSvg(config),
    'holo-season.svg': generateHoloSeasonSvg(config),
  };
}
