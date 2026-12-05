import { MixtapeConfig, TrackItem } from '../../types/studio';

const SANS_STACK =
  "'Chicago', 'Geneva', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', 'Monaco', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export interface GeneratedClassicOsBundle {
  'classicos-hero.svg': string;
  'classicos-about.svg': string;
  'classicos-folders.svg': string;
  'classicos-memory.svg': string;
  'classicos-disk.svg': string;
}

interface OsPalette {
  isCrt: boolean;
  desktop: string;
  dot: string;
  winBg: string;
  winAlt: string;
  border: string;
  shadow: string;
  ink: string;
  inkMuted: string;
  accent: string;
  accentAlt: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): OsPalette {
  const isCrt = config.classicOsStyleId === 'phosphor-crt';
  if (isCrt) {
    return {
      isCrt: true,
      desktop: '#0d1210',
      dot: '#1a2722',
      winBg: '#121a17',
      winAlt: '#18241f',
      border: '#5bb894',
      shadow: '#060a08',
      ink: '#d7f2e5',
      inkMuted: '#86b5a1',
      accent: '#6ee7b7',
      accentAlt: '#d9a45b',
      barTrack: '#1b2923',
      heat: ['#16211c', '#244538', '#38755c', '#54ad87', '#d9a45b'],
    };
  }
  return {
    isCrt: false,
    desktop: '#dcd8ce',
    dot: '#b8b3a8',
    winBg: '#faf8f3',
    winAlt: '#efece4',
    border: '#18181b',
    shadow: '#18181b',
    ink: '#18181b',
    inkMuted: '#52525b',
    accent: '#27272a',
    accentAlt: '#4f46e5',
    barTrack: '#e4e0d6',
    heat: ['#eae6dc', '#c7c2b6', '#8d8a82', '#4c4b47', '#18181b'],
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
  const parts = (name || username || 'OS').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'OS').slice(0, 2).toUpperCase();
}

function renderTitleBar(x: number, y: number, w: number, title: string, p: OsPalette): string {
  const lines = [7, 10, 13, 16, 19]
    .map(
      (dy) =>
        `<line x1="${x + 28}" y1="${y + dy}" x2="${x + w - 12}" y2="${y + dy}" stroke="${p.border}" stroke-width="1" opacity="0.45" />`
    )
    .join('');
  const titleW = Math.min(w - 80, title.length * 7.6 + 24);
  const cx = x + w / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="26" fill="${p.winAlt}" />
    ${lines}
    <line x1="${x}" y1="${y + 26}" x2="${x + w}" y2="${y + 26}" stroke="${p.border}" stroke-width="1.5" />
    <!-- Classic Close Box -->
    <rect x="${x + 8}" y="${y + 6}" width="13" height="13" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.3" />
    <!-- Centered Title Pill Mask -->
    <rect x="${cx - titleW / 2}" y="${y + 4}" width="${titleW}" height="18" fill="${p.winAlt}" />
    <text x="${cx}" y="${y + 17}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.ink}">${escapeXml(title)}</text>
  </g>`;
}

function renderFolderIcon(x: number, y: number, p: OsPalette): string {
  return `<g transform="translate(${x}, ${y})">
    <path d="M 1,4 L 1,2 L 10,2 L 12,5 L 25,5 L 25,20 L 1,20 Z" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.4" stroke-linejoin="miter" />
    <line x1="2" y1="8" x2="24" y2="8" stroke="${p.border}" stroke-width="1" opacity="0.5" />
  </g>`;
}

function renderFloppyIcon(x: number, y: number, p: OsPalette): string {
  return `<g transform="translate(${x}, ${y})">
    <polygon points="2,2 28,2 32,6 32,32 2,32" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.5" />
    <rect x="8" y="2" width="16" height="11" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.2" />
    <rect x="17" y="4" width="4" height="7" fill="${p.border}" />
    <rect x="7" y="18" width="20" height="14" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.2" />
    <line x1="10" y1="23" x2="24" y2="23" stroke="${p.border}" stroke-width="1" />
    <line x1="10" y1="27" x2="21" y2="27" stroke="${p.border}" stroke-width="1" />
  </g>`;
}

function renderAvatarFallback(x: number, y: number, w: number, h: number, initials: string, p: OsPalette): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.winAlt}" />
    <!-- Classic Happy Mac Smile Geometric Icon -->
    <rect x="${cx - 22}" y="${cy - 22}" width="44" height="36" rx="3" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.8" />
    <rect x="${cx - 16}" y="${cy - 16}" width="32" height="20" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.2" />
    <rect x="${cx - 8}" y="${cy - 10}" width="3" height="4" fill="${p.border}" />
    <rect x="${cx + 5}" y="${cy - 10}" width="3" height="4" fill="${p.border}" />
    <path d="M ${cx - 6},${cy - 1} Q ${cx},${cy + 4} ${cx + 6},${cy - 1}" fill="none" stroke="${p.border}" stroke-width="1.5" />
    <text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${p.ink}">${escapeXml(initials)}</text>
  </g>`;
}

export function generateClassicOsHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Developer';
  const username = config.username.trim() || 'developer';
  const role = config.role.trim() || 'Engineer';
  const location = config.location.trim() || 'System 7';
  const bioLines = wrapLines(
    config.bio.trim() || 'Building crisp interfaces and thoughtful developer tools.',
    50,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes osBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .os-cursor { animation: osBlink 1.1s steps(1) infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Classic OS Desktop">
  <defs>
    <pattern id="os-dither" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="${p.desktop}" />
      <rect x="0" y="0" width="1" height="1" fill="${p.dot}" />
      <rect x="2" y="2" width="1" height="1" fill="${p.dot}" />
    </pattern>
    <clipPath id="os-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="os-hero-av"><rect x="44" y="114" width="108" height="108" /></clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#os-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#os-dither)" />

    <!-- Top Classic Menu Bar -->
    <rect x="0" y="0" width="${W}" height="28" fill="${p.winBg}" />
    <line x1="0" y1="28" x2="${W}" y2="28" stroke="${p.border}" stroke-width="1.5" />
    <rect x="16" y="7" width="12" height="12" rx="2" fill="${p.border}" />
    <text x="42" y="18.5" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${p.ink}">File</text>
    <text x="80" y="18.5" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${p.ink}">Edit</text>
    <text x="120" y="18.5" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${p.ink}">View</text>
    <text x="166" y="18.5" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${p.ink}">Special</text>
    <text x="842" y="18.5" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${p.ink}">@${escapeXml(truncate(username, 16))}  ·  SYSTEM 7.5</text>

    <!-- Main Finder Window (Hard 1-bit shadow) -->
    <rect x="30" y="54" width="684" height="296" fill="${p.shadow}" />
    <rect x="26" y="50" width="684" height="296" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.6" />
    ${renderTitleBar(26, 50, 684, `${truncate(displayName, 24)} — Startup Disk`, p)}

    <!-- Window Sub-header Bar -->
    <rect x="26" y="76" width="684" height="22" fill="${p.winBg}" />
    <line x1="26" y1="98" x2="710" y2="98" stroke="${p.border}" stroke-width="1" />
    <text x="42" y="91" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">${config.repoCount} items</text>
    <text x="368" y="91" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">${config.totalContributions.toLocaleString()} KB in disk</text>
    <text x="694" y="91" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">★ ${config.totalStars.toLocaleString()} stars</text>

    <!-- Portrait inside Window -->
    <g clip-path="url(#os-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="44" y="114" width="108" height="108" preserveAspectRatio="xMidYMid slice" />`
          : renderAvatarFallback(44, 114, 108, 108, initials, p)
      }
    </g>
    <rect x="44" y="114" width="108" height="108" fill="none" stroke="${p.border}" stroke-width="1.5" />

    <!-- Main Window Copy -->
    <text x="172" y="142" font-family="${SANS_STACK}" font-size="28" font-weight="800" fill="${p.ink}">${escapeXml(truncate(displayName, 24))}</text>
    <text x="172" y="164" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${p.accentAlt}">${escapeXml(truncate(role, 22))} · ${escapeXml(truncate(location, 18))}</text>
    <text x="172" y="190" font-family="${SANS_STACK}" font-size="12.5" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="172" y="208" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Classic Dialog Stats Row -->
    <line x1="44" y1="240" x2="692" y2="240" stroke="${p.border}" stroke-width="1" stroke-dasharray="2 2" />

    <rect x="44" y="256" width="150" height="68" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="56" y="276" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">FOLDERS</text>
    <text x="56" y="308" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <rect x="208" y="256" width="150" height="68" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="220" y="276" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">STARS</text>
    <text x="220" y="308" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.totalStars.toLocaleString()}</text>

    <rect x="372" y="256" width="150" height="68" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="384" y="276" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">COMMITS / YR</text>
    <text x="384" y="308" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accent}">${config.totalContributions.toLocaleString()}</text>

    <rect x="536" y="256" width="156" height="68" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="548" y="276" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">UPTIME</text>
    <text x="548" y="308" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accentAlt}">${config.currentStreak}d</text>
    <rect class="os-cursor" x="674" y="294" width="7" height="14" fill="${p.border}" />

    <!-- Right Desktop Icons -->
    ${renderFloppyIcon(766, 68, p)}
    <rect x="742" y="106" width="82" height="16" fill="${p.winBg}" stroke="${p.border}" stroke-width="1" />
    <text x="783" y="117.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.ink}">Projects HD</text>

    ${renderFloppyIcon(766, 154, p)}
    <rect x="744" y="192" width="78" height="16" fill="${p.winBg}" stroke="${p.border}" stroke-width="1" />
    <text x="783" y="203.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.ink}">ReadMe.txt</text>

    <!-- Classic Trash Can Icon bottom right -->
    <g transform="translate(770, 276)">
      <rect x="4" y="6" width="22" height="24" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.4" />
      <rect x="1" y="3" width="28" height="4" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
      <rect x="11" y="0" width="8" height="3" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.2" />
      <line x1="10" y1="10" x2="10" y2="26" stroke="${p.border}" stroke-width="1.1" />
      <line x1="15" y1="10" x2="15" y2="26" stroke="${p.border}" stroke-width="1.1" />
      <line x1="20" y1="10" x2="20" y2="26" stroke="${p.border}" stroke-width="1.1" />
    </g>
    <rect x="760" y="312" width="46" height="15" fill="${p.winBg}" stroke="${p.border}" stroke-width="1" />
    <text x="783" y="323" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.ink}">Trash</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.6" />
</svg>`;
}

export function generateClassicOsAboutSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = config.displayName.trim() || config.username.trim() || 'Developer';
  const username = config.username.trim() || 'developer';
  const bio = truncate(config.bio.trim() || 'Shipping clean software since day one.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'REPOS', value: config.repoCount.toLocaleString() },
    { label: 'STARS', value: config.totalStars.toLocaleString() },
    { label: 'WRITES/YR', value: config.totalContributions.toLocaleString() },
    { label: 'USERS', value: config.followers.toLocaleString() },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 168;
      return `<g>
        <rect x="${sx}" y="132" width="156" height="50" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.2" />
        <text x="${sx + 12}" y="150" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" fill="${p.inkMuted}">${s.label}</text>
        <text x="${sx + 12}" y="172" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${p.ink}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="About ${escapeXml(displayName)}">
  <defs>
    <clipPath id="os-about-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="os-about-av"><rect x="28" y="64" width="118" height="118" /></clipPath>
  </defs>
  <g clip-path="url(#os-about-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.winBg}" />
    ${renderTitleBar(0, 0, W, `About ${displayName}`, p)}

    <g clip-path="url(#os-about-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`
          : renderAvatarFallback(28, 64, 118, 118, initials, p)
      }
    </g>
    <rect x="28" y="64" width="118" height="118" fill="none" stroke="${p.border}" stroke-width="1.5" />

    <text x="168" y="88" font-family="${SANS_STACK}" font-size="24" font-weight="800" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.inkMuted}">@${escapeXml(username)} · ${escapeXml(config.location || 'Localhost')}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.6" />
</svg>`;
}

export function generateClassicOsFoldersSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 54 + row * 140;
      const cw = 394;
      const ch = 124;
      const desc = wrapLines(track.description || 'Mounted repository folder on Projects HD.', 46, 2);

      return `<g>
        <rect x="${cx + 3}" y="${cy + 3}" width="${cw}" height="${ch}" fill="${p.shadow}" opacity="0.22" />
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.4" />
        ${renderFolderIcon(cx + 14, cy + 12, p)}
        <text x="${cx + 48}" y="${cy + 27}" font-family="${MONO_STACK}" font-size="13.5" font-weight="800" fill="${p.ink}">${escapeXml(truncate(track.name, 26))}</text>
        <text x="${cx + cw - 14}" y="${cy + 27}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.accentAlt}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 42}" x2="${cx + cw - 14}" y2="${cy + 42}" stroke="${p.border}" stroke-width="1" stroke-dasharray="2 2" />

        <text x="${cx + 14}" y="${cy + 64}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 81}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <rect x="${cx + 14}" y="${cy + 96}" width="102" height="18" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1" />
        <text x="${cx + 65}" y="${cy + 108.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.language || 'Folder', 12))}</text>
        <text x="${cx + cw - 14}" y="${cy + 109}" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">DIR 0${i + 1}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Projects HD Folders">
  <defs><clipPath id="os-folders-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-folders-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.winAlt}" />
    ${renderTitleBar(0, 0, W, 'Projects HD — 4 Featured Folders', p)}
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.6" />
</svg>`;
}

export function generateClassicOsMemorySvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 56 + genres.length * rowH + 18);

  const rows = genres
    .map((g, i) => {
      const ry = 48 + i * rowH;
      const barW = Math.max(16, Math.round((g.percent / 100) * 480));
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" fill="${p.winBg}" stroke="${p.border}" stroke-width="1.2" />
        <text x="44" y="${ry + 21}" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="234" y="${ry + 10}" width="480" height="14" fill="${p.barTrack}" stroke="${p.border}" stroke-width="1.2" />
        <rect x="235" y="${ry + 11}" width="${barW}" height="12" fill="${i === 0 ? p.accent : p.border}" opacity="${i === 0 ? '0.92' : '0.72'}" />
        <text x="816" y="${ry + 21}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="System Memory Language Allocation">
  <defs><clipPath id="os-mem-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-mem-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.winAlt}" />
    ${renderTitleBar(0, 0, W, 'System Memory — Language Allocation', p)}
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.6" />
</svg>`;
}

export function generateClassicOsDiskSvg(config: MixtapeConfig): string {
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
      const hash = ((col * 13 + row * 29 + weekVal * 7) % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.72 + hash * 0.45;
        if (score > 0.92) level = 4;
        else if (score > 0.66) level = 3;
        else if (score > 0.42) level = 2;
        else if (score > 0.22) level = 1;
      }
      cells.push(
        `<rect x="${28 + col * 20}" y="${54 + row * 20}" width="15" height="15" fill="${p.heat[level]}" stroke="${p.border}" stroke-width="0.6" />`
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Disk Activity Log">
  <defs><clipPath id="os-disk-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-disk-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.winBg}" />
    ${renderTitleBar(0, 0, W, 'Disk I/O Log — 26 Weeks', p)}

    ${cells.join('\n')}
    <text x="28" y="218" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">BLOCK ACTIVITY · 26 WEEKS</text>

    <rect x="566" y="54" width="266" height="50" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="580" y="74" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">UPTIME STREAK</text>
    <text x="818" y="88" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.currentStreak}d</text>

    <rect x="566" y="112" width="266" height="50" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="580" y="132" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">PEAK UPTIME</text>
    <text x="818" y="146" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.longestStreak}d</text>

    <rect x="566" y="170" width="266" height="50" fill="${p.winAlt}" stroke="${p.border}" stroke-width="1.3" />
    <text x="580" y="190" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkMuted}">WRITES / YEAR</text>
    <text x="818" y="204" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.accentAlt}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.6" />
</svg>`;
}

export function generateAllClassicOsSvgs(config: MixtapeConfig): GeneratedClassicOsBundle {
  return {
    'classicos-hero.svg': generateClassicOsHeroSvg(config),
    'classicos-about.svg': generateClassicOsAboutSvg(config),
    'classicos-folders.svg': generateClassicOsFoldersSvg(config),
    'classicos-memory.svg': generateClassicOsMemorySvg(config),
    'classicos-disk.svg': generateClassicOsDiskSvg(config),
  };
}
