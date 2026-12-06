import { MixtapeConfig, TrackItem } from '../../types/studio';

const SERIF_STACK = "Georgia, 'Times New Roman', serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedVinylBundle {
  'vinyl-hero.svg': string;
  'vinyl-sleeve.svg': string;
  'vinyl-pressings.svg': string;
  'vinyl-grooves.svg': string;
  'vinyl-spins.svg': string;
}

interface VinylPalette {
  isMidnight: boolean;
  isLight: boolean;
  bg: string;
  plinth: string;
  surface: string;
  border: string;
  accent: string;
  accentSoft: string;
  vinyl: string;
  groove: string;
  metal: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): VinylPalette {
  if (config.vinylStyleId === 'studio-ivory') {
    return {
      isMidnight: false,
      isLight: true,
      bg: '#f5f0e7',
      plinth: '#ebe3d5',
      surface: '#faf7f2',
      border: '#d3c8b6',
      accent: '#b5632f',
      accentSoft: '#8c4b22',
      vinyl: '#1b1816',
      groove: '#352f2b',
      metal: '#6e655c',
      ink: '#1c1917',
      inkMuted: '#575049',
      inkSubtle: '#7a7168',
      barTrack: '#dfd6c7',
      heat: ['#e5ddd0', '#dbb998', '#c98e5b', '#b5632f', '#7d3f19'],
    };
  }
  const isMidnight = config.vinylStyleId === 'midnight-pressing';
  if (isMidnight) {
    return {
      isMidnight: true,
      isLight: false,
      bg: '#0e1116',
      plinth: '#141922',
      surface: '#1a202b',
      border: '#2b3444',
      accent: '#6da8c9',
      accentSoft: '#a7c6d9',
      vinyl: '#0a0c10',
      groove: '#222834',
      metal: '#c6ced9',
      ink: '#edf0f5',
      inkMuted: '#9ea8b8',
      inkSubtle: '#687385',
      barTrack: '#222a38',
      heat: ['#161b24', '#26394d', '#3a5f7a', '#5487ab', '#8dc4e3'],
    };
  }
  return {
    isMidnight: false,
    isLight: false,
    bg: '#19130f',
    plinth: '#241b15',
    surface: '#2d221b',
    border: '#45352a',
    accent: '#c9854b',
    accentSoft: '#dfb384',
    vinyl: '#0f0d0c',
    groove: '#29231f',
    metal: '#d4b48f',
    ink: '#f0e8dc',
    inkMuted: '#baa998',
    inkSubtle: '#857464',
    barTrack: '#362920',
    heat: ['#241c17', '#4a3222', '#7a4f30', '#a86c3e', '#d9a066'],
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
  if (current && lines.length < maxLines) lines.push(truncate(current, maxChars));
  return lines.slice(0, maxLines);
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'LP').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'LP').slice(0, 2).toUpperCase();
}

export function generateVinylHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Artist';
  const username = config.username.trim() || 'artist';
  const role = config.role.trim() || 'Producer';
  const location = config.location.trim() || 'Studio A';
  const bioLines = wrapLines(
    config.bio.trim() || 'Pressing clean releases in stereo — built for the long play.',
    44,
    2
  );
  const topTrack = config.tracks[0]?.name || 'Side A — Demo';
  const initials = getInitials(config.displayName, config.username);

  const grooves = [118, 108, 98, 88, 78, 68, 58]
    .map(
      (r) =>
        `<circle cx="192" cy="178" r="${r}" fill="none" stroke="${p.groove}" stroke-width="1" />`
    )
    .join('');

  const nameFontSize = displayName.length > 15 ? 28 : 34;

  const animCss = config.animateReels
    ? `<style>
    @keyframes vinylSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .lp-spin { transform-origin: 192px 178px; animation: vinylSpin 14s linear infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Vinyl Turntable Hero">
  <defs>
    <clipPath id="vinyl-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" /></clipPath>
    <clipPath id="vinyl-center-label"><circle cx="192" cy="178" r="42" /></clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#vinyl-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <!-- Recessed Turntable Plinth -->
    <rect x="16" y="16" width="388" height="344" rx="10" fill="${p.plinth}" stroke="${p.border}" stroke-width="1.2" />

    <!-- Platter Metallic Rim (generous clearance above bottom pitch controls) -->
    <circle cx="192" cy="178" r="134" fill="${p.surface}" stroke="${p.border}" stroke-width="2" />
    <circle cx="192" cy="178" r="128" fill="${p.vinyl}" />

    <!-- Spinning Vinyl Record & Label -->
    <g class="${config.animateReels ? 'lp-spin' : ''}">
      ${grooves}
      <!-- Subtle specular record highlight arc -->
      <path d="M 100,118 A 112,112 0 0 1 158,72" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.06" />
      <path d="M 226,284 A 112,112 0 0 0 284,238" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.06" />

      <!-- Center Record Label -->
      <circle cx="192" cy="178" r="44" fill="${p.accent}" />
      <g clip-path="url(#vinyl-center-label)">
        ${
          config.avatarDataUri
            ? `<image href="${escapeXml(config.avatarDataUri)}" x="150" y="136" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`
            : `<rect x="150" y="136" width="84" height="84" fill="${p.accent}" />
               <circle cx="192" cy="178" r="34" fill="none" stroke="${p.bg}" stroke-width="1" opacity="0.4" />
               <text x="192" y="165" text-anchor="middle" font-family="${MONO_STACK}" font-size="7.5" font-weight="800" fill="${p.bg}">33⅓ RPM</text>
               <text x="192" y="199" text-anchor="middle" font-family="${SERIF_STACK}" font-size="17" font-weight="700" fill="${p.bg}">${escapeXml(initials)}</text>`
        }
      </g>
      <circle cx="192" cy="178" r="42" fill="none" stroke="${p.bg}" stroke-width="1.4" />
    </g>
    <!-- Center Spindle Pin -->
    <circle cx="192" cy="178" r="5.5" fill="${p.metal}" stroke="${p.bg}" stroke-width="1.5" />

    <!-- Analog Tonearm Assembly (top-right of plinth resting on record) -->
    <circle cx="364" cy="64" r="20" fill="${p.surface}" stroke="${p.border}" stroke-width="1.5" />
    <circle cx="364" cy="64" r="8" fill="${p.metal}" />
    <path d="M 364,64 L 354,166 Q 350,200 318,228 L 302,240" fill="none" stroke="${p.metal}" stroke-width="5" stroke-linecap="round" />
    <rect x="290" y="232" width="22" height="10" rx="2" transform="rotate(-40 301 237)" fill="${p.accent}" stroke="${p.bg}" stroke-width="1" />

    <!-- Bottom Plinth Pitch & RPM Controls -->
    <rect x="32" y="330" width="44" height="16" rx="3" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="54" y="341" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" fill="${p.accent}">33⅓</text>
    <rect x="82" y="330" width="38" height="16" rx="3" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="101" y="341" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" fill="${p.inkSubtle}">45</text>
    <circle cx="376" cy="338" r="5" fill="${p.accent}" />

    <!-- Right Column: Gatefold Record Sleeve Notes -->
    <text x="428" y="46" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="2" fill="${p.accent}">HI-FI STEREO PRESSING  //  SIDE A</text>
    <line x1="428" y1="58" x2="832" y2="58" stroke="${p.border}" stroke-width="1" />

    <text x="428" y="102" font-family="${SERIF_STACK}" font-size="${nameFontSize}" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 20))}</text>
    <text x="428" y="126" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="0.6" fill="${p.inkMuted}">@${escapeXml(truncate(username, 14))} · ${escapeXml(truncate(role, 14))} · ${escapeXml(truncate(location, 12))}</text>

    <!-- Bio Card -->
    <rect x="428" y="144" width="404" height="62" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <rect x="428" y="152" width="3.5" height="46" rx="1.5" fill="${p.accent}" />
    <text x="444" y="170" font-family="${SANS_STACK}" font-size="12.5" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="444" y="189" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Now Spinning Track Strip -->
    <rect x="428" y="220" width="404" height="54" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="444" y="239" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" letter-spacing="1.6" fill="${p.accent}">NOW SPINNING // TRACK 01</text>
    <text x="444" y="261" font-family="${SERIF_STACK}" font-size="16.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(topTrack, 26))}</text>
    <text x="816" y="260" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">LP-${String(config.yearsActive || 1).padStart(2, '0')}</text>

    <!-- 3 Bottom Sleeve Metrics -->
    <rect x="428" y="288" width="126" height="64" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="442" y="309" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">PRESSINGS</text>
    <text x="442" y="337" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <rect x="567" y="288" width="126" height="64" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="581" y="309" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">SPINS / YR</text>
    <text x="581" y="337" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.accent}">${config.totalContributions.toLocaleString()}</text>

    <rect x="706" y="288" width="126" height="64" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="720" y="309" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">GOLD STARS</text>
    <text x="720" y="337" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.accentSoft}">★ ${config.totalStars.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateVinylSleeveSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = config.displayName.trim() || config.username.trim() || 'Artist';
  const username = config.username.trim() || 'artist';
  const bio = truncate(config.bio.trim() || 'Analog craftsmanship for modern codebases.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'PRESSINGS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.accentSoft },
    { label: 'SPINS / YR', value: config.totalContributions.toLocaleString(), color: p.accent },
    { label: 'LISTENERS', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      return `<g>
        <rect x="${sx}" y="130" width="157" height="52" rx="7" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="150" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="172" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Vinyl Gatefold Sleeve">
  <defs>
    <clipPath id="vinyl-sl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" /></clipPath>
    <clipPath id="vinyl-sl-av"><circle cx="88" cy="123" r="54" /></clipPath>
  </defs>
  <g clip-path="url(#vinyl-sl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.plinth}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">GATEFOLD SLEEVE</text>
    <text x="192" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.accent}">// LINER NOTES</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">@${escapeXml(username)} · ${escapeXml(config.location || 'Studio')}</text>

    <circle cx="88" cy="123" r="57" fill="${p.vinyl}" stroke="${p.accent}" stroke-width="1.6" />
    <g clip-path="url(#vinyl-sl-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="34" y="69" width="108" height="108" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="34" y="69" width="108" height="108" fill="${p.surface}" />
             <text x="88" y="131" text-anchor="middle" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="88" cy="123" r="5" fill="${p.bg}" stroke="${p.metal}" stroke-width="1.2" />

    <text x="168" y="88" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.accent}">${escapeXml(truncate(config.role || 'Developer', 22)).toUpperCase()}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateVinylPressingsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  // Distinct collector wax colors intentionally independent of the Warm Walnut / Midnight themes
  const pressingWax = [
    {
      base: '#9e162b',
      mid: '#cc243d',
      rim: '#f25c72',
      groove: '#5e0a17',
      labelBg: '#fbf6ec',
      labelAccent: '#c41e38',
    },
    {
      base: '#117556',
      mid: '#1b9e75',
      rim: '#52d9ad',
      groove: '#094532',
      labelBg: '#fbf6ec',
      labelAccent: '#168562',
    },
    {
      base: '#5a2e94',
      mid: '#7945bf',
      rim: '#b084f5',
      groove: '#35185c',
      labelBg: '#fbf6ec',
      labelAccent: '#6b38b0',
    },
    {
      base: '#b89614',
      mid: '#dec02a',
      rim: '#f7e372',
      groove: '#735c09',
      labelBg: '#1c1a17',
      labelAccent: '#ebd03f',
    },
  ];

  const waxDefs = tracks
    .map((_, i) => {
      const w = pressingWax[i % pressingWax.length];
      return `<radialGradient id="vinyl-wax-${i}" cx="42%" cy="38%" r="62%">
        <stop offset="0%" stop-color="${w.rim}" />
        <stop offset="52%" stop-color="${w.mid}" />
        <stop offset="100%" stop-color="${w.base}" />
      </radialGradient>`;
    })
    .join('\n    ');

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 64 + row * 136;
      const cw = 394;
      const ch = 122;
      const vx = cx + cw - 34;
      const vy = cy + ch / 2;
      const w = pressingWax[i % pressingWax.length];
      const desc = wrapLines(track.description || 'Limited pressing open-source record.', 42, 2);

      return `<g>
        <!-- Peeking Collector Colored Vinyl Disc (distinct from theme palette) -->
        <circle cx="${vx}" cy="${vy}" r="43" fill="url(#vinyl-wax-${i})" stroke="${w.rim}" stroke-width="1.3" />
        <circle cx="${vx}" cy="${vy}" r="38" fill="none" stroke="${w.groove}" stroke-width="0.9" opacity="0.7" />
        <circle cx="${vx}" cy="${vy}" r="33.5" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.65" />
        <circle cx="${vx}" cy="${vy}" r="29" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.65" />
        <circle cx="${vx}" cy="${vy}" r="24.5" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.6" />
        <circle cx="${vx}" cy="${vy}" r="20" fill="none" stroke="${w.groove}" stroke-width="0.8" opacity="0.55" />
        <!-- Glossy Studio Light Sheen on Wax -->
        <path d="M ${vx + 10},${vy - 33} A 34,34 0 0 1 ${vx + 33},${vy - 10}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.24" />
        <path d="M ${vx + 14},${vy + 31} A 34,34 0 0 0 ${vx + 33},${vy + 11}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.14" />
        <!-- Vintage Center Record Label & Spindle -->
        <circle cx="${vx}" cy="${vy}" r="15.5" fill="${w.labelBg}" stroke="${w.groove}" stroke-width="0.8" />
        <circle cx="${vx}" cy="${vy}" r="12" fill="none" stroke="${w.labelAccent}" stroke-width="1.4" opacity="0.85" />
        <circle cx="${vx}" cy="${vy}" r="5.5" fill="none" stroke="${w.labelAccent}" stroke-width="0.7" opacity="0.55" />
        <circle cx="${vx}" cy="${vy}" r="3.2" fill="${p.bg}" stroke="${w.groove}" stroke-width="0.7" />

        <!-- Subtle Sleeve Edge Shadow over Vinyl -->
        <rect x="${cx + cw - 40}" y="${vy - 41}" width="5" height="82" fill="#000000" opacity="${p.isLight ? '0.18' : '0.34'}" />

        <!-- Album Jacket Sleeve -->
        <rect x="${cx}" y="${cy}" width="${cw - 40}" height="${ch}" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1.2" />
        <text x="${cx + 16}" y="${cy + 24}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.accent}">LP-0${i + 1} // SIDE ${i < 2 ? 'A' : 'B'}</text>
        <text x="${cx + cw - 56}" y="${cy + 24}" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${p.accentSoft}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 16}" y1="${cy + 34}" x2="${cx + cw - 56}" y2="${cy + 34}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 16}" y="${cy + 56}" font-family="${SERIF_STACK}" font-size="17" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 26))}</text>
        <text x="${cx + 16}" y="${cy + 76}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 16}" y="${cy + 92}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <circle cx="${cx + 21}" cy="${cy + 108}" r="3.5" fill="${track.languageColor || p.accent}" />
        <text x="${cx + 31}" y="${cy + 111.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.language || 'Vinyl', 16))}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vinyl Featured Pressings">
  <defs>
    <clipPath id="vinyl-pr-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" /></clipPath>
    ${waxDefs}
  </defs>
  <g clip-path="url(#vinyl-pr-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.plinth}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">FEATURED PRESSINGS</text>
    <text x="218" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.accent}">// LP-01 — 04</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">180G VINYL ARCHIVE</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateVinylGroovesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 72 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 62 + i * rowH;
      const trackW = 470;
      const fillW = Math.max(14, Math.round((g.percent / 100) * trackW));
      const thumbX = 248 + fillW;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="36" rx="7" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
        <text x="44" y="${ry + 22}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkSubtle}">CH 0${i + 1}</text>
        <text x="98" y="${ry + 22.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 14))}</text>

        <!-- Analog Mixer Fader Track -->
        <rect x="248" y="${ry + 15}" width="${trackW}" height="6" rx="3" fill="${p.barTrack}" />
        <rect x="248" y="${ry + 15}" width="${fillW}" height="6" rx="3" fill="${i === 0 ? p.accent : p.accentSoft}" opacity="0.88" />
        <!-- Tactile Fader Cap -->
        <rect x="${thumbX - 6}" y="${ry + 9}" width="12" height="18" rx="2.5" fill="${p.metal}" stroke="${p.bg}" stroke-width="1.2" />
        <line x1="${thumbX}" y1="${ry + 12}" x2="${thumbX}" y2="${ry + 24}" stroke="${p.bg}" stroke-width="1.2" />

        <text x="814" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vinyl Groove Language Mix">
  <defs><clipPath id="vinyl-gr-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" /></clipPath></defs>
  <g clip-path="url(#vinyl-gr-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.plinth}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">GROOVE MIX</text>
    <text x="148" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.accent}">// ANALOG FADERS</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">FREQUENCY BALANCE</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateVinylSpinsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 250;
  const bars = config.weeklyBars.length === 52 ? config.weeklyBars : new Array(52).fill(1);
  const last26 = bars.slice(26);
  const maxWeek = Math.max(1, ...last26);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = last26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const hash = ((col * 17 + row * 31 + weekVal * 9) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      cells.push(
        `<circle cx="${36 + col * 20}" cy="${74 + row * 20}" r="${level === 0 ? 4.5 : 6.2}" fill="${p.heat[level]}" />`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vinyl Spin Log">
  <defs><clipPath id="vinyl-sp-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" /></clipPath></defs>
  <g clip-path="url(#vinyl-sp-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.plinth}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.ink}">SPIN LOG</text>
    <text x="128" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.accent}">// 26-WEEK ACOUSTIC MATRIX</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">33⅓ RPM</text>

    ${cells.join('\n')}
    <text x="28" y="226" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">26 WEEKS OF SESSIONS</text>

    <rect x="566" y="64" width="266" height="50" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">SPIN STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accent}">${config.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST SIDE</text>
    <text x="816" y="153" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accentSoft}">${config.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="8" fill="${p.plinth}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">YEARLY SPINS</text>
    <text x="816" y="209" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllVinylSvgs(config: MixtapeConfig): GeneratedVinylBundle {
  return {
    'vinyl-hero.svg': generateVinylHeroSvg(config),
    'vinyl-sleeve.svg': generateVinylSleeveSvg(config),
    'vinyl-pressings.svg': generateVinylPressingsSvg(config),
    'vinyl-grooves.svg': generateVinylGroovesSvg(config),
    'vinyl-spins.svg': generateVinylSpinsSvg(config),
  };
}
