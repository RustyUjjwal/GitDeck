import { MixtapeConfig, TrackItem } from '../../types/studio';

const DISPLAY_STACK =
  "'Barlow Condensed', 'DIN Alternate', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedApolloBundle {
  'apollo-hero.svg': string;
  'apollo-crew.svg': string;
  'apollo-missions.svg': string;
  'apollo-subsystems.svg': string;
  'apollo-telemetry.svg': string;
}

interface ApolloPalette {
  isBlueprint: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  grid: string;
  amber: string;
  teal: string;
  go: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): ApolloPalette {
  if (config.apolloStyleId === 'mission-manual') {
    return {
      isBlueprint: false,
      bg: '#f4f1e8',
      surface: '#faf8f2',
      surfaceAlt: '#ebe6d9',
      border: '#c7bfae',
      grid: '#e2dccd',
      amber: '#c2591e',
      teal: '#1d5b7a',
      go: '#1f7a4c',
      ink: '#182230',
      inkMuted: '#4b5868',
      inkSubtle: '#6e7b8a',
      barTrack: '#e2dcd0',
      heat: ['#e6e0d2', '#a8cad9', '#4b8eab', '#1d5b7a', '#c2591e'],
    };
  }
  const isBlueprint = config.apolloStyleId === 'blueprint';
  if (isBlueprint) {
    return {
      isBlueprint: true,
      bg: '#10223b',
      surface: '#152c4d',
      surfaceAlt: '#1b365e',
      border: '#35598a',
      grid: '#1d3961',
      amber: '#e07a47',
      teal: '#7ec4e8',
      go: '#66c992',
      ink: '#ebf2fa',
      inkMuted: '#a9c2de',
      inkSubtle: '#7393b8',
      barTrack: '#1c375e',
      heat: ['#162f52', '#264d7d', '#3e74ad', '#74aed9', '#e07a47'],
    };
  }
  return {
    isBlueprint: false,
    bg: '#0f141a',
    surface: '#151c24',
    surfaceAlt: '#1c2530',
    border: '#2b3847',
    grid: '#18212b',
    amber: '#e09f45',
    teal: '#52b2bf',
    go: '#52b87a',
    ink: '#edf1f5',
    inkMuted: '#9aa8b8',
    inkSubtle: '#647385',
    barTrack: '#1e2833',
    heat: ['#161e27', '#243c47', '#356673', '#52b2bf', '#e09f45'],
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
  const parts = (name || username || 'AP').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'AP').slice(0, 2).toUpperCase();
}

function renderGrid(w: number, h: number, color: string): string {
  const lines: string[] = [];
  for (let x = 40; x < w; x += 40) lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="0.7" />`);
  for (let y = 40; y < h; y += 40) lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-width="0.7" />`);
  return `<g opacity="0.65">${lines.join('')}</g>`;
}

function renderMissionPatch(index: number, x: number, y: number, p: ApolloPalette): string {
  const k = index % 4;
  const cx = x + 14;
  const cy = y + 14;
  if (k === 0) {
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="12" fill="${p.surfaceAlt}" stroke="${p.amber}" stroke-width="1.3" />
      <ellipse cx="${cx}" cy="${cy}" rx="9" ry="4" transform="rotate(-25 ${cx} ${cy})" fill="none" stroke="${p.teal}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy}" r="3" fill="${p.amber}" />
    </g>`;
  }
  if (k === 1) {
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="12" fill="${p.surfaceAlt}" stroke="${p.teal}" stroke-width="1.3" />
      <polygon points="${cx},${cy - 7} ${cx + 5},${cy + 5} ${cx},${cy + 2} ${cx - 5},${cy + 5}" fill="${p.ink}" />
    </g>`;
  }
  if (k === 2) {
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="12" fill="${p.surfaceAlt}" stroke="${p.go}" stroke-width="1.3" />
      <path d="M ${cx + 2},${cy - 6.2} A 6.5,6.5 0 1 0 ${cx + 6.2},${cy + 2} A 5.4,5.4 0 0 1 ${cx + 2},${cy - 6.2} Z" fill="${p.amber}" />
      <circle cx="${cx + 3.8}" cy="${cy - 2.6}" r="1.3" fill="${p.teal}" />
    </g>`;
  }
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="12" fill="${p.surfaceAlt}" stroke="${p.inkMuted}" stroke-width="1.3" />
    <polygon points="${cx},${cy - 7} ${cx + 2},${cy - 2} ${cx + 7},${cy} ${cx + 2},${cy + 2} ${cx},${cy + 7} ${cx - 2},${cy + 2} ${cx - 7},${cy} ${cx - 2},${cy - 2}" fill="${p.teal}" />
  </g>`;
}

export function generateApolloHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'COMMANDER').toUpperCase();
  const username = (config.username.trim() || 'flight').toUpperCase();
  const role = (config.role.trim() || 'FLIGHT DIRECTOR').toUpperCase();
  const location = (config.location.trim() || 'HOUSTON').toUpperCase();
  const missionNum = String(Math.max(11, 10 + (config.yearsActive || 1)));
  const bioLines = wrapLines(
    config.bio.trim() || 'Executing nominal trajectories and mission-critical software builds.',
    48,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  // Clean free-return translunar orbit looping AROUND Earth (604,206) and Moon (764,152) — clear of all labels
  const trajectoryPath =
    'M 604,176 C 646,118 742,110 780,132 C 802,145 796,176 766,184 C 718,196 654,236 604,236 C 574,236 574,182 604,176 Z';

  const nameFontSize = displayName.length > 15 ? 30 : 36;

  const animCss = config.animateReels
    ? `<style>
    @keyframes goPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .go-led { animation: goPulse 2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Apollo Mission Control Hero">
  <defs>
    <clipPath id="ap-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="ap-hero-av"><rect x="28" y="66" width="84" height="84" rx="5" /></clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#ap-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderGrid(W, H, p.grid)}

    <!-- Top Flight Director Strip -->
    <rect x="0" y="0" width="${W}" height="44" fill="${p.surface}" />
    <line x1="0" y1="44" x2="${W}" y2="44" stroke="${p.border}" stroke-width="1.2" />
    <rect x="0" y="0" width="6" height="44" fill="${p.amber}" />
    <text x="22" y="26.5" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">APOLLO MISSION CONTROL</text>
    <text x="242" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.amber}">// APOLLO ${missionNum} · LOOP A</text>

    <circle class="go-led" cx="690" cy="22" r="4" fill="${p.go}" />
    <text x="702" y="26.5" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.3" fill="${p.go}">ALL STATIONS GO</text>

    <!-- Left Commander Manifest -->
    <g clip-path="url(#ap-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="66" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="28" y="66" width="84" height="84" fill="${p.surfaceAlt}" />
             <text x="70" y="116" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="28" font-weight="800" fill="${p.amber}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="28" y="66" width="84" height="84" rx="5" fill="none" stroke="${p.amber}" stroke-width="1.4" />

    <text x="128" y="86" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${p.teal}">CDR // ${escapeXml(truncate(role, 16))} · ${escapeXml(truncate(location, 12))}</text>
    <text x="128" y="126" font-family="${DISPLAY_STACK}" font-size="${nameFontSize}" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 19))}</text>
    <text x="128" y="146" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">CALLSIGN: @${escapeXml(truncate(username, 18))}</text>

    <!-- Flight Directive Box -->
    <rect x="28" y="166" width="486" height="58" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <rect x="28" y="166" width="3.5" height="58" rx="1" fill="${p.teal}" />
    <text x="44" y="183" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" letter-spacing="1.4" fill="${p.amber}">FLIGHT DIRECTIVE //</text>
    <text x="44" y="200" font-family="${SANS_STACK}" font-size="12" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="44" y="216" font-family="${SANS_STACK}" font-size="12" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- 3 Telemetry Instrument Cards -->
    <rect x="28" y="238" width="154" height="60" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="42" y="257" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">MISSIONS</text>
    <text x="42" y="284" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <rect x="194" y="238" width="154" height="60" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="208" y="257" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">TELEMETRY</text>
    <text x="208" y="284" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.teal}">${config.totalContributions.toLocaleString()}</text>

    <rect x="360" y="238" width="154" height="60" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="374" y="257" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">STARS ★</text>
    <text x="374" y="284" font-family="${MONO_STACK}" font-size="19" font-weight="800" fill="${p.amber}">${config.totalStars.toLocaleString()}</text>

    <!-- Right Orbital Trajectory Console -->
    <rect x="536" y="64" width="296" height="234" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
    <text x="552" y="83" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${p.amber}">TRANSLUNAR INJECTION</text>
    <text x="816" y="83" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.go}">NOMINAL</text>
    <line x1="552" y1="92" x2="816" y2="92" stroke="${p.border}" stroke-width="0.9" />

    <!-- Free-Return Trajectory Path (behind planets) -->
    <path d="${trajectoryPath}" fill="none" stroke="${p.inkMuted}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />

    <!-- Earth & Lunar Nodes -->
    <circle cx="604" cy="206" r="21" fill="${p.surfaceAlt}" stroke="${p.teal}" stroke-width="1.6" />
    <ellipse cx="604" cy="206" rx="9" ry="21" fill="none" stroke="${p.teal}" stroke-width="0.8" opacity="0.55" />
    <line x1="583" y1="206" x2="625" y2="206" stroke="${p.teal}" stroke-width="0.8" opacity="0.55" />
    <text x="604" y="254" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="${p.teal}">EARTH</text>

    <circle cx="764" cy="152" r="13" fill="${p.surfaceAlt}" stroke="${p.amber}" stroke-width="1.5" />
    <circle cx="759" cy="148" r="2.2" fill="${p.border}" />
    <circle cx="769" cy="156" r="2.6" fill="${p.border}" />
    <text x="764" y="206" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="700" fill="${p.amber}">LUNAR ORBIT</text>

    <!-- Animated Command Module Spacecraft -->
    <g>
      <polygon points="0,-4.5 5.5,3.5 -5.5,3.5" fill="${p.amber}" stroke="${p.ink}" stroke-width="0.9" />
      ${
        config.animateReels
          ? `<animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="${trajectoryPath}" />`
          : `<animateMotion dur="0.01s" fill="freeze" rotate="auto" path="${trajectoryPath}" />`
      }
    </g>

    <line x1="552" y1="264" x2="816" y2="264" stroke="${p.border}" stroke-width="1" />
    <text x="552" y="282" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">MET: <tspan fill="${p.go}">${config.currentStreak}D</tspan></text>
    <text x="816" y="282" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">CREW: <tspan fill="${p.ink}">${config.followers.toLocaleString()}</tspan></text>

    <!-- Bottom Telemetry Status Console Strip -->
    <rect x="28" y="314" width="804" height="40" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="44" y="338" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.go}">GUIDO: GO</text>
    <text x="148" y="338" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.go}">FIDO: GO</text>
    <text x="244" y="338" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.go}">EECOM: GO</text>
    <text x="352" y="338" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.go}">CAPCOM: GO</text>
    <text x="816" y="338" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.amber}">PRIMARY BUS: ${escapeXml((config.genres[0]?.name || 'GUIDANCE').toUpperCase())}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateApolloCrewSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = (config.displayName.trim() || config.username.trim() || 'COMMANDER').toUpperCase();
  const bio = truncate(config.bio.trim() || 'Aerospace-grade software engineering & open source.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'MISSIONS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.amber },
    { label: 'TELEMETRY', value: config.totalContributions.toLocaleString(), color: p.teal },
    { label: 'GROUND CREW', value: config.followers.toLocaleString(), color: p.go },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      return `<g>
        <rect x="${sx}" y="130" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="150" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="172" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Flight Crew Manifest">
  <defs>
    <clipPath id="ap-cr-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="ap-cr-av"><rect x="28" y="64" width="118" height="118" rx="6" /></clipPath>
  </defs>
  <g clip-path="url(#ap-cr-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${p.amber}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">FLIGHT CREW MANIFEST</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.teal}">@${escapeXml((config.username || 'flight').toUpperCase())} · ${escapeXml((config.location || 'HOUSTON').toUpperCase())}</text>

    <g clip-path="url(#ap-cr-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="28" y="64" width="118" height="118" fill="${p.surfaceAlt}" />
             <text x="87" y="132" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="34" font-weight="800" fill="${p.amber}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="28" y="64" width="118" height="118" rx="6" fill="none" stroke="${p.amber}" stroke-width="1.5" />

    <text x="168" y="88" font-family="${DISPLAY_STACK}" font-size="28" font-weight="900" letter-spacing="1.6" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${p.go}">${escapeXml((config.role || 'Commander').toUpperCase())}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateApolloMissionsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 64 + row * 136;
      const cw = 394;
      const ch = 122;
      const desc = wrapLines(track.description || 'Orbital engineering mission payload.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        ${renderMissionPatch(i, cx + 14, cy + 12, p)}
        <text x="${cx + 50}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.amber}">STS-0${i + 1} // PAYLOAD</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.amber}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${DISPLAY_STACK}" font-size="19" font-weight="800" letter-spacing="1" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.teal}">${escapeXml(truncate(track.language || 'ORBIT', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${p.go}">STATUS: GO</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Apollo Mission Patches">
  <defs><clipPath id="ap-mi-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-mi-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderGrid(W, H, p.grid)}
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${p.amber}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">MISSION PATCHES</text>
    <text x="180" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.amber}">// STS-01 — 04</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.teal}">ORBITAL PAYLOADS</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateApolloSubsystemsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 72 + genres.length * rowH + 18);
  const busNames = ['GUIDANCE', 'PROPULSION', 'TELEMETRY', 'POWER', 'OPTICS', 'COMMS'];

  const rows = genres
    .map((g, i) => {
      const ry = 62 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 450));
      const color = i === 0 ? p.amber : i === 1 ? p.teal : p.go;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="36" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="42" y="${ry + 22}" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1" fill="${color}">${busNames[i % busNames.length]}</text>
        <text x="134" y="${ry + 22.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 14))}</text>
        <rect x="272" y="${ry + 12}" width="450" height="12" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.9" />
        <rect x="273" y="${ry + 13}" width="${barW}" height="10" rx="1.5" fill="${color}" opacity="0.9" />
        <text x="816" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Apollo Subsystems Languages">
  <defs><clipPath id="ap-su-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-su-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${p.amber}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">SUBSYSTEM ALLOCATION</text>
    <text x="218" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.teal}">// FLIGHT COMPUTER BUS</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.go}">NOMINAL</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateApolloTelemetrySvg(config: MixtapeConfig): string {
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
      const hash = ((col * 17 + row * 19 + weekVal * 11) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      cells.push(
        `<rect x="${28 + col * 20}" y="${66 + row * 20}" width="15" height="15" rx="2" fill="${p.heat[level]}" />`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Apollo Launch Telemetry">
  <defs><clipPath id="ap-te-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-te-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${p.amber}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${p.ink}">LAUNCH TELEMETRY</text>
    <text x="192" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.amber}">// 26-WEEK ORBITAL LOG</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.go}">DOWNLINK LOCK</text>

    ${cells.join('\n')}
    <text x="28" y="226" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">26-WEEK LAUNCH WINDOW</text>

    <rect x="566" y="64" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">MET STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.go}">${config.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">MAX ORBIT</text>
    <text x="816" y="153" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.amber}">${config.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">TELEMETRY PTS</text>
    <text x="816" y="209" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.teal}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateAllApolloSvgs(config: MixtapeConfig): GeneratedApolloBundle {
  return {
    'apollo-hero.svg': generateApolloHeroSvg(config),
    'apollo-crew.svg': generateApolloCrewSvg(config),
    'apollo-missions.svg': generateApolloMissionsSvg(config),
    'apollo-subsystems.svg': generateApolloSubsystemsSvg(config),
    'apollo-telemetry.svg': generateApolloTelemetrySvg(config),
  };
}
