import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const DISPLAY_STACK = "'DIN Alternate', 'Helvetica Neue', Arial, sans-serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface AviationPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  accent: string;
  secondary: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): AviationPalette {
  if (config.aviationStyleId === 'lounge-cream') {
    return {
      isLight: true,
      bg: '#f6f2e8',
      surface: '#fcf9f2',
      surfaceAlt: '#ebe5d7',
      border: '#d3cbb9',
      accent: '#1c314f',
      secondary: '#b84239',
      ink: '#17253a',
      inkMuted: '#4c5969',
      inkSubtle: '#7b8491',
      barTrack: '#e4ddd0',
      heat: ['#e7e1d3', '#c2cedf', '#89a3c4', '#446894', '#b84239'],
    };
  }
  return {
    isLight: false,
    bg: '#0f141c',
    surface: '#161e2a',
    surfaceAlt: '#1e2838',
    border: '#2c394d',
    accent: '#e2a848',
    secondary: '#4faea8',
    ink: '#f0f3f7',
    inkMuted: '#9aa7b8',
    inkSubtle: '#687689',
    barTrack: '#1f2938',
    heat: ['#1a2330', '#234549', '#347475', '#4faea8', '#e2a848'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'AV').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'AV').slice(0, 2).toUpperCase();
}

function wrapLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) current = candidate;
    else {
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

function renderBarcode(x: number, y: number, w: number, h: number, color: string): string {
  const bars: string[] = [];
  let cursor = x;
  let i = 0;
  while (cursor < x + w - 3) {
    const bw = i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1;
    bars.push(`<rect x="${cursor}" y="${y}" width="${bw}" height="${h}" fill="${color}" />`);
    cursor += bw + (i % 4 === 0 ? 3 : 2);
    i++;
  }
  return `<g opacity="0.72">${bars.join('')}</g>`;
}

export function generateAviationHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'CAPTAIN').toUpperCase();
  const username = (config.username.trim() || 'pilot').toUpperCase();
  const role = (config.role.trim() || 'CAPTAIN · ENGINEER').toUpperCase();
  const originCode = (config.location.trim().replace(/[^A-Za-z]/g, '').slice(0, 3) || 'DEV').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Shipping production flights on schedule across distributed cloud hubs.',
    44,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes flightCruise {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(18px); }
    }
    .av-plane { animation: flightCruise 4.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Aviation Boarding Pass">
  <defs>
    <clipPath id="av-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="av-hero-av"><rect x="34" y="90" width="76" height="76" rx="8" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#av-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <!-- Top Boarding Header Strip -->
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.accent}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.accent}">BOARDING PASS // FIRST CLASS</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.secondary}">GATE A1 · BOARDING NOW</text>

    <!-- Perforated Vertical Tear Line between Main Pass & Stub -->
    <line x1="596" y1="44" x2="596" y2="${H}" stroke="${p.border}" stroke-width="1.3" stroke-dasharray="5 5" />
    <circle cx="596" cy="44" r="9" fill="${p.bg}" stroke="${p.border}" stroke-width="1.1" />
    <circle cx="596" cy="${H}" r="9" fill="${p.bg}" stroke="${p.border}" stroke-width="1.1" />

    <!-- Left Main Pass Section -->
    <g clip-path="url(#av-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="34" y="90" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="34" y="90" width="76" height="76" fill="${p.surfaceAlt}" />
             <text x="72" y="138" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="26" font-weight="900" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="34" y="90" width="76" height="76" rx="8" fill="none" stroke="${p.accent}" stroke-width="1.4" />

    <text x="128" y="106" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.secondary}">PASSENGER · ${escapeXml(truncate(role, 30))}</text>
    <text x="128" y="140" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 15 ? 28 : 34}" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 21))}</text>
    <text x="128" y="160" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <text x="34" y="200" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="34" y="219" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Route Banner (ORIGIN -> PROD) -->
    <rect x="34" y="246" width="532" height="98" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="58" y="270" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">ORIGIN</text>
    <text x="58" y="308" font-family="${DISPLAY_STACK}" font-size="34" font-weight="900" letter-spacing="2" fill="${p.ink}">${escapeXml(originCode)}</text>
    <text x="58" y="328" font-family="${MONO_STACK}" font-size="9" fill="${p.inkMuted}">${escapeXml(truncate(config.location || 'HOME BASE', 18))}</text>

    <!-- Flight Arc & Animated Plane -->
    <path d="M 164,296 Q 298,256 424,296" fill="none" stroke="${p.accent}" stroke-width="1.4" stroke-dasharray="4 4" />
    <g class="av-plane">
      <polygon points="282,274 302,279 282,284 287,279" fill="${p.secondary}" />
    </g>
    <text x="296" y="316" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.accent}">FLIGHT GH-${Math.max(101, 100 + config.repoCount)}</text>

    <text x="542" y="270" text-anchor="end" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">DESTINATION</text>
    <text x="542" y="308" text-anchor="end" font-family="${DISPLAY_STACK}" font-size="34" font-weight="900" letter-spacing="2" fill="${p.accent}">SHIP</text>
    <text x="542" y="328" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${p.inkMuted}">PRODUCTION</text>

    <!-- Right Tear-Off Stub -->
    <text x="622" y="84" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">FLIGHTS / REPOS</text>
    <text x="622" y="110" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <text x="742" y="84" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">STARS ★</text>
    <text x="742" y="110" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accent}">${config.totalStars.toLocaleString()}</text>

    <line x1="622" y1="130" x2="832" y2="130" stroke="${p.border}" stroke-width="0.9" />

    <text x="622" y="156" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">ANNUAL MILES</text>
    <text x="622" y="182" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.secondary}">${config.totalContributions.toLocaleString()}</text>

    <line x1="622" y1="202" x2="832" y2="202" stroke="${p.border}" stroke-width="0.9" />

    <text x="622" y="226" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">SEAT</text>
    <text x="622" y="246" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.ink}">01A</text>

    <text x="702" y="226" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">ZONE</text>
    <text x="702" y="246" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.accent}">PRIO</text>

    <text x="774" y="226" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">STREAK</text>
    <text x="774" y="246" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${p.secondary}">${config.currentStreak}D</text>

    <!-- Barcode Strip -->
    <rect x="622" y="272" width="210" height="72" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    ${renderBarcode(636, 286, 182, 34, p.ink)}
    <text x="727" y="335" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" letter-spacing="2.2" fill="${p.inkSubtle}">${escapeXml(originCode)}-SHIP-${config.yearsActive}026</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAviationManifestSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 200;
  const displayName = (config.displayName.trim() || config.username.trim() || 'CAPTAIN').toUpperCase();
  const bio = truncate(
    config.bio.trim() || 'Cleared for takeoff across production engineering routes.',
    86
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'FLIGHTS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.accent },
    { label: 'MILES / YR', value: config.totalContributions.toLocaleString(), color: p.secondary },
    { label: 'CREW', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 166 + i * 169;
      return `<g>
        <rect x="${sx}" y="124" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="144" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="166" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Crew Manifest">
  <defs>
    <clipPath id="av-mf-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="av-mf-av"><rect x="30" y="60" width="114" height="114" rx="8" /></clipPath>
  </defs>
  <g clip-path="url(#av-mf-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="38" fill="${p.accent}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="26" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${p.accent}">CREW MANIFEST</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.secondary}">@${escapeXml((config.username || 'pilot').toUpperCase())} · ${escapeXml((config.location || 'HUB').toUpperCase())}</text>

    <g clip-path="url(#av-mf-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="30" y="60" width="114" height="114" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="30" y="60" width="114" height="114" fill="${p.surfaceAlt}" />
             <text x="87" y="128" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="32" font-weight="900" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="30" y="60" width="114" height="114" rx="8" fill="none" stroke="${p.accent}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${DISPLAY_STACK}" font-size="26" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.secondary}">${escapeXml((config.role || 'CAPTAIN').toUpperCase())}</text>
    <text x="166" y="106" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAviationPassesSvg(config: MixtapeConfig): string {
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
      const stubX = cx + cw - 86;
      const desc = wrapLines(track.description || 'Scheduled repository flight payload.', 35, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="9" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        <rect x="${cx}" y="${cy}" width="5" height="${ch}" rx="2" fill="${i % 2 === 0 ? p.accent : p.secondary}" />
        <!-- Perforated tear divider -->
        <line x1="${stubX}" y1="${cy + 10}" x2="${stubX}" y2="${cy + ch - 10}" stroke="${p.border}" stroke-width="1" stroke-dasharray="3 3" />
        <circle cx="${stubX}" cy="${cy}" r="5.5" fill="${p.bg}" stroke="${p.border}" stroke-width="1" />
        <circle cx="${stubX}" cy="${cy + ch}" r="5.5" fill="${p.bg}" stroke="${p.border}" stroke-width="1" />

        <text x="${cx + 18}" y="${cy + 24}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.accent}">FLT 0${i + 1} · BOARDING</text>
        <text x="${cx + 18}" y="${cy + 52}" font-family="${DISPLAY_STACK}" font-size="18" font-weight="800" letter-spacing="0.6" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 22))}</text>
        <text x="${cx + 18}" y="${cy + 72}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 18}" y="${cy + 88}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}
        <text x="${cx + 18}" y="${cy + 110}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.secondary}">${escapeXml(truncate(track.language || 'ROUTE', 16).toUpperCase())}</text>

        <!-- Stub details -->
        <text x="${stubX + 43}" y="${cy + 28}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="${p.inkSubtle}">GATE</text>
        <text x="${stubX + 43}" y="${cy + 48}" text-anchor="middle" font-family="${MONO_STACK}" font-size="15" font-weight="800" fill="${p.ink}">A${i + 1}</text>
        <text x="${stubX + 43}" y="${cy + 74}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="${p.inkSubtle}">STARS</text>
        <text x="${stubX + 43}" y="${cy + 94}" text-anchor="middle" font-family="${MONO_STACK}" font-size="13" font-weight="800" fill="${p.accent}">★ ${track.stars}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Boarding Pass Stubs">
  <defs><clipPath id="av-ps-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-ps-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${p.accent}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${p.accent}">BOARDING STUBS // FLT 01 — 04</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.secondary}">DEPARTURES</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAviationRoutesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 68 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 58 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const color = i === 0 ? p.accent : i === 1 ? p.secondary : g.color || p.accent;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="44" y="${ry + 21}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkSubtle}">RW${i + 1}</text>
        <text x="84" y="${ry + 21.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 12}" width="510" height="10" rx="5" fill="${p.barTrack}" />
        <rect x="228" y="${ry + 12}" width="${barW}" height="10" rx="5" fill="${color}" opacity="0.9" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Route Allocation Languages">
  <defs><clipPath id="av-rt-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-rt-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${p.accent}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${p.accent}">ROUTE ALLOCATION // LANGUAGES</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">AIRFRAME MIX</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAviationLogbookSvg(config: MixtapeConfig): string {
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
      const wave = ((col * 3 + row * 5) % 9) / 9;
      const level = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.5 + wave * 0.85)));
      const x = 32 + col * 20;
      const y = 72 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${p.heat[level]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pilot Logbook 26 Weeks">
  <defs><clipPath id="av-lg-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-lg-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${p.accent}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${p.accent}">PILOT LOGBOOK // 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.secondary}">FLIGHT HOURS</text>

    ${cells.join('')}

    <rect x="576" y="64" width="256" height="140" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">FLIGHT STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.accent}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST HAUL</text>
    <text x="812" y="132" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.secondary}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">MILES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllAviationSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'aviation-hero.svg': generateAviationHeroSvg(config),
    'aviation-manifest.svg': generateAviationManifestSvg(config),
    'aviation-passes.svg': generateAviationPassesSvg(config),
    'aviation-routes.svg': generateAviationRoutesSvg(config),
    'aviation-logbook.svg': generateAviationLogbookSvg(config),
  };
}
