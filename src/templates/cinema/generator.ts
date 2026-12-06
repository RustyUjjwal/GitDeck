import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const DISPLAY_STACK = "'DIN Alternate', 'Helvetica Neue', Arial, sans-serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface CinemaPalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  sprocket: string;
  border: string;
  gold: string;
  crimson: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): CinemaPalette {
  if (config.cinemaStyleId === 'daylight-contact') {
    return {
      bg: '#f5f1e8',
      surface: '#eae3d5',
      surfaceAlt: '#dfd6c4',
      sprocket: '#d0c6b3',
      border: '#c7bca8',
      gold: '#b56e1e',
      crimson: '#8f3a2e',
      ink: '#1a1816',
      inkMuted: '#4e4840',
      inkSubtle: '#746c62',
      barTrack: '#dcd4c4',
      heat: ['#e6dfd1', '#d6b687', '#c58c44', '#a8641b', '#7a4412'],
    };
  }
  if (config.cinemaStyleId === 'warm-kodak') {
    return {
      bg: '#181412',
      surface: '#221c18',
      surfaceAlt: '#2d251f',
      sprocket: '#110e0c',
      border: '#3f342b',
      gold: '#dfa44a',
      crimson: '#c25748',
      ink: '#f5ede0',
      inkMuted: '#b5a594',
      inkSubtle: '#7e6f60',
      barTrack: '#2d251f',
      heat: ['#261f1a', '#523b26', '#8a5f32', '#c4863f', '#dfa44a'],
    };
  }
  return {
    bg: '#101216',
    surface: '#171b22',
    surfaceAlt: '#202631',
    sprocket: '#090a0d',
    border: '#2d3544',
    gold: '#d89b4e',
    crimson: '#7f93b0',
    ink: '#f0eee9',
    inkMuted: '#9ea6b3',
    inkSubtle: '#697281',
    barTrack: '#202631',
    heat: ['#1b2029', '#353e4e', '#58677f', '#9c835d', '#d89b4e'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'FM').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'FM').slice(0, 2).toUpperCase();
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

function renderSprocketRow(y: number, w: number, p: CinemaPalette): string {
  const holes: string[] = [];
  for (let x = 22; x < w - 24; x += 34) {
    holes.push(`<rect x="${x}" y="${y}" width="18" height="11" rx="2.5" fill="${p.sprocket}" stroke="${p.border}" stroke-width="0.8" />`);
  }
  return holes.join('');
}

function renderReelBadge(index: number, x: number, y: number, p: CinemaPalette): string {
  const cx = x + 13;
  const cy = y + 13;
  const k = index % 4;
  if (k === 0) {
    // Film reel
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.gold}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy}" r="2.2" fill="${p.gold}" />
      <circle cx="${cx}" cy="${cy - 5.5}" r="2" fill="${p.sprocket}" />
      <circle cx="${cx}" cy="${cy + 5.5}" r="2" fill="${p.sprocket}" />
      <circle cx="${cx - 5.5}" cy="${cy}" r="2" fill="${p.sprocket}" />
      <circle cx="${cx + 5.5}" cy="${cy}" r="2" fill="${p.sprocket}" />
    </g>`;
  }
  if (k === 1) {
    // Aperture shutter
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.crimson}" stroke-width="1.2" />
      <polygon points="${cx},${cy - 6} ${cx + 5.5},${cy - 3} ${cx + 5.5},${cy + 3} ${cx},${cy + 6} ${cx - 5.5},${cy + 3} ${cx - 5.5},${cy - 3}" fill="none" stroke="${p.gold}" stroke-width="1.3" />
      <circle cx="${cx}" cy="${cy}" r="2.2" fill="${p.crimson}" />
    </g>`;
  }
  if (k === 2) {
    // Play frame
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.gold}" stroke-width="1.2" />
      <polygon points="${cx - 3.5},${cy - 5} ${cx + 5.5},${cy} ${cx - 3.5},${cy + 5}" fill="${p.gold}" />
    </g>`;
  }
  // Clapper slate icon
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.crimson}" stroke-width="1.2" />
    <rect x="${cx - 6}" y="${cy - 4.5}" width="12" height="9" rx="1.5" fill="none" stroke="${p.ink}" stroke-width="1.2" />
    <line x1="${cx - 6}" y1="${cy - 1}" x2="${cx + 6}" y2="${cy - 1}" stroke="${p.gold}" stroke-width="1.4" />
  </g>`;
}

export function generateCinemaHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'DIRECTOR').toUpperCase();
  const username = (config.username.trim() || 'director').toUpperCase();
  const role = (config.role.trim() || 'DIRECTOR OF ENGINEERING').toUpperCase();
  const location = (config.location.trim() || 'STUDIO').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Directing resilient software features from storyboard to release.',
    44,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const rx = 682;
  const ry = 188;

  const animCss = config.animateReels
    ? `<style>
    @keyframes reelSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .cinema-reel {
      transform-origin: ${rx}px ${ry}px;
      animation: reelSpin 14s linear infinite;
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} 35mm Film Reel Hero">
  <defs>
    <clipPath id="cm-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="cm-hero-av"><rect x="38" y="102" width="76" height="76" rx="6" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#cm-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <!-- Top & bottom 35mm sprocket rails -->
    <rect x="0" y="0" width="${W}" height="32" fill="${p.surface}" />
    ${renderSprocketRow(10, W, p)}
    <line x1="0" y1="32" x2="${W}" y2="32" stroke="${p.border}" stroke-width="1" />

    <rect x="0" y="${H - 32}" width="${W}" height="32" fill="${p.surface}" />
    ${renderSprocketRow(H - 21, W, p)}
    <line x1="0" y1="${H - 32}" x2="${W}" y2="${H - 32}" stroke="${p.border}" stroke-width="1" />

    <!-- Clapperboard header metadata bar -->
    <text x="38" y="64" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="2" fill="${p.gold}">35MM FEATURE · SCENE 01 · TAKE ${config.yearsActive}</text>
    <text x="822" y="64" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">24 FPS · ${escapeXml(location)}</text>
    <line x1="38" y1="76" x2="822" y2="76" stroke="${p.border}" stroke-width="1" />

    <!-- Director still & title -->
    <g clip-path="url(#cm-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="38" y="102" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="38" y="102" width="76" height="76" fill="${p.surfaceAlt}" />
             <text x="76" y="149" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="26" font-weight="900" fill="${p.gold}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="38" y="102" width="76" height="76" rx="6" fill="none" stroke="${p.gold}" stroke-width="1.4" />

    <text x="132" y="118" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.crimson}">${escapeXml(truncate(role, 32))}</text>
    <text x="132" y="152" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 15 ? 28 : 34}" font-weight="900" letter-spacing="1.6" fill="${p.ink}">${escapeXml(truncate(displayName, 21))}</text>
    <text x="132" y="172" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <text x="38" y="214" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="38" y="234" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Cinema Slate Stats -->
    <rect x="38" y="262" width="464" height="62" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="56" y="283" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">REELS</text>
    <text x="56" y="310" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <line x1="186" y1="274" x2="186" y2="312" stroke="${p.border}" stroke-width="1" />
    <text x="204" y="283" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">RATING ★</text>
    <text x="204" y="310" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.gold}">${config.totalStars.toLocaleString()}</text>

    <line x1="334" y1="274" x2="334" y2="312" stroke="${p.border}" stroke-width="1" />
    <text x="352" y="283" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">FRAMES / YR</text>
    <text x="352" y="310" font-family="${MONO_STACK}" font-size="20" font-weight="800" fill="${p.crimson}">${config.totalContributions.toLocaleString()}</text>

    <!-- Animated 35mm Projector Film Reel -->
    <g>
      <circle cx="${rx}" cy="${ry}" r="102" fill="${p.surface}" stroke="${p.border}" stroke-width="2" />
      <g class="cinema-reel">
        <circle cx="${rx}" cy="${ry}" r="90" fill="${p.surfaceAlt}" stroke="${p.gold}" stroke-width="1.5" />
        <circle cx="${rx}" cy="${ry - 50}" r="22" fill="${p.bg}" stroke="${p.border}" stroke-width="1.2" />
        <circle cx="${rx + 48}" cy="${ry - 16}" r="22" fill="${p.bg}" stroke="${p.border}" stroke-width="1.2" />
        <circle cx="${rx + 30}" cy="${ry + 40}" r="22" fill="${p.bg}" stroke="${p.border}" stroke-width="1.2" />
        <circle cx="${rx - 30}" cy="${ry + 40}" r="22" fill="${p.bg}" stroke="${p.border}" stroke-width="1.2" />
        <circle cx="${rx - 48}" cy="${ry - 16}" r="22" fill="${p.bg}" stroke="${p.border}" stroke-width="1.2" />
        <circle cx="${rx}" cy="${ry}" r="18" fill="${p.surface}" stroke="${p.gold}" stroke-width="1.5" />
        <circle cx="${rx}" cy="${ry}" r="6" fill="${p.gold}" />
      </g>
      <text x="${rx}" y="${ry + 124}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.8" fill="${p.inkSubtle}">KODAK 5219 · 35MM</text>
    </g>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateCinemaSlateSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 204;
  const displayName = (config.displayName.trim() || config.username.trim() || 'DIRECTOR').toUpperCase();
  const bio = truncate(
    config.bio.trim() || 'Crafting sharp developer tools with cinematic pacing.',
    86
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'REELS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.gold },
    { label: 'FRAMES', value: config.totalContributions.toLocaleString(), color: p.crimson },
    { label: 'CREW', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 166 + i * 169;
      return `<g>
        <rect x="${sx}" y="128" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="148" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="170" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Production Slate">
  <defs>
    <clipPath id="cm-sl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="cm-sl-av"><rect x="28" y="64" width="116" height="116" rx="6" /></clipPath>
  </defs>
  <g clip-path="url(#cm-sl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <!-- Subtle clapper stripes on left corner -->
    <polygon points="0,0 20,0 8,40 0,40" fill="${p.gold}" opacity="0.85" />
    <polygon points="28,0 44,0 32,40 16,40" fill="${p.surfaceAlt}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="58" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.ink}">PRODUCTION SLATE</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.gold}">@${escapeXml((config.username || 'dir').toUpperCase())} · ${escapeXml((config.location || 'STUDIO').toUpperCase())}</text>

    <g clip-path="url(#cm-sl-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="116" height="116" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="28" y="64" width="116" height="116" fill="${p.surfaceAlt}" />
             <text x="86" y="132" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="32" font-weight="900" fill="${p.gold}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="28" y="64" width="116" height="116" rx="6" fill="none" stroke="${p.gold}" stroke-width="1.4" />

    <text x="166" y="88" font-family="${DISPLAY_STACK}" font-size="26" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.crimson}">${escapeXml((config.role || 'DIRECTOR').toUpperCase())}</text>
    <text x="166" y="110" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateCinemaReelsSvg(config: MixtapeConfig): string {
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
      const desc = wrapLines(track.description || 'Featured 35mm repository screening.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        ${renderReelBadge(i, cx + 14, cy + 12, p)}
        <text x="${cx + 48}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.gold}">REEL 0${i + 1} · SCENE</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.gold}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${DISPLAY_STACK}" font-size="18.5" font-weight="800" letter-spacing="0.8" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.crimson}">${escapeXml(truncate(track.language || '35MM', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${p.inkSubtle}">FINAL CUT</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Featured 35mm Reels">
  <defs><clipPath id="cm-rl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-rl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.gold}">FEATURED REELS · 01 — 04</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">NOW SCREENING</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateCinemaGradingSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 68 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 58 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const color = i === 0 ? p.gold : i === 1 ? p.crimson : g.color || p.gold;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="44" y="${ry + 21}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkSubtle}">CH${i + 1}</text>
        <text x="80" y="${ry + 21.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 12}" width="510" height="10" rx="2" fill="${p.barTrack}" />
        <rect x="228" y="${ry + 12}" width="${barW}" height="10" rx="2" fill="${color}" opacity="0.9" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Color Grading Languages">
  <defs><clipPath id="cm-gr-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-gr-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.gold}">COLOR GRADING · LANGUAGES</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">LUT CHANNELS</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateCinemaCutsSvg(config: MixtapeConfig): string {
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
      const wave = ((col * 5 + row * 3) % 9) / 9;
      const level = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.5 + wave * 0.85)));
      const x = 32 + col * 20;
      const y = 72 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="${p.heat[level]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Editing Timeline 26 Weeks">
  <defs><clipPath id="cm-ct-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-ct-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="40" fill="${p.surface}" />
    <line x1="0" y1="40" x2="${W}" y2="40" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.gold}">EDITING TIMELINE · 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">FRAME EXPOSURE</text>

    ${cells.join('')}

    <rect x="576" y="64" width="256" height="140" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">SHOOT STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.gold}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST RUN</text>
    <text x="812" y="132" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.crimson}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">FRAMES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllCinemaSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'cinema-hero.svg': generateCinemaHeroSvg(config),
    'cinema-slate.svg': generateCinemaSlateSvg(config),
    'cinema-reels.svg': generateCinemaReelsSvg(config),
    'cinema-grading.svg': generateCinemaGradingSvg(config),
    'cinema-cuts.svg': generateCinemaCutsSvg(config),
  };
}
