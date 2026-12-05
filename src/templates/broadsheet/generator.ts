import { MixtapeConfig, TrackItem } from '../../types/studio';

const SERIF_STACK = "Georgia, 'Times New Roman', 'Palatino Linotype', serif";
const SANS_STACK =
  "'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedBroadsheetBundle {
  'broadsheet-hero.svg': string;
  'broadsheet-byline.svg': string;
  'broadsheet-dispatches.svg': string;
  'broadsheet-index.svg': string;
  'broadsheet-almanac.svg': string;
}

interface SheetPalette {
  isNoir: boolean;
  paper: string;
  surface: string;
  rule: string;
  ruleSoft: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  vermilion: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): SheetPalette {
  const isNoir = config.broadsheetStyleId === 'noir-edition';
  if (isNoir) {
    return {
      isNoir: true,
      paper: '#121214',
      surface: '#1a1a1d',
      rule: '#e8e3d9',
      ruleSoft: '#333338',
      ink: '#ece7dd',
      inkMuted: '#a6a198',
      inkSubtle: '#736f68',
      vermilion: '#c95649',
      barTrack: '#252529',
      heat: ['#1c1c20', '#3d3935', '#736960', '#b89f8a', '#c95649'],
    };
  }
  return {
    isNoir: false,
    paper: '#f3eee4',
    surface: '#e9e2d4',
    rule: '#171614',
    ruleSoft: '#cbc3b4',
    ink: '#171614',
    inkMuted: '#4c4943',
    inkSubtle: '#78736a',
    vermilion: '#b83c2f',
    barTrack: '#dfd7c8',
    heat: ['#e6dfd1', '#c7bfb0', '#8f887b', '#4d4a44', '#b83c2f'],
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
  const parts = (name || username || 'ED').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'ED').slice(0, 2).toUpperCase();
}

export function generateBroadsheetHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Correspondent';
  const username = (config.username.trim() || 'editor').toUpperCase();
  const role = (config.role.trim() || 'ENGINEERING').toUpperCase();
  const location = (config.location.trim() || 'ZÜRICH').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Special report on modern software architecture, open-source craft, and clean design.',
    50,
    3
  );
  const topRepo = config.tracks[0]?.name || 'featured-edition';
  const initials = getInitials(config.displayName, config.username);

  const mastheadName = truncate(username, 12);
  const mastheadSize = mastheadName.length > 9 ? 17 : 20;
  const headlineSize = displayName.length > 14 ? 30 : 38;

  const animCss = config.animateReels
    ? `<style>
    @keyframes pressPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .press-dot { animation: pressPulse 2.4s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Swiss Broadsheet Front Page">
  <defs>
    <clipPath id="bs-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" /></clipPath>
    <clipPath id="bs-hero-photo"><rect x="614" y="106" width="214" height="162" /></clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#bs-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.paper}" />

    <!-- Top Masthead Banner -->
    <line x1="28" y1="22" x2="832" y2="22" stroke="${p.rule}" stroke-width="2.5" />
    <text x="28" y="40" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${p.inkMuted}">VOL. ${String(config.yearsActive || 1).padStart(2, '0')} · NO. ${String(config.repoCount).padStart(3, '0')}</text>
    <text x="430" y="42" text-anchor="middle" font-family="${SERIF_STACK}" font-size="${mastheadSize}" font-weight="700" letter-spacing="2.4" fill="${p.ink}">THE ${escapeXml(mastheadName)} CHRONICLE</text>
    <circle class="press-dot" cx="732" cy="36" r="3" fill="${p.vermilion}" />
    <text x="832" y="40" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${p.vermilion}">LATE EDITION</text>

    <line x1="28" y1="54" x2="832" y2="54" stroke="${p.rule}" stroke-width="1" />
    <line x1="28" y1="58" x2="832" y2="58" stroke="${p.rule}" stroke-width="2" />

    <!-- Dateline Strip -->
    <text x="28" y="75" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.inkSubtle}">${escapeXml(location)}  ·  ${escapeXml(role)} DESK</text>
    <text x="832" y="75" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">GITHUB.COM/${escapeXml(username)}</text>
    <line x1="28" y1="84" x2="832" y2="84" stroke="${p.ruleSoft}" stroke-width="1" />

    <!-- Left Editorial Lead Column -->
    <rect x="28" y="102" width="88" height="18" fill="${p.vermilion}" />
    <text x="72" y="114.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.4" fill="#ffffff">FRONT PAGE</text>

    <text x="28" y="158" font-family="${SERIF_STACK}" font-size="${headlineSize}" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 20))}</text>
    <line x1="28" y1="176" x2="586" y2="176" stroke="${p.rule}" stroke-width="1.2" />

    <text x="28" y="200" font-family="${SANS_STACK}" font-size="13.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="28" y="219" font-family="${SANS_STACK}" font-size="13.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}
    ${bioLines[2] ? `<text x="28" y="238" font-family="${SANS_STACK}" font-size="13.5" font-weight="500" fill="${p.inkMuted}">${escapeXml(bioLines[2])}</text>` : ''}

    <text x="28" y="268" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${p.vermilion}">LEAD DISPATCH:</text>
    <text x="142" y="268" font-family="${SERIF_STACK}" font-size="13" font-weight="700" fill="${p.ink}">${escapeXml(truncate(topRepo, 30))}</text>

    <!-- Vertical Column Rule -->
    <line x1="600" y1="98" x2="600" y2="288" stroke="${p.ruleSoft}" stroke-width="1" />

    <!-- Right Photographic Portrait Box -->
    <g clip-path="url(#bs-hero-photo)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="614" y="106" width="214" height="162" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="614" y="106" width="214" height="162" fill="${p.surface}" />
             <text x="721" y="198" text-anchor="middle" font-family="${SERIF_STACK}" font-size="44" font-weight="700" fill="${p.ink}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="614" y="106" width="214" height="162" fill="none" stroke="${p.rule}" stroke-width="1.2" />
    <text x="614" y="284" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">FIG. 01 — ${escapeXml(truncate(displayName.toUpperCase(), 22))}</text>

    <!-- Bottom 4-Column Tabulated Newspaper Strip -->
    <line x1="28" y1="298" x2="832" y2="298" stroke="${p.rule}" stroke-width="1.5" />

    <text x="28" y="318" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">DISPATCHES</text>
    <text x="28" y="346" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>
    <line x1="224" y1="306" x2="224" y2="354" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="240" y="318" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">CITATIONS ★</text>
    <text x="240" y="346" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.vermilion}">${config.totalStars.toLocaleString()}</text>
    <line x1="430" y1="306" x2="430" y2="354" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="446" y="318" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">EDITIONS / YR</text>
    <text x="446" y="346" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
    <line x1="636" y1="306" x2="636" y2="354" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="652" y="318" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">SUBSCRIBERS</text>
    <text x="652" y="346" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.followers.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" fill="none" stroke="${p.rule}" stroke-width="1.5" />
</svg>`;
}

export function generateBroadsheetBylineSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = config.displayName.trim() || config.username.trim() || 'Correspondent';
  const bio = truncate(config.bio.trim() || 'Editorial software engineering & open-source builds.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'DISPATCHES', value: config.repoCount.toLocaleString() },
    { label: 'CITATIONS ★', value: config.totalStars.toLocaleString() },
    { label: 'EDITIONS', value: config.totalContributions.toLocaleString() },
    { label: 'READERS', value: config.followers.toLocaleString() },
  ];

  const cols = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      return `<g>
        <line x1="${sx}" y1="132" x2="${sx + 152}" y2="132" stroke="${p.rule}" stroke-width="1" />
        <text x="${sx}" y="150" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx}" y="176" font-family="${SERIF_STACK}" font-size="20" font-weight="700" fill="${i === 1 ? p.vermilion : p.ink}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Editorial Byline">
  <defs>
    <clipPath id="bs-by-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" /></clipPath>
    <clipPath id="bs-by-av"><rect x="28" y="64" width="118" height="118" /></clipPath>
  </defs>
  <g clip-path="url(#bs-by-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.paper}" />
    <text x="28" y="30" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="2" fill="${p.vermilion}">SECTION A · EDITORIAL BYLINE</text>
    <text x="832" y="30" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">@${escapeXml(config.username || 'editor')} · ${escapeXml(config.location || 'Desk')}</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${p.rule}" stroke-width="1.5" />

    <g clip-path="url(#bs-by-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="28" y="64" width="118" height="118" fill="${p.surface}" />
             <text x="87" y="132" text-anchor="middle" font-family="${SERIF_STACK}" font-size="32" font-weight="700" fill="${p.ink}">${escapeXml(initials)}</text>`
      }
    </g>
    <rect x="28" y="64" width="118" height="118" fill="none" stroke="${p.rule}" stroke-width="1.2" />

    <text x="168" y="88" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">${escapeXml((config.role || 'Editor').toUpperCase())}</text>
    <text x="168" y="114" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${cols}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" fill="none" stroke="${p.rule}" stroke-width="1.5" />
</svg>`;
}

export function generateBroadsheetDispatchesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 412;
      const cy = 62 + row * 136;
      const cw = 392;
      const ch = 122;
      const desc = wrapLines(track.description || 'Front-page engineering dispatch and release notes.', 48, 2);

      return `<g>
        <line x1="${cx}" y1="${cy}" x2="${cx + cw}" y2="${cy}" stroke="${p.rule}" stroke-width="1.8" />
        <text x="${cx}" y="${cy + 20}" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.4" fill="${p.vermilion}">DISPATCH NO. 0${i + 1}</text>
        <text x="${cx + cw}" y="${cy + 20}" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.ink}">★ ${track.stars.toLocaleString()}</text>

        <text x="${cx}" y="${cy + 48}" font-family="${SERIF_STACK}" font-size="19" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 28))}</text>
        <text x="${cx}" y="${cy + 70}" font-family="${SANS_STACK}" font-size="12" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx}" y="${cy + 87}" font-family="${SANS_STACK}" font-size="12" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <line x1="${cx}" y1="${cy + 104}" x2="${cx + cw}" y2="${cy + 104}" stroke="${p.ruleSoft}" stroke-width="1" />
        <text x="${cx}" y="${cy + 118}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.language || 'Print', 18).toUpperCase())}</text>
        <text x="${cx + cw}" y="${cy + 118}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">COLUMN ${i + 1}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Broadsheet Dispatches">
  <defs><clipPath id="bs-di-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-di-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.paper}" />
    <text x="28" y="30" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="2" fill="${p.vermilion}">SECTION B · FEATURED DISPATCHES</text>
    <text x="832" y="30" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">NO. 01 — 04</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${p.rule}" stroke-width="1.5" />
    <line x1="430" y1="58" x2="430" y2="324" stroke="${p.ruleSoft}" stroke-width="1" />
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" fill="none" stroke="${p.rule}" stroke-width="1.5" />
</svg>`;
}

export function generateBroadsheetIndexSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 40;
  const H = Math.max(176, 68 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 60 + i * rowH;
      const barW = Math.max(12, Math.round((g.percent / 100) * 490));
      return `<g>
        <text x="28" y="${ry + 18}" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">0${i + 1}</text>
        <text x="64" y="${ry + 18}" font-family="${SERIF_STACK}" font-size="14" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="242" y="${ry + 7}" width="490" height="12" fill="${p.barTrack}" />
        <rect x="242" y="${ry + 7}" width="${barW}" height="12" fill="${i === 0 ? p.vermilion : p.ink}" opacity="${i === 0 ? '0.92' : '0.82'}" />
        <text x="832" y="${ry + 18}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
        <line x1="28" y1="${ry + 31}" x2="832" y2="${ry + 31}" stroke="${p.ruleSoft}" stroke-width="0.8" />
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Broadsheet Language Index">
  <defs><clipPath id="bs-in-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-in-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.paper}" />
    <text x="28" y="30" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="2" fill="${p.vermilion}">SECTION C · LANGUAGE INDEX</text>
    <text x="832" y="30" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">STATISTICAL CHART</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${p.rule}" stroke-width="1.5" />
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" fill="none" stroke="${p.rule}" stroke-width="1.5" />
</svg>`;
}

export function generateBroadsheetAlmanacSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 248;
  const bars = config.weeklyBars.length === 52 ? config.weeklyBars : new Array(52).fill(1);
  const last26 = bars.slice(26);
  const maxWeek = Math.max(1, ...last26);

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = last26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const hash = ((col * 11 + row * 29 + weekVal * 13) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      cells.push(
        `<rect x="${28 + col * 20}" y="${64 + row * 20}" width="15" height="15" fill="${p.heat[level]}" />`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Broadsheet Publication Almanac">
  <defs><clipPath id="bs-al-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-al-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.paper}" />
    <text x="28" y="30" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="2" fill="${p.vermilion}">SECTION D · PUBLICATION ALMANAC</text>
    <text x="832" y="30" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">26-WEEK PRINT LEDGER</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${p.rule}" stroke-width="1.5" />

    ${cells.join('\n')}
    <text x="28" y="224" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">26 WEEKS IN PRINT</text>

    <line x1="564" y1="62" x2="564" y2="224" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="582" y="80" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">PRINT RUN</text>
    <text x="832" y="96" text-anchor="end" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.vermilion}">${config.currentStreak}d</text>
    <line x1="582" y1="110" x2="832" y2="110" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="582" y="134" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST RUN</text>
    <text x="832" y="150" text-anchor="end" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.longestStreak}d</text>
    <line x1="582" y1="164" x2="832" y2="164" stroke="${p.ruleSoft}" stroke-width="1" />

    <text x="582" y="188" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">ANNUAL EDITIONS</text>
    <text x="832" y="206" text-anchor="end" font-family="${SERIF_STACK}" font-size="24" font-weight="700" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="6" fill="none" stroke="${p.rule}" stroke-width="1.5" />
</svg>`;
}

export function generateAllBroadsheetSvgs(config: MixtapeConfig): GeneratedBroadsheetBundle {
  return {
    'broadsheet-hero.svg': generateBroadsheetHeroSvg(config),
    'broadsheet-byline.svg': generateBroadsheetBylineSvg(config),
    'broadsheet-dispatches.svg': generateBroadsheetDispatchesSvg(config),
    'broadsheet-index.svg': generateBroadsheetIndexSvg(config),
    'broadsheet-almanac.svg': generateBroadsheetAlmanacSvg(config),
  };
}
