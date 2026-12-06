import { MixtapeConfig, TrackItem } from '../../types/studio';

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

function deriveProjectTags(track: TrackItem): string[] {
  const tags: string[] = [];
  if (track.language) {
    tags.push(track.language.toLowerCase().replace(/[^a-z0-9+#-]/g, ''));
  }
  const tokens = `${track.name} ${track.description}`
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((w) => w.length >= 3 && w.length <= 13)
    .filter(
      (w) =>
        ![
          'the',
          'and',
          'for',
          'with',
          'from',
          'that',
          'your',
          'into',
          'this',
          'are',
          'was',
          'powered',
          'built',
          'using',
          'project',
          'progress',
          'short',
          'description',
          'repository',
        ].includes(w)
    );

  for (const tok of tokens) {
    if (!tags.includes(tok)) tags.push(tok);
    if (tags.length >= 3) break;
  }

  if (tags.length < 2) tags.push('open-source');
  return tags.slice(0, 3);
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

interface GalaxyPalette {
  isLight: boolean;
  bgA: string;
  bgB: string;
  bgC: string;
  panelBg: string;
  cardBg: string;
  borderA: string;
  borderB: string;
  borderC: string;
  outerBorder: string;
  cardBorder: string;
  divider: string;
  starFill: string;
  coreA: string;
  coreB: string;
  coreC: string;
  coreRingFill: string;
  coreRingStroke: string;
  coreInnerFill: string;
  nebulaTop: string;
  nebulaBottom: string;
  nebulaRight: string;
  nebulaElemRight: string;
  accent: string;
  accentSoft: string;
  accentMuted: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  inkSubtle: string;
  tagBg: string;
  tagBorder: string;
  tagText: string;
  gaugeTrack: string;
  barTrack: string;
  pillBg: string;
  pillBorderA: string;
  pillBorderB: string;
  pillBorderC: string;
  pillCircleBg: string;
  pillCircleBorder: string;
}

function getGalaxyPalette(config: MixtapeConfig): GalaxyPalette {
  if (config.galaxyStyleId === 'celestial-ivory') {
    return {
      isLight: true,
      bgA: '#f8f6f0',
      bgB: '#f3f0e6',
      bgC: '#ece8dc',
      panelBg: '#ffffff',
      cardBg: '#ffffff',
      borderA: '#b9c4db',
      borderB: '#cfd7e6',
      borderC: '#b4c2dc',
      outerBorder: '#c5cfe0',
      cardBorder: '#d2dae8',
      divider: '#dce2ee',
      starFill: '#475569',
      coreA: '#c7d2fe',
      coreB: '#6366f1',
      coreC: '#2563eb',
      coreRingFill: '#4f46e5',
      coreRingStroke: '#6366f1',
      coreInnerFill: '#818cf8',
      nebulaTop: '#818cf8',
      nebulaBottom: '#14b8a6',
      nebulaRight: '#a855f7',
      nebulaElemRight: '#db2777',
      accent: '#4f46e5',
      accentSoft: '#4338ca',
      accentMuted: '#5b6687',
      inkPrimary: '#0f172a',
      inkSecondary: '#1e293b',
      inkMuted: '#475569',
      inkSubtle: '#64748b',
      tagBg: '#eef2ff',
      tagBorder: '#c7d2fe',
      tagText: '#3730a3',
      gaugeTrack: '#e2e8f0',
      barTrack: '#e2e8f0',
      pillBg: '#f8fafc',
      pillBorderA: '#4f46e5',
      pillBorderB: '#6366f1',
      pillBorderC: '#0ea5e9',
      pillCircleBg: '#eef2ff',
      pillCircleBorder: '#a5b4fc',
    };
  }
  const isAmber = config.galaxyStyleId === 'solar-dust';
  if (isAmber) {
    return {
      isLight: false,
      bgA: '#120e0c',
      bgB: '#18120e',
      bgC: '#0e0b09',
      panelBg: '#16110e',
      cardBg: '#17120f',
      borderA: '#6b4d37',
      borderB: '#493527',
      borderC: '#7a583f',
      outerBorder: '#573f2e',
      cardBorder: '#433124',
      divider: '#37281e',
      starFill: '#f3dfc1',
      coreA: '#fff1d6',
      coreB: '#e0a458',
      coreC: '#c96f53',
      coreRingFill: '#e0a458',
      coreRingStroke: '#f0c482',
      coreInnerFill: '#fae3be',
      nebulaTop: '#d98a45',
      nebulaBottom: '#b85c47',
      nebulaRight: '#a66b38',
      nebulaElemRight: '#9e4b3d',
      accent: '#e0a458',
      accentSoft: '#f0c482',
      accentMuted: '#b89a7c',
      inkPrimary: '#faf5ee',
      inkSecondary: '#ede3d5',
      inkMuted: '#baa896',
      inkSubtle: '#8f7c6b',
      tagBg: '#231a14',
      tagBorder: '#4f3a2b',
      tagText: '#d9c4ad',
      gaugeTrack: '#31241b',
      barTrack: '#2d231c',
      pillBg: '#1c1511',
      pillBorderA: '#f5d8a8',
      pillBorderB: '#e0a458',
      pillBorderC: '#c96f53',
      pillCircleBg: '#2b2019',
      pillCircleBorder: '#6b4d37',
    };
  }
  return {
    isLight: false,
    bgA: '#070a1b',
    bgB: '#090d22',
    bgC: '#050814',
    panelBg: '#090d1c',
    cardBg: '#090d1c',
    borderA: '#43538c',
    borderB: '#2c3a68',
    borderC: '#4c5d99',
    outerBorder: '#354473',
    cardBorder: '#28355c',
    divider: '#2c3a66',
    starFill: '#c7d2fe',
    coreA: '#e0e7ff',
    coreB: '#818cf8',
    coreC: '#3b82f6',
    coreRingFill: '#818cf8',
    coreRingStroke: '#a5b4fc',
    coreInnerFill: '#c7d2fe',
    nebulaTop: '#6366f1',
    nebulaBottom: '#14b8a6',
    nebulaRight: '#a855f7',
    nebulaElemRight: '#be185d',
    accent: '#818cf8',
    accentSoft: '#a5b4fc',
    accentMuted: '#93a8dc',
    inkPrimary: '#ffffff',
    inkSecondary: '#f1f5f9',
    inkMuted: '#8fa3d4',
    inkSubtle: '#7080a8',
    tagBg: '#131a30',
    tagBorder: '#2d3b63',
    tagText: '#9fb0dc',
    gaugeTrack: '#1f2a48',
    barTrack: '#23293c',
    pillBg: '#0c1124',
    pillBorderA: '#c7d2fe',
    pillBorderB: '#818cf8',
    pillBorderC: '#38bdf8',
    pillCircleBg: '#1e2640',
    pillCircleBorder: '#475580',
  };
}

/**
 * 1. Repo Galaxy Hero SVG (galaxy-hero.svg)
 */
export function generateGalaxyHeroSvg(config: MixtapeConfig): string {
  const pal = getGalaxyPalette(config);
  const width = 860;
  const height = 408;
  const pad = 2;
  const gcx = 562;
  const gcy = 204;

  const arms = config.genres.slice(0, 4);
  const armColors = [
    arms[0]?.color || '#3b82f6',
    arms[1]?.color || '#facc15',
    arms[2]?.color || '#34d399',
    arms[3]?.color || '#60a5fa',
  ];

  // Background deep-space starfield
  const bgStars: string[] = [];
  for (let i = 0; i < 84; i++) {
    const h = hashSeed(`${config.username}-gbg-${i}`);
    const sx = 24 + (h % (width - 48));
    const sy = 20 + ((h >> 8) % (height - 40));
    const r = (0.55 + ((h >> 16) % 10) * 0.1).toFixed(2);
    const op = (0.16 + ((h >> 20) % 45) / 100).toFixed(2);
    const twinkle = config.animateReels && i % 7 === 0 ? ' g-twinkle' : '';
    const delay =
      config.animateReels && i % 7 === 0
        ? ` style="animation-delay:-${((i * 0.9) % 5).toFixed(1)}s"`
        : '';
    bgStars.push(
      `<circle class="bg-dot${twinkle}"${delay} cx="${sx}" cy="${sy}" r="${r}" fill="${pal.starFill}" opacity="${op}" />`
    );
  }

  // Logarithmic spiral galaxy dust arms
  const dustDots: string[] = [];
  const numArms = Math.max(3, Math.min(4, arms.length || 3));
  for (let arm = 0; arm < numArms; arm++) {
    const color = armColors[arm % armColors.length];
    const baseAngle = (arm * Math.PI * 2) / numArms + 0.35;
    for (let j = 0; j < 46; j++) {
      const h = hashSeed(`${config.username}-arm-${arm}-${j}`);
      const t = (j + 2) / 48; // 0..1 outward
      const angle = baseAngle + t * 2.55 + (((h % 100) - 50) / 100) * (0.28 + t * 0.35);
      const rx = (26 + t * 195) * (0.9 + ((h >> 7) % 22) / 100);
      const ry = rx * 0.64; // tilted perspective ellipse
      const x = gcx + Math.cos(angle) * rx;
      const y = gcy + Math.sin(angle) * ry;
      if (x < 330 || x > width - 22 || y < 22 || y > height - 22) continue;
      const r = (0.85 + ((h >> 14) % 14) * 0.1).toFixed(2);
      const op = (0.25 + (1 - t * 0.55) * 0.55).toFixed(2);
      dustDots.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" opacity="${op}" />`
      );
    }
  }

  // Featured repositories plotted as luminous stars sized by star count
  const repos = config.tracks.slice(0, 8);
  const maxStars = Math.max(1, ...repos.map((r) => r.stars));

  const starAnchors: Array<{ dx: number; dy: number; labelSide: 'left' | 'right' }> = [
    { dx: 42, dy: 24, labelSide: 'right' },
    { dx: -44, dy: 22, labelSide: 'left' },
    { dx: 62, dy: -26, labelSide: 'right' },
    { dx: -52, dy: -36, labelSide: 'left' },
    { dx: -16, dy: 64, labelSide: 'left' },
    { dx: 120, dy: 14, labelSide: 'right' },
    { dx: -124, dy: -5, labelSide: 'left' },
    { dx: 12, dy: -66, labelSide: 'right' },
  ];

  const repoStarsSvg = repos
    .map((repo, idx) => {
      const anchor = starAnchors[idx % starAnchors.length];
      const x = gcx + anchor.dx;
      const y = gcy + anchor.dy;
      const weight = Math.sqrt(Math.max(0.18, (repo.stars + 1) / (maxStars + 1)));
      const coreR = (3.2 + weight * 3.8).toFixed(1);
      const haloR = (10 + weight * 14).toFixed(1);
      const color = repo.languageColor || armColors[idx % armColors.length];
      const showLabel = idx < 5;
      const labelText = truncate(repo.name, 15);
      const starStr = formatCompactCount(repo.stars);

      const labelX = anchor.labelSide === 'right' ? x + Number(coreR) + 9 : x - Number(coreR) - 9;
      const textAnchor = anchor.labelSide === 'right' ? 'start' : 'end';

      const pulseClass = config.animateReels ? ' g-star-glow' : '';
      const pulseDelay = config.animateReels ? ` style="animation-delay:-${(idx * 0.7).toFixed(1)}s"` : '';

      return `<g>
      <circle class="${pulseClass}"${pulseDelay} cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${haloR}" fill="${color}" opacity="0.22" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(Number(coreR) * 1.65).toFixed(1)}" fill="${color}" opacity="0.45" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${coreR}" fill="${color}" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(Number(coreR) * 0.45).toFixed(1)}" fill="#ffffff" />
      ${
        showLabel
          ? `<text x="${labelX.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${textAnchor}" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
              labelText
            )} <tspan font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.accentMuted}">★ ${escapeXml(
              starStr
            )}</tspan></text>`
          : ''
      }
    </g>`;
    })
    .join('\n    ');

  // Left-side ARMS legend
  const armsLegendSvg = arms
    .map((g, idx) => {
      const y = 264 + idx * 24;
      return `<g transform="translate(34, ${y})">
      <circle cx="5" cy="-4" r="4.5" fill="${escapeXml(g.color)}" />
      <text x="18" y="0" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
        truncate(g.name, 14)
      )}</text>
      <text x="152" y="0" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${g.percent}%</text>
    </g>`;
    })
    .join('\n  ');

  const animCss = config.animateReels
    ? `<style>
    @keyframes galaxyDrift {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes galaxyTwinkle {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.85; }
    }
    @keyframes galaxyStarGlow {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.36; }
    }
    .g-spiral { transform-origin: ${gcx}px ${gcy}px; animation: galaxyDrift 95s linear infinite; }
    .g-twinkle { animation: galaxyTwinkle 3.8s ease-in-out infinite; }
    .g-star-glow { animation: galaxyStarGlow 3.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Repo Galaxy">
  <defs>
    <linearGradient id="galaxyHeroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgA}" />
      <stop offset="55%" stop-color="${pal.bgB}" />
      <stop offset="100%" stop-color="${pal.bgC}" />
    </linearGradient>
    <radialGradient id="galaxyCoreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.coreA}" stop-opacity="0.7" />
      <stop offset="28%" stop-color="${pal.coreB}" stop-opacity="0.28" />
      <stop offset="68%" stop-color="${pal.coreC}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${pal.bgA}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="galaxyBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.borderA}" />
      <stop offset="50%" stop-color="${pal.borderB}" />
      <stop offset="100%" stop-color="${pal.borderC}" />
    </linearGradient>
    <clipPath id="galaxyHeroClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>
  ${animCss}

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#galaxyHeroBg)" stroke="url(#galaxyBorderGrad)" stroke-width="1.4" />

  <g clip-path="url(#galaxyHeroClip)">
    <!-- Deep-space stars -->
    ${bgStars.join('\n    ')}

    <!-- Central galactic bulge glow -->
    <ellipse cx="${gcx}" cy="${gcy}" rx="205" ry="132" fill="url(#galaxyCoreGlow)" />

    <!-- Slowly rotating spiral dust arms -->
    <g class="${config.animateReels ? 'g-spiral' : ''}">
      ${dustDots.join('\n      ')}
    </g>

    <!-- Elliptical galactic core rings -->
    <ellipse cx="${gcx}" cy="${gcy}" rx="42" ry="22" fill="${pal.coreRingFill}" fill-opacity="0.14" stroke="${pal.coreRingStroke}" stroke-opacity="0.24" stroke-width="1" />
    <ellipse cx="${gcx}" cy="${gcy}" rx="22" ry="11" fill="${pal.coreInnerFill}" fill-opacity="0.22" />
    <circle cx="${gcx}" cy="${gcy}" r="4.2" fill="${pal.isLight ? pal.accent : '#ffffff'}" />

    <!-- Luminous repository stars -->
    ${repoStarsSvg}
  </g>

  <!-- Left Info Column -->
  <text x="34" y="56" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="2.2" fill="${pal.accent}">REPO GALAXY</text>
  <text x="34" y="92" font-family="${SANS_STACK}" font-size="27" font-weight="800" fill="${pal.inkPrimary}">@${escapeXml(
    truncate(config.username || 'username', 18)
  )}</text>
  <text x="34" y="118" font-family="${SANS_STACK}" font-size="13.5" font-weight="600" fill="${pal.accentSoft}">${escapeXml(
    formatCompactCount(config.totalStars)
  )} stars · ${config.repoCount.toLocaleString()} repositories</text>
  <text x="34" y="142" font-family="${SANS_STACK}" font-size="11.5" fill="${pal.inkSubtle}">Each star is a repository, sized by its stars.</text>

  <text x="34" y="238" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" letter-spacing="1.6" fill="${pal.inkMuted}">ARMS</text>
  ${armsLegendSvg}
</svg>`;
}

/**
 * 2. Brightest Stars — PROJECTS.LIST 2x2 Grid SVG (galaxy-projects.svg)
 */
export function generateGalaxyProjectsSvg(config: MixtapeConfig): string {
  const pal = getGalaxyPalette(config);
  const width = 860;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const cardH = 160;
  const gapX = 16;
  const gapY = 16;
  const innerX = 22;
  const cardW = (width - innerX * 2 - gapX) / 2;
  const topHeaderH = 68;
  const height = topHeaderH + rows * cardH + (rows - 1) * gapY + 28;

  const topGenrePct = config.genres[0]?.percent || 65;

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = innerX + col * (cardW + gapX);
      const y = topHeaderH + row * (cardH + gapY);
      const [desc1, desc2] = wrapTwoLines(track.description || 'Active repository', 35);
      const accent = track.languageColor || '#3b82f6';
      const matchingGenre = config.genres.find(
        (g) => g.name.toLowerCase() === track.language.toLowerCase()
      );
      const pct = Math.min(
        98,
        Math.max(42, matchingGenre ? Math.min(96, matchingGenre.percent + 42) : topGenrePct + ((3 - idx) * 7))
      );

      // Donut gauge ring geometry
      const gaugeCx = cardW - 48;
      const gaugeCy = 86;
      const gaugeR = 23;
      const circumference = 2 * Math.PI * gaugeR;
      const dashLen = ((pct / 100) * circumference).toFixed(1);

      const tags = deriveProjectTags(track);
      let tagCursor = 16;
      const tagsSvg = tags
        .map((tag) => {
          const w = Math.max(38, tag.length * 6.4 + 16);
          const el = `<g transform="translate(${tagCursor}, 105)">
            <rect x="0" y="0" width="${w.toFixed(0)}" height="18" rx="9" fill="${pal.tagBg}" stroke="${pal.tagBorder}" stroke-width="1" />
            <text x="${(w / 2).toFixed(1)}" y="12" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.tagText}">${escapeXml(
              tag
            )}</text>
          </g>`;
          tagCursor += w + 6;
          return el;
        })
        .join('');

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
      <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="12" fill="${pal.cardBg}" fill-opacity="0.92" stroke="${pal.cardBorder}" stroke-width="1.2" />
      <!-- Mini terminal titlebar -->
      <circle cx="16" cy="17" r="2.2" fill="${pal.accent}" />
      <text x="25" y="20.5" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.accentMuted}">${escapeXml(
        truncate(track.name, 26)
      )}</text>
      <circle cx="${(cardW - 16).toFixed(1)}" cy="17" r="3.2" fill="#22c55e" />
      <line x1="1" y1="31" x2="${(cardW - 1).toFixed(1)}" y2="31" stroke="${pal.divider}" stroke-width="1" />

      <!-- Repo heading + cursor -->
      <text x="16" y="56" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 20)
      )} <tspan font-family="${MONO_STACK}" font-size="14" font-weight="700" fill="${pal.accent}">_</tspan></text>

      <!-- Description -->
      <text x="16" y="76" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${escapeXml(
        desc1
      )}</text>
      ${
        desc2
          ? `<text x="16" y="91" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${escapeXml(
              desc2
            )}</text>`
          : ''
      }

      <!-- Language topic tags -->
      ${tagsSvg}

      <!-- Donut percentage gauge -->
      <g transform="translate(${gaugeCx.toFixed(1)}, ${gaugeCy})">
        <circle cx="0" cy="0" r="${gaugeR}" fill="none" stroke="${pal.gaugeTrack}" stroke-width="5.5" />
        <circle cx="0" cy="0" r="${gaugeR}" fill="none" stroke="${escapeXml(
          accent
        )}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${dashLen} ${circumference.toFixed(
        1
      )}" transform="rotate(-90)" />
        <text x="0" y="4" text-anchor="middle" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.inkSecondary}">${pct}%</text>
      </g>

      <!-- Bottom metadata -->
      <text x="16" y="144" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSecondary}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>
      <circle cx="88" cy="140.5" r="3.5" fill="${escapeXml(accent)}" />
      <text x="97" y="144" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkSubtle}">${escapeXml(
        truncate(track.language, 16)
      )}</text>
    </g>`;
    })
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Brightest Stars — Projects List">
  <defs>
    <linearGradient id="gpOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgA}" />
      <stop offset="50%" stop-color="${pal.bgB}" />
      <stop offset="100%" stop-color="${pal.bgC}" />
    </linearGradient>
    <radialGradient id="gpNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${pal.nebulaTop}" stop-opacity="${pal.isLight ? '0.14' : '0.32'}" />
      <stop offset="100%" stop-color="${pal.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaBottom" cx="65%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${pal.nebulaBottom}" stop-opacity="${pal.isLight ? '0.12' : '0.24'}" />
      <stop offset="100%" stop-color="${pal.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaRight" cx="100%" cy="45%" r="42%">
      <stop offset="0%" stop-color="${pal.nebulaRight}" stop-opacity="${pal.isLight ? '0.1' : '0.2'}" />
      <stop offset="100%" stop-color="${pal.nebulaRight}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="gpClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#gpOuterBg)" stroke="${pal.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#gpClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaBottom)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaRight)" />
  </g>

  <!-- Header bar -->
  <text x="24" y="37" font-family="${MONO_STACK}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${pal.accent}">PROJECTS.LIST</text>
  <text x="160" y="37" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.inkMuted}">./projects.sh --all</text>
  <text x="${width - 24}" y="37" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.inkSubtle}">${featured.length} ${
    featured.length === 1 ? 'project' : 'projects'
  }</text>
  <line x1="22" y1="50" x2="${width - 22}" y2="50" stroke="${pal.divider}" stroke-width="1" />

  ${cardsSvg}
</svg>`;
}

/**
 * 3. Elements — Language Stack SVG (galaxy-elements.svg)
 */
export function generateGalaxyElementsSvg(config: MixtapeConfig): string {
  const pal = getGalaxyPalette(config);
  const width = 860;
  const pad = 2;
  const genres = config.genres.slice(0, 5);
  const rowH = 30;
  const innerTop = 20;
  const innerH = 88 + genres.length * rowH + 14;
  const height = innerH + innerTop * 2;
  const barX = 308;
  const barW = 496;

  const rowsSvg = genres
    .map((g, idx) => {
      const y = innerTop + 86 + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(10, Math.round((pct / 100) * barW));

      return `<g transform="translate(0, ${y})">
      <circle cx="48" cy="-4" r="4.5" fill="${escapeXml(g.color)}" />
      <text x="64" y="0" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 16)
      )}</text>
      <text x="284" y="0" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${escapeXml(
        g.color
      )}">${pct}%</text>
      <rect x="${barX}" y="-9.5" width="${barW}" height="9" rx="4.5" fill="${pal.barTrack}" />
      <rect x="${barX}" y="-9.5" width="${fillW}" height="9" rx="4.5" fill="${escapeXml(g.color)}" />
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Elements — Language Stack">
  <defs>
    <linearGradient id="geOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgA}" />
      <stop offset="100%" stop-color="${pal.bgC}" />
    </linearGradient>
    <radialGradient id="geNebulaTop" cx="18%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${pal.nebulaTop}" stop-opacity="${pal.isLight ? '0.14' : '0.32'}" />
      <stop offset="100%" stop-color="${pal.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${pal.nebulaBottom}" stop-opacity="${pal.isLight ? '0.12' : '0.26'}" />
      <stop offset="100%" stop-color="${pal.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaRight" cx="98%" cy="55%" r="42%">
      <stop offset="0%" stop-color="${pal.nebulaElemRight}" stop-opacity="${pal.isLight ? '0.1' : '0.22'}" />
      <stop offset="100%" stop-color="${pal.nebulaElemRight}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="geClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#geOuterBg)" stroke="${pal.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#geClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaBottom)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaRight)" />
  </g>

  <!-- Inner cosmic glass panel -->
  <rect x="22" y="${innerTop}" width="${width - 44}" height="${innerH}" rx="12" fill="${pal.panelBg}" fill-opacity="0.88" stroke="${pal.divider}" stroke-width="1.2" />

  <text x="42" y="${innerTop + 34}" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">Language Stack</text>
  <text x="42" y="${innerTop + 54}" font-family="${SANS_STACK}" font-size="12" font-weight="600" fill="${pal.inkMuted}">Repository-weighted technologies</text>
  <text x="${width - 42}" y="${innerTop + 34}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="${pal.accent}">&gt; stack.scan _</text>

  ${rowsSvg}
</svg>`;
}

/**
 * 4. Transmission — Contact Signal Pill SVG (galaxy-transmission.svg)
 */
export function generateGalaxyTransmissionSvg(config: MixtapeConfig): string {
  const pal = getGalaxyPalette(config);
  const width = 860;
  const height = 132;
  const pad = 2;
  const handle = `@${truncate(config.username || 'username', 20)}`;
  const pillW = Math.max(196, handle.length * 9 + 110);
  const pillX = (width - pillW) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Transmission — ${escapeXml(
    handle
  )}">
  <defs>
    <linearGradient id="gtOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bgA}" />
      <stop offset="100%" stop-color="${pal.bgC}" />
    </linearGradient>
    <radialGradient id="gtNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${pal.nebulaTop}" stop-opacity="${pal.isLight ? '0.14' : '0.32'}" />
      <stop offset="100%" stop-color="${pal.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gtNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${pal.nebulaBottom}" stop-opacity="${pal.isLight ? '0.12' : '0.24'}" />
      <stop offset="100%" stop-color="${pal.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="gtPillBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.pillBorderA}" stop-opacity="0.85" />
      <stop offset="50%" stop-color="${pal.pillBorderB}" stop-opacity="0.6" />
      <stop offset="100%" stop-color="${pal.pillBorderC}" stop-opacity="0.45" />
    </linearGradient>
    <clipPath id="gtClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#gtOuterBg)" stroke="${pal.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#gtClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gtNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gtNebulaBottom)" />
  </g>

  <rect x="22" y="20" width="${width - 44}" height="${height - 40}" rx="12" fill="${pal.panelBg}" fill-opacity="0.88" stroke="${pal.divider}" stroke-width="1.2" />

  <!-- Glowing Transmission Pill -->
  <g transform="translate(${pillX.toFixed(1)}, 40)">
    <rect x="0" y="0" width="${pillW}" height="52" rx="26" fill="${pal.pillBg}" stroke="url(#gtPillBorder)" stroke-width="1.5" />
    <circle cx="28" cy="26" r="14" fill="${pal.pillCircleBg}" stroke="${pal.pillCircleBorder}" stroke-width="1" />
    <text x="28" y="30.5" text-anchor="middle" font-family="${SANS_STACK}" font-size="13" font-weight="800" fill="${pal.inkPrimary}">G</text>
    <text x="52" y="22" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.accentMuted}">GitHub</text>
    <text x="52" y="38" font-family="${SANS_STACK}" font-size="14" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
      handle
    )}</text>
  </g>
</svg>`;
}

export interface GeneratedGalaxyBundle {
  'galaxy-hero.svg': string;
  'galaxy-projects.svg': string;
  'galaxy-elements.svg': string;
  'galaxy-transmission.svg': string;
}

export function generateAllGalaxySvgs(config: MixtapeConfig): GeneratedGalaxyBundle {
  return {
    'galaxy-hero.svg': generateGalaxyHeroSvg(config),
    'galaxy-projects.svg': generateGalaxyProjectsSvg(config),
    'galaxy-elements.svg': generateGalaxyElementsSvg(config),
    'galaxy-transmission.svg': generateGalaxyTransmissionSvg(config),
  };
}
