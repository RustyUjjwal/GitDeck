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

function getLanguageCode(lang: string): string {
  const map: Record<string, string> = {
    TypeScript: 'TS',
    JavaScript: 'JS',
    MATLAB: 'ML',
    Python: 'PY',
    CSS: 'CS',
    HTML: 'HT',
    Java: 'JV',
    Rust: 'RS',
    Go: 'GO',
    'C++': 'C+',
    C: 'C',
    Swift: 'SW',
    Kotlin: 'KT',
    Shell: 'SH',
    Vue: 'VU',
    Svelte: 'SV',
  };
  if (map[lang]) return map[lang];
  return (lang || 'CD').slice(0, 2).toUpperCase();
}

function renderMetroPortraitFallback(cx: number, cy: number, r: number, initials: string): string {
  const s = r / 38;
  return `<g transform="translate(${cx}, ${cy}) scale(${s.toFixed(3)})">
    <circle cx="0" cy="0" r="40" fill="#dbe6f2" />
    <circle cx="0" cy="-7" r="15" fill="#d4a373" />
    <path d="M-16 -9 C-16 -24 -7 -28 0 -28 C8 -28 16 -23 16 -9 C13 -16 7 -18 0 -18 C-7 -18 -13 -15 -16 -9 Z" fill="#1e2430" />
    <path d="M-28 38 C-28 16 -15 9 0 9 C15 9 28 16 28 38 Z" fill="#2b425c" />
    <rect x="-11" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <rect x="2" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <line x1="-2" y1="-7.5" x2="2" y2="-7.5" stroke="#181c24" stroke-width="1.4" />
    <text x="0" y="28" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" fill="#e2e8f0" opacity="0.85">${escapeXml(
      initials
    )}</text>
  </g>`;
}

interface MetroPalette {
  isDay: boolean;
  heroBg: string;
  heroBorder: string;
  cardBg: string;
  cardBorder: string;
  divider: string;
  gridDot: string;
  inkPrimary: string;
  inkSecondary: string;
  inkBody: string;
  inkMuted: string;
  inkSubtle: string;
  stationFill: string;
  stationCenter: string;
  hubRingBg: string;
  hubRingStroke: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  trackBg: string;
  endCapFill: string;
  endCapStroke: string;
  trainColor: string;
  trainSpurColor: string;
  levelColors: [string, string, string, string, string];
}

function getMetroPalette(config: MixtapeConfig): MetroPalette {
  const isDay = config.metroStyleId === 'daylight-map';
  if (isDay) {
    return {
      isDay: true,
      heroBg: '#f6f3eb',
      heroBorder: '#d6cfc2',
      cardBg: '#fbfaf6',
      cardBorder: '#d8d2c6',
      divider: '#e5dfd3',
      gridDot: '#cfc8ba',
      inkPrimary: '#141923',
      inkSecondary: '#2d3748',
      inkBody: '#4a5568',
      inkMuted: '#64748b',
      inkSubtle: '#7b8798',
      stationFill: '#fbfaf6',
      stationCenter: '#141923',
      hubRingBg: '#fbfaf6',
      hubRingStroke: '#141923',
      pillBg: '#141923',
      pillBorder: '#141923',
      pillText: '#fbfaf6',
      trackBg: '#e7e2d6',
      endCapFill: '#fbfaf6',
      endCapStroke: '#141923',
      trainColor: '#141923',
      trainSpurColor: '#78350f',
      levelColors: ['#eae5da', '#bfdbfe', '#60a5fa', '#2563eb', '#1e3a8a'],
    };
  }
  return {
    isDay: false,
    heroBg: '#0b0f16',
    heroBorder: '#1e293b',
    cardBg: '#0e131b',
    cardBorder: '#1f2937',
    divider: '#1e293b',
    gridDot: '#233044',
    inkPrimary: '#ffffff',
    inkSecondary: '#cbd5e1',
    inkBody: '#94a3b8',
    inkMuted: '#64748b',
    inkSubtle: '#475569',
    stationFill: '#0d1117',
    stationCenter: '#f8fafc',
    hubRingBg: '#0b0f16',
    hubRingStroke: '#f8fafc',
    pillBg: '#111827',
    pillBorder: '#334155',
    pillText: '#f1f5f9',
    trackBg: '#17202e',
    endCapFill: '#0e131b',
    endCapStroke: '#ffffff',
    trainColor: '#ffffff',
    trainSpurColor: '#fef08a',
    levelColors: ['#151d29', '#1d3b66', '#2563eb', '#38bdf8', '#93c5fd'],
  };
}

/**
 * 1. Commit Metro Transit Map Hero SVG (metro-hero.svg)
 * Features 4 colorful subway lines radiating from the central @username avatar hub
 * with live animated train pulses traveling along every track and stations named after repos.
 */
export function generateMetroHeroSvg(config: MixtapeConfig): string {
  const pal = getMetroPalette(config);
  const width = 860;
  const height = 388;

  const tracks = config.tracks.slice(0, 8);
  const g0 = config.genres[0] || { name: 'TypeScript', color: '#3b82f6', percent: 50 };
  const g1 = config.genres[1] || { name: 'MATLAB', color: '#e16737', percent: 18 };
  const g2 = config.genres[2] || { name: 'Python', color: '#22c55e', percent: 16 };
  const g3 = config.genres[3] || { name: 'CSS', color: '#a855f7', percent: 6 };

  const lineColors = {
    tl: g0.color || '#3b82f6',
    tr: g1.color || '#e16737',
    bl: g2.color || '#22c55e',
    br: g3.color || '#38bdf8',
  };

  const initials =
    config.displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'UK';

  // Metro track paths radiating cleanly at 45° diagonals from central hub (430, 206)
  const pathTL = 'M 430 206 L 340 124 L 88 124';
  const pathTR = 'M 430 206 L 520 124 L 772 124';
  const pathBL = 'M 430 206 L 340 288 L 88 288';
  const pathBR = 'M 430 206 L 520 288 L 772 288';
  // Secondary parallel spur on bottom-left (just like in the video)
  const pathBL2 = 'M 430 206 L 326 322 L 108 322';

  // Assign tracks to the 8 station positions across the 4 transit lines
  const stations = [
    { x: 148, y: 124, labelY: 109, track: tracks[0], color: lineColors.tl, anchor: 'middle' },
    { x: 276, y: 124, labelY: 146, track: tracks[1], color: lineColors.tl, anchor: 'middle' },
    { x: 584, y: 124, labelY: 109, track: tracks[2], color: lineColors.tr, anchor: 'middle' },
    { x: 708, y: 124, labelY: 146, track: tracks[5], color: lineColors.tr, anchor: 'middle' },
    { x: 270, y: 288, labelY: 273, track: tracks[3], color: lineColors.bl, anchor: 'middle' },
    { x: 162, y: 322, labelY: 342, track: tracks[6], color: '#eab308', anchor: 'middle' },
    { x: 590, y: 288, labelY: 273, track: tracks[4], color: lineColors.br, anchor: 'middle' },
    { x: 708, y: 288, labelY: 310, track: tracks[7], color: lineColors.br, anchor: 'middle' },
  ];

  const stationsSvg = stations
    .filter((s) => Boolean(s.track))
    .map((s) => {
      const name = truncate(s.track!.name, 22);
      return `
      <g>
        <circle cx="${s.x}" cy="${s.y}" r="6.5" fill="${pal.stationFill}" stroke="${s.color}" stroke-width="3" />
        <circle cx="${s.x}" cy="${s.y}" r="2.2" fill="${pal.stationCenter}" />
        <text x="${s.x}" y="${s.labelY}" text-anchor="${s.anchor}" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkSecondary}">${escapeXml(
        name
      )}</text>
      </g>`;
    })
    .join('');

  // Subtle map background grid dots
  const gridDots: string[] = [];
  for (let gx = 40; gx <= 820; gx += 44) {
    for (let gy = 86; gy <= 350; gy += 44) {
      gridDots.push(`<circle cx="${gx}" cy="${gy}" r="1" fill="${pal.gridDot}" opacity="${pal.isDay ? '0.75' : '0.55'}" />`);
    }
  }

  const hubAvatar = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="404" y="180" width="52" height="52" preserveAspectRatio="xMidYMid slice" clip-path="url(#metroHubClip)" />`
    : `<g clip-path="url(#metroHubClip)">
        ${renderMetroPortraitFallback(430, 206, 26, initials)}
      </g>`;

  const animCss = config.animateReels
    ? `
      @keyframes trainForward {
        0% { stroke-dashoffset: 420; }
        100% { stroke-dashoffset: 0; }
      }
      @keyframes trainReverse {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 420; }
      }
      @keyframes hubPulse {
        0%, 100% { opacity: 0.22; transform: scale(1); }
        50% { opacity: 0.55; transform: scale(1.1); }
      }
      .train-1 {
        stroke-dasharray: 14 406;
        animation: trainForward 4.6s linear infinite;
      }
      .train-2 {
        stroke-dasharray: 14 406;
        animation: trainReverse 5.2s linear infinite;
      }
      .train-3 {
        stroke-dasharray: 14 406;
        animation: trainForward 5.8s linear infinite;
      }
      .train-4 {
        stroke-dasharray: 14 406;
        animation: trainReverse 4.9s linear infinite;
      }
      .hub-ring-pulse {
        transform-origin: 0px 0px;
        animation: hubPulse 3s ease-in-out infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Commit Metro Map">
  <defs>
    <style>${animCss}</style>
    <clipPath id="metroHubClip">
      <circle cx="430" cy="206" r="26" />
    </clipPath>
  </defs>

  <!-- Outer Transit Map Canvas -->
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="12" fill="${pal.heroBg}" stroke="${pal.heroBorder}" stroke-width="1.5" />

  <!-- Subtle Transit Map Grid Dots -->
  <g>${gridDots.join('')}</g>

  <!-- Top-Left Title Header -->
  <text x="28" y="34" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkMuted}" letter-spacing="1.8">COMMIT METRO</text>
  <text x="28" y="60" font-family="${SANS_STACK}" font-size="21" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.3">Every line is a language, every stop a project</text>

  <!-- Base Subway Track Lines -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${pathTL}" stroke="${lineColors.tl}" stroke-width="5" opacity="0.9" />
    <path d="${pathTR}" stroke="${lineColors.tr}" stroke-width="5" opacity="0.9" />
    <path d="${pathBL}" stroke="${lineColors.bl}" stroke-width="5" opacity="0.9" />
    <path d="${pathBL2}" stroke="#eab308" stroke-width="4" opacity="0.86" />
    <path d="${pathBR}" stroke="${lineColors.br}" stroke-width="5" opacity="0.9" />
  </g>

  <!-- Animated Train Pulses gliding along each subway track -->
  ${
    config.animateReels
      ? `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path class="train-1" d="${pathTL}" stroke="${pal.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-2" d="${pathTR}" stroke="${pal.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-3" d="${pathBL}" stroke="${pal.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-4" d="${pathBL2}" stroke="${pal.trainSpurColor}" stroke-width="3" opacity="0.88" />
          <path class="train-1" d="${pathBR}" stroke="${pal.trainColor}" stroke-width="3.6" opacity="0.9" />
        </g>`
      : ''
  }

  <!-- End-of-line Terminal Line Badges -->
  <g font-family="${MONO_STACK}" font-size="9" font-weight="700">
    <!-- Top-Left Line Badge -->
    <rect x="34" y="114" width="44" height="20" rx="4" fill="${lineColors.tl}" />
    <text x="56" y="127" text-anchor="middle" fill="#ffffff">${escapeXml(getLanguageCode(g0.name))}</text>

    <!-- Top-Right Line Badge -->
    <rect x="782" y="114" width="44" height="20" rx="4" fill="${lineColors.tr}" />
    <text x="804" y="127" text-anchor="middle" fill="#ffffff">${escapeXml(getLanguageCode(g1.name))}</text>

    <!-- Bottom-Left Line Badge -->
    <rect x="34" y="278" width="44" height="20" rx="4" fill="${lineColors.bl}" />
    <text x="56" y="291" text-anchor="middle" fill="#ffffff">${escapeXml(getLanguageCode(g2.name))}</text>

    <!-- Bottom-Left Secondary Spur Badge -->
    <rect x="54" y="312" width="44" height="20" rx="4" fill="#eab308" />
    <text x="76" y="325" text-anchor="middle" fill="#0f172a">JS</text>

    <!-- Bottom-Right Line Badge -->
    <rect x="782" y="278" width="44" height="20" rx="4" fill="${lineColors.br}" />
    <text x="804" y="291" text-anchor="middle" fill="#ffffff">${escapeXml(getLanguageCode(g3.name))}</text>
  </g>

  <!-- Repo Stations along the tracks -->
  ${stationsSvg}

  <!-- Central Interchange Hub with Owner Avatar -->
  <g transform="translate(430, 206)">
    <circle class="hub-ring-pulse" cx="0" cy="0" r="35" fill="none" stroke="${pal.isDay ? '#2563eb' : '#38bdf8'}" stroke-width="2" opacity="0.3" />
    <circle cx="0" cy="0" r="30" fill="${pal.hubRingBg}" stroke="${pal.hubRingStroke}" stroke-width="3" />
  </g>
  ${hubAvatar}
  <circle cx="430" cy="206" r="26" fill="none" stroke="${pal.hubRingBg}" stroke-width="1.5" />

  <!-- Central @username Hub Pill -->
  <rect x="372" y="242" width="116" height="20" rx="10" fill="${pal.pillBg}" stroke="${pal.pillBorder}" stroke-width="1" />
  <text x="430" y="255.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.pillText}">@${escapeXml(
    truncate(config.username, 15)
  )}</text>

  <!-- Subtle bottom-right watermark -->
  <text x="830" y="368" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkSubtle}">commit-metro</text>
</svg>`;
}

/**
 * 2. "Interchange" Profile Card SVG (metro-interchange.svg)
 */
export function generateMetroInterchangeSvg(config: MixtapeConfig): string {
  const pal = getMetroPalette(config);
  const width = 860;
  const height = 162;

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
      )}" x="744" y="46" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#metroIntAvatar)" />`
    : `<g clip-path="url(#metroIntAvatar)">
        ${renderMetroPortraitFallback(784, 86, 40, initials)}
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Interchange">
  <defs>
    <clipPath id="metroIntClip">
      <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" />
    </clipPath>
    <clipPath id="metroIntAvatar">
      <circle cx="784" cy="86" r="40" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroIntClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${pal.cardBg}" />
    <!-- Top Transit Blue Line Stripe -->
    <rect x="0" y="0" width="${width}" height="4.5" fill="#2563eb" />

    <!-- Interchange Header -->
    <circle cx="32" cy="27" r="5" fill="${pal.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="${pal.inkSecondary}">Interchange</text>

    <!-- Display Name & Bio -->
    <text x="26" y="74" font-family="${SANS_STACK}" font-size="27" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.4">${escapeXml(
      truncate(config.displayName, 34)
    )}</text>
    <text x="26" y="100" font-family="${SANS_STACK}" font-size="13.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
      truncate(config.bio, 80)
    )}</text>

    <line x1="26" y1="119" x2="712" y2="119" stroke="${pal.divider}" stroke-width="1" />
    <text x="26" y="140" font-family="${MONO_STACK}" font-size="11" font-weight="500" fill="${pal.inkMuted}">${escapeXml(
      truncate(metaLine, 88)
    )}</text>

    <!-- Circular Framed Avatar with Transit Ring -->
    ${avatarContent}
    <circle cx="784" cy="86" r="40" fill="none" stroke="#2563eb" stroke-width="3" />
    <circle cx="784" cy="86" r="44" fill="none" stroke="${pal.divider}" stroke-width="1" />
  </g>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" fill="none" stroke="${pal.cardBorder}" stroke-width="1.5" />
</svg>`;
}

/**
 * 3. 2x2 Grid of "Station 01".."Station 04" Cards (metro-stations.svg)
 */
export function generateMetroStationsSvg(config: MixtapeConfig): string {
  const pal = getMetroPalette(config);
  const width = 860;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const pad = 2;
  const gap = 16;
  const cardW = (width - pad * 2 - gap) / 2;
  const cardH = 140;
  const height = rows * cardH + (rows - 1) * gap + pad * 2;

  const clips = featured
    .map(
      (_, idx) =>
        `<clipPath id="stClip${idx}"><rect x="0" y="0" width="${cardW}" height="${cardH}" rx="8" /></clipPath>`
    )
    .join('');

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = pad + col * (cardW + gap);
      const y = pad + row * (cardH + gap);
      const lineColor = track.languageColor || '#3b82f6';
      const code = getLanguageCode(track.language);
      const [line1, line2] = wrapTwoLines(track.description, 48);

      return `
      <g transform="translate(${x}, ${y})">
        <g clip-path="url(#stClip${idx})">
          <rect x="0" y="0" width="${cardW}" height="${cardH}" fill="${pal.cardBg}" />
          <!-- Top Transit Line Color Stripe -->
          <rect x="0" y="0" width="${cardW}" height="4.5" fill="${escapeXml(lineColor)}" />

          <!-- Station Header -->
          <circle cx="24" cy="26" r="4.5" fill="${pal.cardBg}" stroke="${escapeXml(lineColor)}" stroke-width="2.2" />
          <text x="36" y="30" font-family="${SANS_STACK}" font-size="11" font-weight="700" fill="${pal.inkSecondary}">Station 0${
            idx + 1
          }</text>

          <!-- Top-Right Line Badge -->
          <rect x="${cardW - 44}" y="16" width="26" height="18" rx="4" fill="${escapeXml(lineColor)}" />
          <text x="${cardW - 31}" y="28.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="#ffffff">${escapeXml(
        code
      )}</text>

          <!-- Repo Title & 2-Line Description -->
          <text x="20" y="56" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
            truncate(track.name, 33)
          )}</text>

          <text x="20" y="77" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
            line1
          )}</text>
          ${
            line2
              ? `<text x="20" y="94" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
                  line2
                )}</text>`
              : ''
          }

          <line x1="20" y1="108" x2="${cardW - 20}" y2="108" stroke="${pal.divider}" stroke-width="1" />

          <text x="20" y="126" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkMuted}">★ ${
            track.stars
          }</text>
          <circle cx="72" cy="122" r="4" fill="${pal.cardBg}" stroke="${escapeXml(lineColor)}" stroke-width="2" />
          <text x="83" y="126" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSecondary}">${escapeXml(
            truncate(track.language, 16)
          )}</text>
        </g>

        <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="8" fill="none" stroke="${pal.cardBorder}" stroke-width="1.5" />
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Commit Metro Stations">
  <defs>${clips}</defs>
  ${cardsSvg}
</svg>`;
}

/**
 * 4. "Lines" (Top Languages) Card SVG (metro-lines.svg)
 */
export function generateMetroLinesSvg(config: MixtapeConfig): string {
  const pal = getMetroPalette(config);
  const width = 860;
  const genres = config.genres.slice(0, 6);
  const rowH = 34;
  const topOffset = 52;
  const height = Math.max(130, topOffset + genres.length * rowH + 18);
  const maxPct = Math.max(1, ...genres.map((g) => g.percent));
  const trackX = 204;
  const trackW = 568;

  const rowsSvg = genres
    .map((g, idx) => {
      const y = topOffset + idx * rowH;
      const fillW = Math.max(18, Math.round((g.percent / maxPct) * (trackW * 0.94)));
      const code = getLanguageCode(g.name);

      return `
      <g transform="translate(0, ${y})">
        <rect x="26" y="0" width="20" height="16" rx="3.5" fill="${escapeXml(g.color)}" />
        <text x="36" y="11" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="#ffffff">${escapeXml(
          code
        )}</text>
        <text x="56" y="12.5" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
          truncate(g.name, 16)
        )}</text>

        <!-- Subway Line Bar -->
        <rect x="${trackX}" y="3.5" width="${trackW}" height="9.5" rx="4.75" fill="${pal.trackBg}" />
        <rect x="${trackX}" y="3.5" width="${fillW}" height="9.5" rx="4.75" fill="${escapeXml(
          g.color
        )}" />
        <!-- Station End Cap Dot -->
        <circle cx="${trackX + fillW - 4}" cy="8.25" r="3" fill="${pal.endCapFill}" stroke="${pal.endCapStroke}" stroke-width="1.4" />

        <text x="830" y="12.5" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.inkSecondary}">${
          g.percent
        }%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Commit Metro Lines">
  <defs>
    <clipPath id="metroLinesClip">
      <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroLinesClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${pal.cardBg}" />
    <rect x="0" y="0" width="${width}" height="4.5" fill="#2563eb" />

    <circle cx="32" cy="27" r="5" fill="${pal.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${pal.inkPrimary}">Lines</text>

    ${rowsSvg}
  </g>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" fill="none" stroke="${pal.cardBorder}" stroke-width="1.5" />
</svg>`;
}

/**
 * 5. "Timetable · 26 weeks" Activity Heatmap & Service Stats SVG (metro-timetable.svg)
 */
export function generateMetroTimetableSvg(config: MixtapeConfig): string {
  const pal = getMetroPalette(config);
  const width = 860;
  const height = 212;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 12;
  const cellGap = 4;
  const startX = 28;
  const startY = 56;

  // Cool transit-blue intensity ladder
  const levelColors = pal.levelColors;
  const cells: string[] = [];

  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const weekRatio = weekVal / maxWeek;

    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-metro-${col}-${row}`);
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
      const pulseClass = config.animateReels && isPeak ? 'tt-pulse' : '';
      const delay = isPeak
        ? ` style="animation-delay: -${((col * 0.17 + row * 0.29) % 3).toFixed(2)}s"`
        : '';

      cells.push(
        `<rect class="${pulseClass}"${delay} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="2.5" fill="${levelColors[level]}" />`
      );
    }
  }

  const animCss = config.animateReels
    ? `
      @keyframes ttGlow {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .tt-pulse {
        animation: ttGlow 2.6s ease-in-out infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Commit Metro Timetable 26 Weeks">
  <defs>
    <style>${animCss}</style>
    <clipPath id="metroTtClip">
      <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroTtClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${pal.cardBg}" />
    <rect x="0" y="0" width="${width}" height="4.5" fill="#2563eb" />

    <circle cx="32" cy="27" r="5" fill="${pal.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${pal.inkPrimary}">Timetable · 26 weeks</text>

    <!-- 26x7 Transit Timetable Activity Grid -->
    <g id="metro-grid">
      ${cells.join('')}
    </g>

    <line x1="478" y1="50" x2="478" y2="178" stroke="${pal.divider}" stroke-width="1" />

    <!-- Right Stacked Service Metrics -->
    <g transform="translate(516, 52)">
      <text x="0" y="10" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">RUNNING NOW</text>
      <text x="0" y="34" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.currentStreak} ${
        config.currentStreak === 1 ? 'day' : 'days'
      }</text>

      <text x="0" y="66" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">LONGEST SERVICE</text>
      <text x="0" y="90" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.longestStreak} ${
        config.longestStreak === 1 ? 'day' : 'days'
      }</text>

      <text x="0" y="122" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">TRIPS THIS YEAR</text>
      <text x="0" y="146" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.totalContributions.toLocaleString()}</text>
    </g>
  </g>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8" fill="none" stroke="${pal.cardBorder}" stroke-width="1.5" />
</svg>`;
}

export interface GeneratedMetroBundle {
  'metro-hero.svg': string;
  'metro-interchange.svg': string;
  'metro-stations.svg': string;
  'metro-lines.svg': string;
  'metro-timetable.svg': string;
}

export function generateAllMetroSvgs(config: MixtapeConfig): GeneratedMetroBundle {
  return {
    'metro-hero.svg': generateMetroHeroSvg(config),
    'metro-interchange.svg': generateMetroInterchangeSvg(config),
    'metro-stations.svg': generateMetroStationsSvg(config),
    'metro-lines.svg': generateMetroLinesSvg(config),
    'metro-timetable.svg': generateMetroTimetableSvg(config),
  };
}
