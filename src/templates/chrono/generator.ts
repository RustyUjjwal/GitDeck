import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const DISPLAY_STACK = "'Georgia', 'Times New Roman', serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface ChronoPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  dialFace: string;
  bezel: string;
  border: string;
  accent: string;
  secondary: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): ChronoPalette {
  if (config.chronoStyleId === 'ivory-dial') {
    return {
      isLight: true,
      bg: '#f5f1e8',
      surface: '#fbf8f2',
      surfaceAlt: '#ece6d9',
      dialFace: '#faf7f0',
      bezel: '#d5cbb8',
      border: '#d6cebe',
      accent: '#2b4d7d',
      secondary: '#9c6e3b',
      ink: '#171c24',
      inkMuted: '#4c5460',
      inkSubtle: '#7b828e',
      barTrack: '#e4ddd0',
      heat: ['#e7e1d4', '#c5d1e2', '#8da7c7', '#4e73a1', '#2b4d7d'],
    };
  }
  return {
    isLight: false,
    bg: '#101318',
    surface: '#161b23',
    surfaceAlt: '#1e2530',
    dialFace: '#121720',
    bezel: '#2c3544',
    border: '#27303e',
    accent: '#d4af70',
    secondary: '#7fa4c4',
    ink: '#f1eee8',
    inkMuted: '#a2aab7',
    inkSubtle: '#6c7585',
    barTrack: '#1f2633',
    heat: ['#1b212c', '#3c3629', '#6b5b3c', '#a38652', '#d4af70'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'CH').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'CH').slice(0, 2).toUpperCase();
}

function wrapLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = truncate(lines[maxLines - 1], maxChars - 1);
  }
  return lines;
}

function renderHorologyEmblem(index: number, x: number, y: number, p: ChronoPalette): string {
  const cx = x + 13;
  const cy = y + 13;
  const k = index % 4;
  if (k === 0) {
    // Tourbillon cage
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.accent}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="${p.secondary}" stroke-width="1" />
      <line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="${p.accent}" stroke-width="1.1" />
      <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}" stroke="${p.accent}" stroke-width="1.1" />
      <circle cx="${cx}" cy="${cy}" r="2.2" fill="${p.accent}" />
    </g>`;
  }
  if (k === 1) {
    // Escapement crown gear
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.secondary}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy}" r="5.2" fill="none" stroke="${p.accent}" stroke-width="1.5" stroke-dasharray="2.6 2" />
      <circle cx="${cx}" cy="${cy}" r="2" fill="${p.ink}" />
    </g>`;
  }
  if (k === 2) {
    // Chronograph sub-dial hands
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.accent}" stroke-width="1.2" />
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 6.5}" stroke="${p.ink}" stroke-width="1.4" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy}" x2="${cx + 4.8}" y2="${cy + 2.5}" stroke="${p.accent}" stroke-width="1.3" stroke-linecap="round" />
      <circle cx="${cx}" cy="${cy}" r="1.8" fill="${p.accent}" />
    </g>`;
  }
  // Balance wheel jewel
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.secondary}" stroke-width="1.2" />
    <polygon points="${cx},${cy - 6.5} ${cx + 5.5},${cy} ${cx},${cy + 6.5} ${cx - 5.5},${cy}" fill="none" stroke="${p.accent}" stroke-width="1.3" />
    <circle cx="${cx}" cy="${cy}" r="2.2" fill="${p.secondary}" />
  </g>`;
}

export function generateChronoHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Horologist';
  const username = config.username.trim() || 'watchmaker';
  const role = (config.role.trim() || 'Systems Architect').toUpperCase();
  const location = (config.location.trim() || 'GENEVA').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Engineering software with Swiss mechanical precision and enduring craft.',
    46,
    2
  );
  const initials = getInitials(config.displayName, config.username);
  const caliberCode = `CAL. ${Math.max(19, 20 + (config.yearsActive || 1))}04`;

  // Watch dial center on right side
  const dx = 678;
  const dy = 194;
  const dialTicks: string[] = [];
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 * Math.PI) / 180;
    const isHour = i % 5 === 0;
    const rOuter = 114;
    const rInner = isHour ? 100 : 108;
    const x1 = (dx + Math.sin(angle) * rInner).toFixed(1);
    const y1 = (dy - Math.cos(angle) * rInner).toFixed(1);
    const x2 = (dx + Math.sin(angle) * rOuter).toFixed(1);
    const y2 = (dy - Math.cos(angle) * rOuter).toFixed(1);
    dialTicks.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${
        isHour ? p.accent : p.inkSubtle
      }" stroke-width="${isHour ? 2 : 0.9}" stroke-linecap="round" opacity="${isHour ? 0.95 : 0.55}" />`
    );
  }

  const animCss = config.animateReels
    ? `<style>
    @keyframes chronoSweep {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .chrono-sec {
      transform-origin: ${dx}px ${dy}px;
      animation: chronoSweep 18s linear infinite;
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Swiss Chronograph Hero">
  <defs>
    <clipPath id="ch-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="ch-hero-av"><circle cx="72" cy="144" r="36" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#ch-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <!-- Top horological rail -->
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="2" fill="${p.accent}">CHRONOMÈTRE CERTIFIÉ · ${escapeXml(caliberCode)}</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${p.inkMuted}">${escapeXml(location)} · ${config.yearsActive}Y RESERVE</text>

    <!-- Portrait medallion + Identity -->
    <g clip-path="url(#ch-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="36" y="108" width="72" height="72" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="36" y="108" width="72" height="72" fill="${p.surfaceAlt}" />
             <text x="72" y="153" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="24" font-weight="700" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="72" cy="144" r="36" fill="none" stroke="${p.accent}" stroke-width="1.6" />
    <circle cx="72" cy="144" r="40" fill="none" stroke="${p.border}" stroke-width="0.9" stroke-dasharray="3 3" />

    <text x="128" y="130" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.6" fill="${p.secondary}">${escapeXml(truncate(role, 32))}</text>
    <text x="128" y="164" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 16 ? 28 : 34}" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 22))}</text>
    <text x="128" y="185" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <!-- Bio copy -->
    <text x="36" y="226" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="36" y="246" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Three machined metric plates -->
    <g>
      <rect x="36" y="274" width="144" height="68" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
      <text x="50" y="296" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">REPOSITORIES</text>
      <text x="50" y="324" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

      <rect x="194" y="274" width="144" height="68" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
      <text x="208" y="296" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">STARS EARNED</text>
      <text x="208" y="324" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.accent}">${config.totalStars.toLocaleString()}</text>

      <rect x="352" y="274" width="144" height="68" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
      <text x="366" y="296" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">ANNUAL BEATS</text>
      <text x="366" y="324" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.secondary}">${config.totalContributions.toLocaleString()}</text>
    </g>

    <!-- Machined Swiss Watch Dial -->
    <g>
      <!-- Crown & pushers -->
      <rect x="${dx + 124}" y="${dy - 14}" width="12" height="28" rx="3" fill="${p.bezel}" stroke="${p.border}" stroke-width="1" />
      <rect x="${dx + 104}" y="${dy - 78}" width="12" height="18" rx="3" transform="rotate(32 ${dx + 110} ${dy - 69})" fill="${p.bezel}" stroke="${p.border}" stroke-width="1" />
      <rect x="${dx + 104}" y="${dy + 60}" width="12" height="18" rx="3" transform="rotate(-32 ${dx + 110} ${dy + 69})" fill="${p.bezel}" stroke="${p.border}" stroke-width="1" />

      <!-- Outer bezel & dial -->
      <circle cx="${dx}" cy="${dy}" r="128" fill="${p.surface}" stroke="${p.bezel}" stroke-width="5" />
      <circle cx="${dx}" cy="${dy}" r="120" fill="${p.dialFace}" stroke="${p.accent}" stroke-width="1" opacity="0.9" />
      ${dialTicks.join('')}

      <!-- Dial brand signature -->
      <text x="${dx}" y="${dy - 54}" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="11" font-weight="700" letter-spacing="2.2" fill="${p.ink}">GENÈVE</text>
      <text x="${dx}" y="${dy - 41}" text-anchor="middle" font-family="${MONO_STACK}" font-size="7.5" letter-spacing="1.4" fill="${p.inkSubtle}">AUTOMATIC · 28,800 VPH</text>

      <!-- 3 Sub-dials -->
      <circle cx="${dx - 46}" cy="${dy + 8}" r="24" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <text x="${dx - 46}" y="${dy + 6}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.ink}">${config.currentStreak}D</text>
      <text x="${dx - 46}" y="${dy + 19}" text-anchor="middle" font-family="${MONO_STACK}" font-size="6.5" letter-spacing="0.8" fill="${p.inkSubtle}">STREAK</text>

      <circle cx="${dx + 46}" cy="${dy + 8}" r="24" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <text x="${dx + 46}" y="${dy + 6}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.accent}">${config.followers}</text>
      <text x="${dx + 46}" y="${dy + 19}" text-anchor="middle" font-family="${MONO_STACK}" font-size="6.5" letter-spacing="0.8" fill="${p.inkSubtle}">CREW</text>

      <circle cx="${dx}" cy="${dy + 54}" r="24" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <text x="${dx}" y="${dy + 52}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.secondary}">${config.longestStreak}D</text>
      <text x="${dx}" y="${dy + 65}" text-anchor="middle" font-family="${MONO_STACK}" font-size="6.5" letter-spacing="0.8" fill="${p.inkSubtle}">PEAK</text>

      <!-- Hour & minute hands -->
      <line x1="${dx}" y1="${dy}" x2="${dx - 40}" y2="${dy - 36}" stroke="${p.ink}" stroke-width="3.6" stroke-linecap="round" />
      <line x1="${dx}" y1="${dy}" x2="${dx + 64}" y2="${dy - 46}" stroke="${p.ink}" stroke-width="2.4" stroke-linecap="round" />
      <!-- Animated sweeping second hand -->
      <g class="chrono-sec">
        <line x1="${dx}" y1="${dy + 22}" x2="${dx}" y2="${dy - 98}" stroke="${p.accent}" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="${dx}" cy="${dy - 72}" r="2.2" fill="${p.accent}" />
      </g>
      <circle cx="${dx}" cy="${dy}" r="5" fill="${p.accent}" stroke="${p.dialFace}" stroke-width="1.5" />
    </g>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateChronoCaliberSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 204;
  const displayName = config.displayName.trim() || config.username.trim() || 'Horologist';
  const bio = truncate(
    config.bio.trim() || 'Building calibrated software systems with mechanical reliability.',
    88
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'REPOSITORIES', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.accent },
    { label: 'BEATS / YR', value: config.totalContributions.toLocaleString(), color: p.secondary },
    { label: 'FOLLOWERS', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 166 + i * 169;
      return `<g>
        <rect x="${sx}" y="128" width="157" height="54" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="148" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="170" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Caliber Specification">
  <defs>
    <clipPath id="ch-cal-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="ch-cal-av"><circle cx="88" cy="122" r="52" /></clipPath>
  </defs>
  <g clip-path="url(#ch-cal-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">CALIBER SPECIFICATION</text>
    <text x="834" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">@${escapeXml(config.username || 'watchmaker')} · ${escapeXml(config.location || 'Geneva')}</text>

    <g clip-path="url(#ch-cal-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="36" y="70" width="104" height="104" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="36" y="70" width="104" height="104" fill="${p.surfaceAlt}" />
             <text x="88" y="132" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="30" font-weight="700" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="88" cy="122" r="52" fill="none" stroke="${p.accent}" stroke-width="1.5" />

    <text x="166" y="86" font-family="${DISPLAY_STACK}" font-size="26" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="834" y="82" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.secondary}">${escapeXml((config.role || 'Watchmaker').toUpperCase())}</text>
    <text x="166" y="110" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateChronoComplicationsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 344;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 62 + row * 136;
      const cw = 394;
      const ch = 122;
      const desc = wrapLines(track.description || 'Calibrated mechanical engineering module.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        ${renderHorologyEmblem(i, cx + 14, cy + 12, p)}
        <text x="${cx + 48}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.accent}">CAL-0${i + 1} · COMPLICATION</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.accent}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${DISPLAY_STACK}" font-size="18" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.secondary}">${escapeXml(truncate(track.language || 'CALIBER', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${p.inkSubtle}">CERTIFIED</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Swiss Chronograph Complications">
  <defs><clipPath id="ch-comp-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-comp-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">COMPLICATIONS · FEATURED WORKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">4 CALIBERS</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateChronoGearsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 68 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 58 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const fill = i === 0 ? p.accent : i === 1 ? p.secondary : g.color || p.accent;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="44" y="${ry + 21}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkSubtle}">0${i + 1}</text>
        <text x="74" y="${ry + 21.5}" font-family="${SANS_STACK}" font-size="13" font-weight="600" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 12}" width="510" height="10" rx="5" fill="${p.barTrack}" />
        <rect x="228" y="${ry + 12}" width="${barW}" height="10" rx="5" fill="${fill}" opacity="0.9" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gear Train Languages">
  <defs><clipPath id="ch-gears-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-gears-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">GEAR TRAIN · LANGUAGE TORQUE</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">SHARE ALLOCATION</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateChronoChronographSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 228;
  const weeks = config.weeklyBars.slice(-26);
  const maxVal = Math.max(1, ...weeks);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const val = weeks[col] ?? 0;
    const norm = val / maxVal;
    for (let row = 0; row < 7; row++) {
      const wave = ((col * 7 + row * 5) % 9) / 9;
      const intensity = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.5 + wave * 0.9)));
      const x = 32 + col * 20;
      const y = 72 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${p.heat[intensity]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chronograph 26-Week Cadence">
  <defs><clipPath id="ch-act-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-act-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">CHRONOGRAPH LOG · 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">ESCAPEMENT CADENCE</text>

    ${cells.join('')}

    <rect x="576" y="64" width="256" height="140" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">POWER RESERVE</text>
    <text x="812" y="90" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.accent}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">MAX CADENCE</text>
    <text x="812" y="132" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.secondary}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">BEATS / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllChronoSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'chrono-hero.svg': generateChronoHeroSvg(config),
    'chrono-caliber.svg': generateChronoCaliberSvg(config),
    'chrono-complications.svg': generateChronoComplicationsSvg(config),
    'chrono-gears.svg': generateChronoGearsSvg(config),
    'chrono-chronograph.svg': generateChronoChronographSvg(config),
  };
}
