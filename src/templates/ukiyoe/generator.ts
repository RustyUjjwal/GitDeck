import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const SERIF_STACK = "'Georgia', 'Times New Roman', serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface UkiyoePalette {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  vermilion: string;
  indigo: string;
  waveMid: string;
  mist: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): UkiyoePalette {
  if (config.ukiyoeStyleId === 'sumi-indigo') {
    return {
      isDark: true,
      bg: '#101724',
      surface: '#162032',
      surfaceAlt: '#1e2b42',
      border: '#2c3d59',
      ink: '#ede8dd',
      inkMuted: '#a5b0c0',
      inkSubtle: '#738196',
      vermilion: '#c9654a',
      indigo: '#63a692',
      waveMid: '#243a59',
      mist: '#94a9c4',
      barTrack: '#1f2c42',
      heat: ['#1a2538', '#2a4557', '#3f6a73', '#63a692', '#c9654a'],
    };
  }
  return {
    isDark: false,
    bg: '#f4ede0',
    surface: '#faf5eb',
    surfaceAlt: '#ebe2d1',
    border: '#d3c7b2',
    ink: '#1d1c1a',
    inkMuted: '#4e4b44',
    inkSubtle: '#7e786c',
    vermilion: '#b93b2f',
    indigo: '#31526d',
    waveMid: '#567891',
    mist: '#e7decb',
    barTrack: '#e3dac8',
    heat: ['#e7dfd0', '#bfd0dc', '#7ca0b8', '#31526d', '#b93b2f'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'UK').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'UK').slice(0, 2).toUpperCase();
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

function renderWoodblockCrest(index: number, x: number, y: number, p: UkiyoePalette): string {
  const cx = x + 13;
  const cy = y + 13;
  const k = index % 4;
  if (k === 0) {
    // Rising sun & wave
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.vermilion}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy - 1}" r="4.2" fill="${p.vermilion}" />
      <path d="M ${cx - 7},${cy + 4} Q ${cx - 3},${cy + 1} ${cx},${cy + 4} T ${cx + 7},${cy + 4}" fill="none" stroke="${p.indigo}" stroke-width="1.6" stroke-linecap="round" />
    </g>`;
  }
  if (k === 1) {
    // Folding sensu fan
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.indigo}" stroke-width="1.2" />
      <path d="M ${cx},${cy + 5} L ${cx - 7},${cy - 2} A 9,9 0 0 1 ${cx + 7},${cy - 2} Z" fill="${p.indigo}" opacity="0.88" />
      <circle cx="${cx}" cy="${cy + 5}" r="1.4" fill="${p.vermilion}" />
    </g>`;
  }
  if (k === 2) {
    // Mountain Fuji peak
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.indigo}" stroke-width="1.2" />
      <polygon points="${cx - 7},${cy + 5} ${cx - 1.5},${cy - 5} ${cx + 1.5},${cy - 5} ${cx + 7},${cy + 5}" fill="${p.indigo}" />
      <polygon points="${cx - 2.6},${cy - 2.4} ${cx - 1.5},${cy - 5} ${cx + 1.5},${cy - 5} ${cx + 2.6},${cy - 2.4}" fill="${p.bg}" />
    </g>`;
  }
  // Paper lantern
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.vermilion}" stroke-width="1.2" />
    <rect x="${cx - 4.5}" y="${cy - 5}" width="9" height="10" rx="4" fill="${p.vermilion}" opacity="0.9" />
    <line x1="${cx - 3}" y1="${cy - 6.5}" x2="${cx + 3}" y2="${cy - 6.5}" stroke="${p.ink}" stroke-width="1.3" />
    <line x1="${cx - 3}" y1="${cy + 6.5}" x2="${cx + 3}" y2="${cy + 6.5}" stroke="${p.ink}" stroke-width="1.3" />
  </g>`;
}

export function generateUkiyoeHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Artisan';
  const username = config.username.trim() || 'artisan';
  const role = config.role.trim() || 'Software Craftsperson';
  const location = (config.location.trim() || 'KYOTO').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Shaping quiet, enduring software with woodblock clarity and care.',
    44,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes mistDrift {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(18px); }
    }
    .uk-mist { animation: mistDrift 10s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Zen Ukiyo-e Hero">
  <defs>
    <clipPath id="uk-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="uk-hero-av"><circle cx="78" cy="126" r="34" /></clipPath>
    <clipPath id="uk-scene"><rect x="506" y="42" width="322" height="292" rx="8" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#uk-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <!-- Inner double woodblock border -->
    <rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="6" fill="none" stroke="${p.border}" stroke-width="1.2" />

    <!-- Right-hand Woodblock Landscape Plate -->
    <g clip-path="url(#uk-scene)">
      <rect x="506" y="42" width="322" height="292" fill="${p.surfaceAlt}" />
      <!-- Setting crimson sun -->
      <circle cx="722" cy="116" r="44" fill="${p.vermilion}" opacity="0.88" />
      <!-- Distant ridge -->
      <path d="M 506,232 Q 586,184 654,218 T 828,204 L 828,334 L 506,334 Z" fill="${p.waveMid}" opacity="0.38" />
      <!-- Mount Fuji silhouette -->
      <path d="M 526,262 Q 618,224 650,156 L 676,156 Q 708,224 800,262 Z" fill="${p.indigo}" />
      <!-- Snow cap -->
      <path d="M 633,189 L 650,156 L 676,156 L 693,189 L 678,182 L 664,191 L 648,181 Z" fill="${p.bg}" opacity="0.92" />
      <!-- Drifting woodblock mist band -->
      <g class="uk-mist" opacity="0.65">
        <rect x="520" y="218" width="132" height="12" rx="6" fill="${p.mist}" />
        <rect x="668" y="202" width="116" height="10" rx="5" fill="${p.mist}" />
      </g>
      <!-- Foreground stylised wave bands -->
      <path d="M 506,274 Q 560,248 616,274 T 726,274 T 828,266 L 828,334 L 506,334 Z" fill="${p.indigo}" opacity="0.88" />
      <path d="M 506,302 Q 574,282 642,302 T 828,298 L 828,334 L 506,334 Z" fill="${p.ink}" opacity="0.28" />
      <!-- Hanko Vermilion Seal Stamp inside print -->
      <rect x="780" y="58" width="32" height="32" rx="3" fill="${p.vermilion}" />
      <rect x="783" y="61" width="26" height="26" rx="1.5" fill="none" stroke="${p.bg}" stroke-width="1" />
      <text x="796" y="79" text-anchor="middle" font-family="${SERIF_STACK}" font-size="13" font-weight="700" fill="${p.bg}">${escapeXml(initials)}</text>
    </g>
    <rect x="506" y="42" width="322" height="292" rx="8" fill="none" stroke="${p.border}" stroke-width="1.2" />

    <!-- Left Typography & Identity -->
    <text x="42" y="54" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="2.2" fill="${p.vermilion}">EDITION MONOGRAPH · ${escapeXml(location)}</text>
    <line x1="42" y1="66" x2="474" y2="66" stroke="${p.border}" stroke-width="1" />

    <g clip-path="url(#uk-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="44" y="92" width="68" height="68" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="44" y="92" width="68" height="68" fill="${p.surfaceAlt}" />
             <text x="78" y="135" text-anchor="middle" font-family="${SERIF_STACK}" font-size="22" font-weight="700" fill="${p.vermilion}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="78" cy="126" r="34" fill="none" stroke="${p.vermilion}" stroke-width="1.4" />

    <text x="128" y="114" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${p.indigo}">${escapeXml(truncate(role.toUpperCase(), 30))}</text>
    <text x="128" y="148" font-family="${SERIF_STACK}" font-size="${displayName.length > 15 ? 28 : 34}" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 20))}</text>
    <text x="128" y="168" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <text x="42" y="210" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="42" y="230" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Quiet editorial counters separated by vertical ink hairlines -->
    <line x1="42" y1="262" x2="474" y2="262" stroke="${p.border}" stroke-width="1" />
    <text x="42" y="286" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">PLATES</text>
    <text x="42" y="316" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <line x1="154" y1="274" x2="154" y2="324" stroke="${p.border}" stroke-width="1" />
    <text x="172" y="286" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">STARS</text>
    <text x="172" y="316" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.vermilion}">${config.totalStars.toLocaleString()}</text>

    <line x1="286" y1="274" x2="286" y2="324" stroke="${p.border}" stroke-width="1" />
    <text x="304" y="286" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">STROKES / YR</text>
    <text x="304" y="316" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.indigo}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateUkiyoeScrollSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 200;
  const displayName = config.displayName.trim() || config.username.trim() || 'Artisan';
  const bio = truncate(
    config.bio.trim() || 'Crafted software monographs balanced between form and utility.',
    88
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'PLATES', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.vermilion },
    { label: 'STROKES', value: config.totalContributions.toLocaleString(), color: p.indigo },
    { label: 'PATRONS', value: config.followers.toLocaleString(), color: p.ink },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 166 + i * 169;
      return `<g>
        <rect x="${sx}" y="124" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="144" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="166" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Monograph Scroll">
  <defs>
    <clipPath id="uk-sc-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="uk-sc-av"><circle cx="88" cy="118" r="50" /></clipPath>
  </defs>
  <g clip-path="url(#uk-sc-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.vermilion}">MONOGRAPH SCROLL</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">@${escapeXml(config.username || 'artisan')} · ${escapeXml(config.location || 'Kyoto')}</text>

    <g clip-path="url(#uk-sc-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="38" y="68" width="100" height="100" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="38" y="68" width="100" height="100" fill="${p.surfaceAlt}" />
             <text x="88" y="128" text-anchor="middle" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.vermilion}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="88" cy="118" r="50" fill="none" stroke="${p.vermilion}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${SERIF_STACK}" font-size="26" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.indigo}">${escapeXml((config.role || 'Craftsperson').toUpperCase())}</text>
    <text x="166" y="106" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateUkiyoePlatesSvg(config: MixtapeConfig): string {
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
      const desc = wrapLines(track.description || 'Selected woodblock software edition.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1.1" />
        ${renderWoodblockCrest(i, cx + 14, cy + 12, p)}
        <text x="${cx + 48}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.vermilion}">PLATE 0${i + 1}</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.vermilion}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.indigo}">${escapeXml(truncate(track.language || 'INK', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${p.inkSubtle}">ARCHIVED</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Woodblock Exhibition Plates">
  <defs><clipPath id="uk-pl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-pl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.vermilion}">EXHIBITION PLATES · 01 — 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">SELECTED WORKS</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateUkiyoePigmentsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 66 + genres.length * rowH + 18);
  const pigments = [p.vermilion, p.indigo, p.waveMid, '#8a6b48', '#5c7a67', '#7b5f7a'];

  const rows = genres
    .map((g, i) => {
      const ry = 56 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const color = pigments[i % pigments.length];
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="42" y="${ry + 11}" width="12" height="12" rx="2" fill="${color}" />
        <text x="66" y="${ry + 21.5}" font-family="${SERIF_STACK}" font-size="13.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 12}" width="510" height="10" rx="2" fill="${p.barTrack}" />
        <rect x="228" y="${ry + 12}" width="${barW}" height="10" rx="2" fill="${color}" opacity="0.9" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mineral Pigment Palette">
  <defs><clipPath id="uk-pg-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-pg-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.vermilion}">MINERAL PIGMENTS · LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">COMPOSITION</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateUkiyoeSeasonsSvg(config: MixtapeConfig): string {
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
      const wave = ((col * 5 + row * 7) % 11) / 11;
      const level = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.4 + wave * 0.9)));
      const x = 32 + col * 20;
      const y = 70 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="${p.heat[level]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Four Seasons 26-Week Cadence">
  <defs><clipPath id="uk-se-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-se-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.vermilion}">FOUR SEASONS · 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">INK CADENCE</text>

    ${cells.join('')}

    <rect x="576" y="62" width="256" height="140" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">CURRENT FLOW</text>
    <text x="812" y="90" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.vermilion}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST FLOW</text>
    <text x="812" y="132" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.indigo}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">STROKES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllUkiyoeSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'ukiyoe-hero.svg': generateUkiyoeHeroSvg(config),
    'ukiyoe-scroll.svg': generateUkiyoeScrollSvg(config),
    'ukiyoe-plates.svg': generateUkiyoePlatesSvg(config),
    'ukiyoe-pigments.svg': generateUkiyoePigmentsSvg(config),
    'ukiyoe-seasons.svg': generateUkiyoeSeasonsSvg(config),
  };
}
