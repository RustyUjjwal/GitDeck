import { MixtapeConfig, TrackItem } from '../../types/studio';

const DISPLAY_STACK =
  "'Barlow Condensed', 'Arial Narrow', 'Impact', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedF1Bundle {
  'f1-hero.svg': string;
  'f1-driver.svg': string;
  'f1-circuits.svg': string;
  'f1-compounds.svg': string;
  'f1-season.svg': string;
}

interface F1Palette {
  isHeritage: boolean;
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  red: string;
  purple: string;
  green: string;
  amber: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  trackBase: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): F1Palette {
  if (config.f1StyleId === 'paddock-white') {
    return {
      isHeritage: false,
      isLight: true,
      bg: '#f4f6f8',
      surface: '#ffffff',
      surfaceAlt: '#e9edf2',
      border: '#cfd6df',
      red: '#d62828',
      purple: '#7c3aed',
      green: '#15803d',
      amber: '#b45309',
      ink: '#111827',
      inkMuted: '#4b5563',
      inkSubtle: '#6b7280',
      trackBase: '#d1d8e0',
      barTrack: '#e2e8f0',
      heat: ['#e5e9ef', '#a7d7bc', '#3a9b68', '#d62828', '#7c3aed'],
    };
  }
  const isHeritage = config.f1StyleId === 'heritage-racing';
  if (isHeritage) {
    return {
      isHeritage: true,
      isLight: false,
      bg: '#0d1d17',
      surface: '#132820',
      surfaceAlt: '#1a352b',
      border: '#294c3f',
      red: '#c94a3c',
      purple: '#d4a853',
      green: '#4cb882',
      amber: '#e0b765',
      ink: '#ede6d6',
      inkMuted: '#aebdb4',
      inkSubtle: '#738c80',
      trackBase: '#27463a',
      barTrack: '#1c372d',
      heat: ['#162c24', '#265242', '#3a7d60', '#c49844', '#e0b765'],
    };
  }
  return {
    isHeritage: false,
    isLight: false,
    bg: '#0d1015',
    surface: '#141921',
    surfaceAlt: '#1c222d',
    border: '#27303f',
    red: '#d93838',
    purple: '#9d6de8',
    green: '#3db87a',
    amber: '#dca344',
    ink: '#f0f3f7',
    inkMuted: '#9aa5b4',
    inkSubtle: '#657082',
    trackBase: '#283140',
    barTrack: '#1d2430',
    heat: ['#161c26', '#28453a', '#357d59', '#d93838', '#9d6de8'],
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
  const parts = (name || username || 'F1').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'F1').slice(0, 2).toUpperCase();
}

function renderCheckeredStrip(x: number, y: number, cols: number, size: number, c1: string, c2: string): string {
  const rects: string[] = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < cols; c++) {
      rects.push(
        `<rect x="${x + c * size}" y="${y + r * size}" width="${size}" height="${size}" fill="${(r + c) % 2 === 0 ? c1 : c2}" />`
      );
    }
  }
  return `<g opacity="0.85">${rects.join('')}</g>`;
}

function renderPortraitFallback(
  x: number,
  y: number,
  w: number,
  h: number,
  initials: string,
  driverNum: string,
  p: F1Palette
): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.surfaceAlt}" />
    <line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y}" stroke="${p.red}" stroke-width="1.4" opacity="0.35" />
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="30" font-weight="900" letter-spacing="2" fill="${p.ink}">${escapeXml(initials)}</text>
    <text x="${cx}" y="${cy + 26}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.red}">#${driverNum}</text>
  </g>`;
}

export function generateF1HeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'DRIVER').toUpperCase();
  const username = (config.username.trim() || 'driver').toUpperCase();
  const role = (config.role.trim() || 'RACE ENGINEER').toUpperCase();
  const location = (config.location.trim() || 'SILVERSTONE').toUpperCase();
  const driverNum = String(Math.max(1, Math.min(99, config.yearsActive || 1))).padStart(2, '0');
  const bioLines = wrapLines(
    config.bio.trim() || 'Pushing clean commits on every stint from qualifying to checkered flag.',
    50,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  // Clean closed Grand Prix circuit path inside right box (544..832, 98..232) — clear of header & footer
  const circuitPath =
    'M 596,222 L 748,222 C 786,222 798,198 778,180 L 736,154 C 724,146 730,132 748,128 L 774,122 C 796,116 796,102 770,102 L 638,102 C 612,102 604,118 622,132 L 656,154 C 668,162 658,178 636,178 L 598,178 C 574,178 574,222 596,222 Z';

  // Rev bar LEDs at bottom (starts well clear of RPM label, ends well clear of GEAR 8)
  const revLeds = Array.from({ length: 15 }, (_, i) => {
    const lx = 312 + i * 27;
    const color = i < 5 ? p.green : i < 10 ? p.red : p.purple;
    const lit = i < 12;
    return `<rect x="${lx}" y="328" width="20" height="12" rx="2" fill="${lit ? color : p.barTrack}" opacity="${lit ? '0.9' : '0.55'}" />`;
  }).join('');

  const nameFontSize = displayName.length > 15 ? 31 : 37;

  const animCss = config.animateReels
    ? `<style>
    @keyframes f1Blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .f1-live { animation: f1Blink 1.8s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} F1 Pit Wall Hero">
  <defs>
    <clipPath id="f1-hero-outer">
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" />
    </clipPath>
    <clipPath id="f1-hero-avatar">
      <rect x="28" y="68" width="84" height="84" rx="6" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#f1-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />

    <!-- Subtle carbon/pit diagonal texture lines -->
    <g stroke="${p.border}" stroke-width="0.6" opacity="0.3">
      <line x1="0" y1="90" x2="${W}" y2="90" />
      <line x1="0" y1="180" x2="${W}" y2="180" />
      <line x1="0" y1="270" x2="${W}" y2="270" />
    </g>

    <!-- Top Timing Tower Header -->
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.red}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${DISPLAY_STACK}" font-size="18" font-weight="900" letter-spacing="2" fill="${p.red}">F1</text>
    <text x="50" y="26.5" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${p.ink}">PIT WALL TELEMETRY</text>
    <text x="218" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="600" letter-spacing="1" fill="${p.inkSubtle}">// QUALIFYING · LAP ${Math.min(78, Math.max(1, config.repoCount))}/78</text>

    <circle class="f1-live" cx="680" cy="22" r="3.5" fill="${p.green}" />
    <text x="690" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.2" fill="${p.green}">TRACK CLEAR</text>
    ${renderCheckeredStrip(802, 14, 6, 5, p.ink, p.surfaceAlt)}

    <!-- Left Driver Identity Block -->
    <g clip-path="url(#f1-hero-avatar)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="68" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`
          : renderPortraitFallback(28, 68, 84, 84, initials, driverNum, p)
      }
    </g>
    <rect x="28" y="68" width="84" height="84" rx="6" fill="none" stroke="${p.red}" stroke-width="1.5" />

    <!-- Driver Number & Name -->
    <text x="128" y="88" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${p.red}">DRIVER #${driverNum} · ${escapeXml(truncate(role, 15))} · ${escapeXml(truncate(location, 12))}</text>
    <text x="128" y="128" font-family="${DISPLAY_STACK}" font-size="${nameFontSize}" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 19))}</text>
    <text x="128" y="148" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.inkMuted}">@${escapeXml(truncate(username, 20))}</text>

    <!-- Team Radio Bio Box -->
    <rect x="28" y="168" width="490" height="58" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="28" y="168" width="4" height="58" rx="1" fill="${p.red}" />
    <text x="44" y="184" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" letter-spacing="1.4" fill="${p.amber}">TEAM RADIO //</text>
    <text x="44" y="201" font-family="${SANS_STACK}" font-size="12" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="44" y="217" font-family="${SANS_STACK}" font-size="12" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Sector Timing Splits Row -->
    <rect x="28" y="240" width="156" height="58" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="28" y="240" width="156" height="3" rx="1" fill="${p.green}" />
    <text x="42" y="260" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">SECTOR 1 · STARTS</text>
    <text x="42" y="285" font-family="${MONO_STACK}" font-size="18" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>
    <text x="170" y="284" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${p.green}">PB</text>

    <rect x="195" y="240" width="156" height="58" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="195" y="240" width="156" height="3" rx="1" fill="${p.purple}" />
    <text x="209" y="260" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">SECTOR 2 · LAPS</text>
    <text x="209" y="285" font-family="${MONO_STACK}" font-size="18" font-weight="800" fill="${p.purple}">${config.totalContributions.toLocaleString()}</text>
    <text x="337" y="284" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${p.purple}">FL</text>

    <rect x="362" y="240" width="156" height="58" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="362" y="240" width="156" height="3" rx="1" fill="${p.amber}" />
    <text x="376" y="260" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${p.inkSubtle}">SECTOR 3 · PODIUMS</text>
    <text x="376" y="285" font-family="${MONO_STACK}" font-size="18" font-weight="800" fill="${p.amber}">★ ${config.totalStars.toLocaleString()}</text>

    <!-- Right Circuit Track Map Viewport -->
    <rect x="542" y="64" width="290" height="234" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
    <text x="558" y="83" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${p.inkSubtle}">CIRCUIT MAP</text>
    <text x="816" y="83" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${p.purple}">FASTEST LAP</text>
    <line x1="558" y1="91" x2="816" y2="91" stroke="${p.border}" stroke-width="0.9" />

    <!-- Track Outline & Sector Highlight -->
    <path d="${circuitPath}" fill="none" stroke="${p.trackBase}" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round" />
    <path d="${circuitPath}" fill="none" stroke="${p.inkMuted}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.65" />
    <!-- Start/Finish line tick -->
    <line x1="654" y1="214" x2="654" y2="230" stroke="${p.red}" stroke-width="2.5" />
    <text x="654" y="245" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="${p.inkSubtle}">START / FINISH</text>

    <!-- Animated Race Car Telemetry Dot -->
    <circle r="5" fill="${p.red}" stroke="${p.isLight ? '#111827' : '#ffffff'}" stroke-width="1.5">
      ${
        config.animateReels
          ? `<animateMotion dur="7.5s" repeatCount="indefinite" path="${circuitPath}" />`
          : `<animateMotion dur="0.01s" fill="freeze" path="${circuitPath}" />`
      }
    </circle>

    <!-- Track Legend Footer inside Viewport -->
    <line x1="558" y1="258" x2="816" y2="258" stroke="${p.border}" stroke-width="1" />
    <text x="558" y="279" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">STREAK: <tspan fill="${p.green}">${config.currentStreak}D</tspan></text>
    <text x="816" y="279" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">FANS: <tspan fill="${p.ink}">${config.followers.toLocaleString()}</tspan></text>

    <!-- Bottom RPM Telemetry Bar -->
    <rect x="28" y="314" width="804" height="40" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="40" y="324" width="44" height="20" rx="3" fill="${p.green}" />
    <text x="62" y="338" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${p.isLight ? '#ffffff' : '#0b120e'}">DRS</text>
    <text x="98" y="338" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.2" fill="${p.ink}">REV // 12,400 RPM</text>
    ${revLeds}
    <text x="818" y="338" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.amber}">GEAR 8</text>
  </g>

  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateF1DriverSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = (config.displayName.trim() || config.username.trim() || 'DRIVER').toUpperCase();
  const username = (config.username.trim() || 'driver').toUpperCase();
  const role = (config.role.trim() || 'DRIVER').toUpperCase();
  const location = (config.location.trim() || 'PADDOCK').toUpperCase();
  const driverNum = String(Math.max(1, Math.min(99, config.yearsActive || 1))).padStart(2, '0');
  const bio = truncate(config.bio.trim() || 'Building high-velocity software systems.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'STARTS', value: config.repoCount.toLocaleString(), color: p.ink, accent: p.red },
    { label: 'PODIUMS ★', value: config.totalStars.toLocaleString(), color: p.amber, accent: p.amber },
    { label: 'SEASON LAPS', value: config.totalContributions.toLocaleString(), color: p.purple, accent: p.purple },
    { label: 'FANS', value: config.followers.toLocaleString(), color: p.green, accent: p.green },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      const sy = 130;
      return `<g>
        <rect x="${sx}" y="${sy}" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="${sx}" y="${sy + 8}" width="3.5" height="36" rx="1" fill="${s.accent}" />
        <text x="${sx + 14}" y="${sy + 21}" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="${sy + 42}" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} F1 Superlicense">
  <defs>
    <clipPath id="f1-driver-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="f1-driver-avatar"><rect x="28" y="64" width="118" height="118" rx="7" /></clipPath>
  </defs>

  <g clip-path="url(#f1-driver-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.red}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">DRIVER SUPERLICENSE</text>
    <text x="206" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.red}">// CAR #${driverNum}</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">@${escapeXml(username)} · ${escapeXml(truncate(location, 14))}</text>

    <g clip-path="url(#f1-driver-avatar)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : renderPortraitFallback(28, 64, 118, 118, initials, driverNum, p)
      }
    </g>
    <rect x="28" y="64" width="118" height="118" rx="7" fill="none" stroke="${p.border}" stroke-width="1.5" />
    <rect x="28" y="164" width="54" height="18" rx="2" fill="${p.red}" />
    <text x="55" y="176.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="#ffffff">NO.${driverNum}</text>

    <text x="168" y="88" font-family="${DISPLAY_STACK}" font-size="28" font-weight="900" letter-spacing="1.6" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="85" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.3" fill="${p.green}">${escapeXml(truncate(role, 20))}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateF1CircuitsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);
  const venues = ['MONZA GP', 'SUZUKA GP', 'SPA GP', 'MONACO GP'];
  const badges = [p.purple, p.red, p.green, p.amber];

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 66 + row * 136;
      const cw = 394;
      const ch = 122;
      const accent = badges[i % 4];
      const desc = wrapLines(track.description || 'Grand Prix repository engineering build.', 48, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1.1" />
        <rect x="${cx}" y="${cy}" width="4" height="${ch}" rx="2" fill="${accent}" />
        <rect x="${cx + 16}" y="${cy + 12}" width="28" height="18" rx="3" fill="${accent}" />
        <text x="${cx + 30}" y="${cy + 24.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="#ffffff">P${i + 1}</text>
        <text x="${cx + 52}" y="${cy + 24.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">${venues[i % 4]}</text>
        <text x="${cx + cw - 16}" y="${cy + 24.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.amber}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 16}" y1="${cy + 36}" x2="${cx + cw - 16}" y2="${cy + 36}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 16}" y="${cy + 58}" font-family="${DISPLAY_STACK}" font-size="20" font-weight="800" letter-spacing="1" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 16}" y="${cy + 77}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 16}" y="${cy + 93}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <circle cx="${cx + 21}" cy="${cy + 109}" r="3.5" fill="${track.languageColor || accent}" />
        <text x="${cx + 31}" y="${cy + 112.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.language || 'CODE', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 112.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${p.green}">IN POINTS</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="F1 Featured Builds">
  <defs><clipPath id="f1-circuits-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-circuits-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.red}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">FEATURED BUILDS</text>
    <text x="178" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.red}">// GRID P1 — P4</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">CONSTRUCTOR GARAGE</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateF1CompoundsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 74 + genres.length * rowH + 18);
  const compounds = [
    { code: 'S', label: 'SOFT', color: p.red },
    { code: 'M', label: 'MEDIUM', color: p.amber },
    { code: 'H', label: 'HARD', color: p.isLight ? '#475569' : '#cbd5e1' },
    { code: 'I', label: 'INTER', color: p.green },
    { code: 'W', label: 'WET', color: p.isLight ? '#2563eb' : '#4d9de0' },
    { code: 'C', label: 'TEST', color: p.purple },
  ];

  const rows = genres
    .map((g, i) => {
      const ry = 64 + i * rowH;
      const comp = compounds[i % compounds.length];
      const barW = Math.max(14, Math.round((g.percent / 100) * 450));
      return `<g>
        <rect x="28" y="${ry}" width="804" height="36" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <!-- Pirelli-style Tire Compound Ring -->
        <circle cx="52" cy="${ry + 18}" r="11" fill="${p.bg}" stroke="${comp.color}" stroke-width="2.5" />
        <text x="52" y="${ry + 21.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="900" fill="${comp.color}">${comp.code}</text>

        <text x="74" y="${ry + 22.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 14))}</text>
        <text x="206" y="${ry + 22}" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">${comp.label}</text>

        <rect x="268" y="${ry + 12}" width="450" height="12" rx="3" fill="${p.barTrack}" />
        <rect x="268" y="${ry + 12}" width="${barW}" height="12" rx="3" fill="${comp.color}" opacity="0.9" />

        <text x="816" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="F1 Tire Compounds Language Mix">
  <defs><clipPath id="f1-comp-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-comp-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.red}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">TIRE COMPOUNDS</text>
    <text x="172" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.amber}">// LANGUAGE ALLOCATION</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">STINT TELEMETRY</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateF1SeasonSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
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
      const hash = ((col * 17 + row * 23 + weekVal * 11) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      cells.push(
        `<rect x="${28 + col * 20}" y="${68 + row * 20}" width="15.5" height="15.5" rx="2.5" fill="${p.heat[level]}" />`
      );
    }
  }

  const legend = p.heat
    .map((c, i) => `<rect x="${404 + i * 17}" y="217" width="12" height="12" rx="2" fill="${c}" />`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="F1 Season Pace">
  <defs><clipPath id="f1-season-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-season-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${p.red}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">SEASON PACE</text>
    <text x="148" y="27" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${p.purple}">// 26-WEEK LAP MATRIX</text>
    <text x="832" y="27" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.green}">RACE CONSISTENCY</text>

    ${cells.join('\n')}
    <text x="28" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">26 WEEKS AGO</text>
    <text x="394" y="227" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">PIT</text>
    ${legend}
    <text x="494" y="227" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.purple}">FAST</text>

    <!-- Right Timing Readout Stack -->
    <rect x="566" y="66" width="266" height="50" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="566" y="66" width="4" height="50" rx="1" fill="${p.green}" />
    <text x="582" y="86" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LAP STREAK</text>
    <text x="816" y="99" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.green}">${config.currentStreak}d</text>

    <rect x="566" y="122" width="266" height="50" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="566" y="122" width="4" height="50" rx="1" fill="${p.amber}" />
    <text x="582" y="142" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">BEST STINT</text>
    <text x="816" y="155" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.amber}">${config.longestStreak}d</text>

    <rect x="566" y="178" width="266" height="50" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="566" y="178" width="4" height="50" rx="1" fill="${p.purple}" />
    <text x="582" y="198" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">SEASON LAPS</text>
    <text x="816" y="211" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.purple}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllF1Svgs(config: MixtapeConfig): GeneratedF1Bundle {
  return {
    'f1-hero.svg': generateF1HeroSvg(config),
    'f1-driver.svg': generateF1DriverSvg(config),
    'f1-circuits.svg': generateF1CircuitsSvg(config),
    'f1-compounds.svg': generateF1CompoundsSvg(config),
    'f1-season.svg': generateF1SeasonSvg(config),
  };
}
