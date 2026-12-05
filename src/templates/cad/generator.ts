import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const DISPLAY_STACK = "'DIN Alternate', 'Bahnschrift', 'Helvetica Neue', Arial, sans-serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface CadPalette {
  isLight: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  grid: string;
  border: string;
  line: string;
  accent: string;
  secondary: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): CadPalette {
  if (config.cadStyleId === 'graphite-vellum') {
    return {
      isLight: true,
      bg: '#f4f0e6',
      surface: '#faf7f0',
      surfaceAlt: '#eae4d7',
      grid: '#dfd8c8',
      border: '#bfb7a6',
      line: '#2b5582',
      accent: '#2b5582',
      secondary: '#b3433a',
      ink: '#1a2028',
      inkMuted: '#4c5562',
      inkSubtle: '#7b838f',
      barTrack: '#e3ddd0',
      heat: ['#e6e0d2', '#c3d2e1', '#8baac8', '#4c79a6', '#2b5582'],
    };
  }
  return {
    isLight: false,
    bg: '#0e2642',
    surface: '#133154',
    surfaceAlt: '#193d66',
    grid: '#1d4570',
    border: '#386899',
    line: '#72bde8',
    accent: '#72bde8',
    secondary: '#e2a656',
    ink: '#eef5fc',
    inkMuted: '#a6c4df',
    inkSubtle: '#7297ba',
    barTrack: '#183b63',
    heat: ['#16365b', '#225282', '#3a78ad', '#5ca3d6', '#e2a656'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'AD').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'AD').slice(0, 2).toUpperCase();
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

function renderCadGrid(w: number, h: number, color: string): string {
  const lines: string[] = [];
  for (let x = 32; x < w; x += 32) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="0.6" />`);
  }
  for (let y = 32; y < h; y += 32) {
    lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-width="0.6" />`);
  }
  return `<g opacity="0.6">${lines.join('')}</g>`;
}

function renderCadSymbol(index: number, x: number, y: number, p: CadPalette): string {
  const cx = x + 13;
  const cy = y + 13;
  const k = index % 4;
  if (k === 0) {
    // Isometric cube
    return `<g stroke="${p.accent}" stroke-width="1.2" fill="none">
      <rect x="${x}" y="${y}" width="26" height="26" rx="3" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <polygon points="${cx},${cy - 7} ${cx + 6.5},${cy - 3.5} ${cx + 6.5},${cy + 3.5} ${cx},${cy + 7} ${cx - 6.5},${cy + 3.5} ${cx - 6.5},${cy - 3.5}" />
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 7}" />
      <line x1="${cx}" y1="${cy}" x2="${cx + 6.5}" y2="${cy - 3.5}" />
      <line x1="${cx}" y1="${cy}" x2="${cx - 6.5}" y2="${cy - 3.5}" />
    </g>`;
  }
  if (k === 1) {
    // Architectural compass / elevation section
    return `<g stroke="${p.secondary}" stroke-width="1.2" fill="none">
      <rect x="${x}" y="${y}" width="26" height="26" rx="3" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <circle cx="${cx}" cy="${cy}" r="6.5" />
      <line x1="${cx - 9}" y1="${cy}" x2="${cx + 9}" y2="${cy}" />
      <line x1="${cx}" y1="${cy - 9}" x2="${cx}" y2="${cy + 9}" />
    </g>`;
  }
  if (k === 2) {
    // Structural truss triangle
    return `<g stroke="${p.accent}" stroke-width="1.2" fill="none">
      <rect x="${x}" y="${y}" width="26" height="26" rx="3" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
      <polygon points="${cx},${cy - 6.5} ${cx + 7},${cy + 5.5} ${cx - 7},${cy + 5.5}" />
      <line x1="${cx}" y1="${cy - 6.5}" x2="${cx}" y2="${cy + 5.5}" stroke="${p.secondary}" />
    </g>`;
  }
  // Orthographic floorplan squares
  return `<g stroke="${p.accent}" stroke-width="1.2" fill="none">
    <rect x="${x}" y="${y}" width="26" height="26" rx="3" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="1" />
    <rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" />
    <line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="${p.secondary}" />
    <line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}" stroke="${p.secondary}" />
  </g>`;
}

export function generateCadHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'ARCHITECT').toUpperCase();
  const username = (config.username.trim() || 'architect').toUpperCase();
  const role = (config.role.trim() || 'SYSTEMS ARCHITECT').toUpperCase();
  const location = (config.location.trim() || 'STUDIO 01').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Drafting modular systems with structural clarity and engineering rigor.',
    46,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes cadScan {
      0%, 100% { transform: translateY(0px); opacity: 0.45; }
      50% { transform: translateY(156px); opacity: 0.85; }
    }
    .cad-scan { animation: cadScan 6.5s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Architectural CAD Sheet">
  <defs>
    <clipPath id="cad-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" /></clipPath>
    <clipPath id="cad-hero-av"><rect x="34" y="84" width="76" height="76" rx="4" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#cad-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderCadGrid(W, H, p.grid)}
    <!-- Technical sheet margin frame -->
    <rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="${p.border}" stroke-width="1.4" />

    <!-- Top drafting title ribbon -->
    <line x1="14" y1="48" x2="${W - 14}" y2="48" stroke="${p.border}" stroke-width="1.1" />
    <text x="30" y="35" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">SHEET A-01 // MASTER ELEVATION</text>
    <text x="830" y="35" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.secondary}">SCALE 1:100 · REV ${config.yearsActive}.0</text>

    <!-- Portrait elevation -->
    <g clip-path="url(#cad-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="34" y="84" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="34" y="84" width="76" height="76" fill="${p.surfaceAlt}" />
             <text x="72" y="131" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="24" font-weight="800" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="34" y="84" width="76" height="76" rx="4" fill="none" stroke="${p.accent}" stroke-width="1.4" />

    <!-- Identity & Bio -->
    <text x="128" y="102" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${p.secondary}">${escapeXml(truncate(role, 30))} · ${escapeXml(location)}</text>
    <text x="128" y="136" font-family="${DISPLAY_STACK}" font-size="${displayName.length > 15 ? 28 : 34}" font-weight="900" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 22))}</text>
    <text x="128" y="156" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <text x="34" y="198" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="34" y="218" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Engineering Title Block Schedule (bottom-left) -->
    <rect x="34" y="250" width="464" height="94" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
    <line x1="188" y1="250" x2="188" y2="344" stroke="${p.border}" stroke-width="1" />
    <line x1="342" y1="250" x2="342" y2="344" stroke="${p.border}" stroke-width="1" />
    <line x1="34" y1="278" x2="498" y2="278" stroke="${p.border}" stroke-width="0.9" />

    <text x="48" y="268" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">MODULES</text>
    <text x="48" y="318" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <text x="202" y="268" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">STARS ★</text>
    <text x="202" y="318" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.secondary}">${config.totalStars.toLocaleString()}</text>

    <text x="356" y="268" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">REVISIONS / YR</text>
    <text x="356" y="318" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accent}">${config.totalContributions.toLocaleString()}</text>

    <!-- Isometric Architectural Wireframe Drawing (right) -->
    <rect x="524" y="72" width="302" height="272" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
    <text x="538" y="92" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">ISO PROJECTION // FIG 01</text>

    <!-- Dimension callout rails -->
    <line x1="548" y1="322" x2="802" y2="322" stroke="${p.secondary}" stroke-width="0.9" stroke-dasharray="3 3" />
    <text x="675" y="335" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" fill="${p.secondary}">SPAN 860.0 MM</text>

    <!-- Isometric architectural pavilion wireframe -->
    <g stroke="${p.line}" stroke-width="1.4" fill="none">
      <!-- Outer base slab -->
      <polygon points="675,286 780,236 675,186 570,236" fill="${p.accent}" fill-opacity="0.06" />
      <!-- Upper cantilevered roof -->
      <polygon points="675,204 780,154 675,104 570,154" fill="${p.accent}" fill-opacity="0.1" />
      <!-- Structural columns -->
      <line x1="675" y1="204" x2="675" y2="286" />
      <line x1="780" y1="154" x2="780" y2="236" />
      <line x1="570" y1="154" x2="570" y2="236" />
      <line x1="675" y1="104" x2="675" y2="186" stroke-dasharray="4 3" opacity="0.55" />
      <!-- Inner mezzanine core -->
      <polygon points="675,238 726,214 675,190 624,214" stroke="${p.secondary}" stroke-width="1.2" />
      <line x1="624" y1="176" x2="624" y2="214" stroke="${p.secondary}" stroke-width="1.1" />
      <line x1="726" y1="176" x2="726" y2="214" stroke="${p.secondary}" stroke-width="1.1" />
    </g>
    <!-- Animated drafting scanline -->
    <line class="cad-scan" x1="538" y1="112" x2="812" y2="112" stroke="${p.secondary}" stroke-width="1.3" />
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateCadSpecSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 200;
  const displayName = (config.displayName.trim() || config.username.trim() || 'ARCHITECT').toUpperCase();
  const bio = truncate(
    config.bio.trim() || 'Engineering clean architecture with measurable specifications.',
    86
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'MODULES', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.secondary },
    { label: 'REVISIONS', value: config.totalContributions.toLocaleString(), color: p.accent },
    { label: 'REVIEWERS', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 166 + i * 169;
      return `<g>
        <rect x="${sx}" y="124" width="157" height="52" rx="4" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="144" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="166" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Specification Block">
  <defs>
    <clipPath id="cad-sp-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" /></clipPath>
    <clipPath id="cad-sp-av"><rect x="30" y="60" width="114" height="114" rx="4" /></clipPath>
  </defs>
  <g clip-path="url(#cad-sp-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderCadGrid(W, H, p.grid)}
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1.1" />
    <text x="26" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">TITLE BLOCK // SPECIFICATION</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">@${escapeXml((config.username || 'arch').toUpperCase())} · ${escapeXml((config.location || 'STUDIO').toUpperCase())}</text>

    <g clip-path="url(#cad-sp-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="30" y="60" width="114" height="114" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="30" y="60" width="114" height="114" fill="${p.surfaceAlt}" />
             <text x="87" y="128" text-anchor="middle" font-family="${DISPLAY_STACK}" font-size="32" font-weight="800" fill="${p.accent}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="30" y="60" width="114" height="114" rx="4" fill="none" stroke="${p.accent}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${DISPLAY_STACK}" font-size="26" font-weight="900" letter-spacing="1.2" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.secondary}">${escapeXml((config.role || 'ARCHITECT').toUpperCase())}</text>
    <text x="166" y="106" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateCadModulesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 342;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 60 + row * 136;
      const cw = 394;
      const ch = 122;
      const desc = wrapLines(track.description || 'Dimensioned structural software blueprint.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="5" fill="${p.surface}" stroke="${p.border}" stroke-width="1.15" />
        ${renderCadSymbol(i, cx + 14, cy + 12, p)}
        <text x="${cx + 50}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.accent}">DWG-0${i + 1} // DETAIL</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.secondary}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${DISPLAY_STACK}" font-size="18.5" font-weight="800" letter-spacing="0.8" fill="${p.ink}">${escapeXml(truncate(track.name.toUpperCase(), 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.accent}">${escapeXml(truncate(track.language || 'SPEC', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${p.inkSubtle}">APPROVED</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="CAD Structural Modules">
  <defs><clipPath id="cad-md-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-md-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderCadGrid(W, H, p.grid)}
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">STRUCTURAL MODULES // DWG-01 — 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.secondary}">TOLERANCE ±0.01</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateCadMaterialsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 66 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 56 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const fill = i === 0 ? p.accent : i === 1 ? p.secondary : p.line;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="4" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="42" y="${ry + 21}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.secondary}">M-0${i + 1}</text>
        <text x="88" y="${ry + 21.5}" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 11}" width="510" height="12" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.8" />
        <rect x="229" y="${ry + 12}" width="${barW}" height="10" rx="1.5" fill="${fill}" opacity="0.88" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bill of Materials Languages">
  <defs><clipPath id="cad-mt-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-mt-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderCadGrid(W, H, p.grid)}
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">BILL OF MATERIALS // LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">SPECIFIED SHARE</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateCadScheduleSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 226;
  const weeks = config.weeklyBars.slice(-26);
  const maxVal = Math.max(1, ...weeks);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const val = weeks[col] ?? 0;
    const norm = val / maxVal;
    for (let row = 0; row < 7; row++) {
      const wave = ((col * 3 + row * 7) % 10) / 10;
      const level = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.5 + wave * 0.85)));
      const x = 32 + col * 20;
      const y = 70 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="${p.heat[level]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revision Schedule 26 Weeks">
  <defs><clipPath id="cad-sc-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-sc-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    ${renderCadGrid(W, H, p.grid)}
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.accent}">REVISION SCHEDULE // 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.secondary}">BUILD CADENCE</text>

    ${cells.join('')}

    <rect x="576" y="62" width="256" height="140" rx="5" fill="${p.surface}" stroke="${p.border}" stroke-width="1.1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">BUILD STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.accent}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">PEAK SPRINT</text>
    <text x="812" y="132" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.secondary}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">REVISIONS / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateAllCadSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'cad-hero.svg': generateCadHeroSvg(config),
    'cad-spec.svg': generateCadSpecSvg(config),
    'cad-modules.svg': generateCadModulesSvg(config),
    'cad-materials.svg': generateCadMaterialsSvg(config),
    'cad-schedule.svg': generateCadScheduleSvg(config),
  };
}
