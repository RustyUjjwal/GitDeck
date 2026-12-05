import { MixtapeConfig, TrackItem } from '../../types/studio';

const SERIF_STACK = "'Cinzel', 'Palatino Linotype', Georgia, 'Times New Roman', serif";
const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedGrimoireBundle {
  'grimoire-hero.svg': string;
  'grimoire-sheet.svg': string;
  'grimoire-quests.svg': string;
  'grimoire-attributes.svg': string;
  'grimoire-chronicle.svg': string;
}

interface GrimoirePalette {
  isParchment: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  gold: string;
  ember: string;
  mana: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): GrimoirePalette {
  const isParchment = config.grimoireStyleId === 'parchment-ink';
  if (isParchment) {
    return {
      isParchment: true,
      bg: '#efe7d6',
      surface: '#e6dcc6',
      surfaceAlt: '#dcd0b6',
      border: '#8f7754',
      gold: '#8c6525',
      ember: '#9e3832',
      mana: '#325d7a',
      ink: '#211a14',
      inkMuted: '#4e4237',
      inkSubtle: '#786959',
      barTrack: '#d4c7ac',
      heat: ['#e2d7c0', '#cbb68e', '#b58d52', '#9e5038', '#7d2828'],
    };
  }
  return {
    isParchment: false,
    bg: '#111015',
    surface: '#191720',
    surfaceAlt: '#221f2b',
    border: '#473d2c',
    gold: '#c8a45d',
    ember: '#b84b47',
    mana: '#5c8cb8',
    ink: '#eae3d4',
    inkMuted: '#a69d8e',
    inkSubtle: '#70685d',
    barTrack: '#262230',
    heat: ['#1a1821', '#3b2e26', '#6e4e2f', '#a67b3e', '#c95449'],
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
  const parts = (name || username || 'GR').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'GR').slice(0, 2).toUpperCase();
}

function renderFiligreeCorners(w: number, h: number, color: string): string {
  return `<g stroke="${color}" stroke-width="1.2" fill="none" opacity="0.7">
    <path d="M 14,34 L 14,14 L 34,14" />
    <path d="M 20,28 L 20,20 L 28,20" />
    <path d="M ${w - 34},14 L ${w - 14},14 L ${w - 14},34" />
    <path d="M ${w - 28},20 L ${w - 20},20 L ${w - 20},28" />
    <path d="M 14,${h - 34} L 14,${h - 14} L 34,${h - 14}" />
    <path d="M 20,${h - 28} L 20,${h - 20} L 28,${h - 20}" />
    <path d="M ${w - 34},${h - 14} L ${w - 14},${h - 14} L ${w - 14},${h - 34}" />
    <path d="M ${w - 28},${h - 20} L ${w - 20},${h - 20} L ${w - 20},${h - 28}" />
  </g>`;
}

function renderRuneCrest(index: number, x: number, y: number, color: string): string {
  const k = index % 4;
  if (k === 0) {
    // Sword rune
    return `<g transform="translate(${x}, ${y})" stroke="${color}" stroke-width="1.5" fill="none">
      <line x1="9" y1="1" x2="9" y2="17" />
      <line x1="4" y1="12" x2="14" y2="12" />
      <polygon points="9,1 12,5 9,6.5 6,5" fill="${color}" stroke="none" />
    </g>`;
  }
  if (k === 1) {
    // Diamond arcane crystal
    return `<g transform="translate(${x}, ${y})" stroke="${color}" stroke-width="1.4" fill="none">
      <polygon points="9,1 15,9 9,17 3,9" />
      <polygon points="9,5 12,9 9,13 6,9" fill="${color}" stroke="none" />
    </g>`;
  }
  if (k === 2) {
    // Sun/eclipse ring
    return `<g transform="translate(${x}, ${y})" stroke="${color}" stroke-width="1.4" fill="none">
      <circle cx="9" cy="9" r="6.5" />
      <circle cx="9" cy="9" r="2.2" fill="${color}" stroke="none" />
      <line x1="9" y1="0" x2="9" y2="2.5" />
      <line x1="9" y1="15.5" x2="9" y2="18" />
    </g>`;
  }
  // Crown / bastion
  return `<g transform="translate(${x}, ${y})" stroke="${color}" stroke-width="1.4" fill="none">
    <path d="M 2,14 L 3,5 L 7,9 L 9,3 L 11,9 L 15,5 L 16,14 Z" />
  </g>`;
}

export function generateGrimoireHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = (config.displayName.trim() || config.username.trim() || 'WANDERER').toUpperCase();
  const username = config.username.trim() || 'wanderer';
  const role = (config.role.trim() || 'ARCANE SMITH').toUpperCase();
  const location = (config.location.trim() || 'THE REALM').toUpperCase();
  const level = Math.max(1, Math.min(99, Math.floor(config.totalContributions / 15) + config.yearsActive));
  const bioLines = wrapLines(
    config.bio.trim() || 'Forging resilient artifacts across ancient libraries and modern realms.',
    48,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const hpPct = Math.min(96, 48 + config.repoCount * 4);
  const mpPct = Math.min(94, 40 + (config.genres[0]?.percent || 45));
  const xpPct = Math.min(98, 25 + Math.round((config.totalContributions % 200) * 0.36));

  const nameFontSize = displayName.length > 14 ? 26 : 32;

  const animCss = config.animateReels
    ? `<style>
    @keyframes runeOrbit {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .rune-ring { transform-origin: 686px 182px; animation: runeOrbit 32s linear infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} RPG Grimoire Hero">
  <defs>
    <clipPath id="grim-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="grim-medallion"><circle cx="686" cy="182" r="64" /></clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#grim-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="8" fill="none" stroke="${p.border}" stroke-width="1.2" />
    ${renderFiligreeCorners(W, H, p.gold)}

    <!-- Top Codex Banner -->
    <text x="42" y="42" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="2" fill="${p.gold}">CODEX OF THE BUILDER · CHAPTER ${String(config.yearsActive || 1).padStart(2, '0')}</text>
    <text x="818" y="42" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${p.ember}">LVL. ${level} // @${escapeXml(truncate(username.toUpperCase(), 16))}</text>
    <line x1="42" y1="54" x2="818" y2="54" stroke="${p.border}" stroke-width="1" />

    <!-- Left Adventurer Title & Lore -->
    <text x="42" y="102" font-family="${SERIF_STACK}" font-size="${nameFontSize}" font-weight="700" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 18))}</text>
    <text x="42" y="126" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.1" fill="${p.gold}">${escapeXml(truncate(role, 16))}  ◆  ${escapeXml(truncate(location, 14))}</text>

    <rect x="42" y="144" width="466" height="58" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="58" y="169" font-family="${SANS_STACK}" font-size="12.5" fill="${p.ink}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="58" y="188" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Classic RPG HP / MP / XP Status Bars -->
    <text x="42" y="226" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.ember}">VITALITY (HP)</text>
    <text x="508" y="226" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">${config.repoCount} QUESTS</text>
    <rect x="42" y="233" width="466" height="9" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.9" />
    <rect x="43" y="234" width="${Math.round((hpPct / 100) * 464)}" height="7" rx="1.5" fill="${p.ember}" />

    <text x="42" y="262" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.mana}">ARCANA (MP)</text>
    <text x="508" y="262" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">${escapeXml(config.genres[0]?.name || 'Magic').toUpperCase()}</text>
    <rect x="42" y="269" width="466" height="9" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.9" />
    <rect x="43" y="270" width="${Math.round((mpPct / 100) * 464)}" height="7" rx="1.5" fill="${p.mana}" />

    <text x="42" y="298" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${p.gold}">EXPERIENCE (XP)</text>
    <text x="508" y="298" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.inkMuted}">${config.totalContributions.toLocaleString()} XP</text>
    <rect x="42" y="305" width="466" height="9" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.9" />
    <rect x="43" y="306" width="${Math.round((xpPct / 100) * 464)}" height="7" rx="1.5" fill="${p.gold}" />

    <!-- Footer Seal Row -->
    <text x="42" y="344" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${p.inkSubtle}">BONFIRE: <tspan fill="${p.ember}">${config.currentStreak}D</tspan>  ◆  RENOWN: <tspan fill="${p.gold}">★ ${config.totalStars.toLocaleString()}</tspan>  ◆  PARTY: <tspan fill="${p.ink}">${config.followers.toLocaleString()}</tspan></text>

    <!-- Right Column: Rotating Arcane Rune Circle + Portrait Medallion -->
    <g class="${config.animateReels ? 'rune-ring' : ''}">
      <circle cx="686" cy="182" r="100" fill="none" stroke="${p.gold}" stroke-width="1" stroke-dasharray="10 6" opacity="0.55" />
      <circle cx="686" cy="182" r="88" fill="none" stroke="${p.border}" stroke-width="1.2" />
      <!-- Inscribed geometric octagon rune star -->
      <polygon points="686,84 755,113 784,182 755,251 686,280 617,251 588,182 617,113" fill="none" stroke="${p.gold}" stroke-width="0.9" opacity="0.4" />
      <circle cx="686" cy="84" r="3" fill="${p.gold}" />
      <circle cx="784" cy="182" r="3" fill="${p.gold}" />
      <circle cx="686" cy="280" r="3" fill="${p.gold}" />
      <circle cx="588" cy="182" r="3" fill="${p.gold}" />
    </g>

    <circle cx="686" cy="182" r="68" fill="${p.surface}" stroke="${p.gold}" stroke-width="2" />
    <g clip-path="url(#grim-medallion)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="622" y="118" width="128" height="128" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="622" y="118" width="128" height="128" fill="${p.surfaceAlt}" />
             <text x="686" y="194" text-anchor="middle" font-family="${SERIF_STACK}" font-size="34" font-weight="700" fill="${p.gold}">${escapeXml(initials)}</text>`
      }
    </g>
    <!-- Bottom Crest Ribbon under Medallion -->
    <rect x="620" y="314" width="132" height="24" rx="4" fill="${p.surface}" stroke="${p.gold}" stroke-width="1.2" />
    <text x="686" y="330" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${p.gold}">RANK · ARCHMAGE</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGrimoireSheetSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 206;
  const displayName = (config.displayName.trim() || config.username.trim() || 'WANDERER').toUpperCase();
  const bio = truncate(config.bio.trim() || 'Keeper of open-source codices.', 84);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'QUESTS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'RENOWN ★', value: config.totalStars.toLocaleString(), color: p.gold },
    { label: 'XP EARNED', value: config.totalContributions.toLocaleString(), color: p.ember },
    { label: 'PARTY', value: config.followers.toLocaleString(), color: p.mana },
  ];

  const tiles = stats
    .map((s, i) => {
      const sx = 168 + i * 169;
      return `<g>
        <rect x="${sx}" y="130" width="157" height="52" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <text x="${sx + 14}" y="150" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">${s.label}</text>
        <text x="${sx + 14}" y="172" font-family="${MONO_STACK}" font-size="16" font-weight="800" fill="${s.color}">${s.value}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(config.displayName)} Character Sheet">
  <defs>
    <clipPath id="grim-sh-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath>
    <clipPath id="grim-sh-av"><circle cx="88" cy="123" r="52" /></clipPath>
  </defs>
  <g clip-path="url(#grim-sh-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.gold}">CHARACTER SHEET</text>
    <text x="196" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">// LORE &amp; ATTRIBUTES</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">@${escapeXml(config.username || 'hero')}</text>

    <circle cx="88" cy="123" r="55" fill="${p.surface}" stroke="${p.gold}" stroke-width="1.8" />
    <g clip-path="url(#grim-sh-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="36" y="71" width="104" height="104" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="36" y="71" width="104" height="104" fill="${p.surfaceAlt}" />
             <text x="88" y="131" text-anchor="middle" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.gold}">${escapeXml(initials)}</text>`
      }
    </g>

    <text x="168" y="88" font-family="${SERIF_STACK}" font-size="26" font-weight="700" letter-spacing="1.4" fill="${p.ink}">${escapeXml(truncate(displayName, 24))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.ember}">${escapeXml((config.role || 'Adventurer').toUpperCase())}</text>
    <text x="168" y="112" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGrimoireQuestsSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 346;
  const tracks: TrackItem[] = config.tracks.slice(0, 4);
  const numerals = ['I', 'II', 'III', 'IV'];

  const cards = tracks
    .map((track, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = 28 + col * 410;
      const cy = 64 + row * 136;
      const cw = 394;
      const ch = 122;
      const desc = wrapLines(track.description || 'Active guild quest inscribed in the codex.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2" />
        ${renderRuneCrest(i, cx + 16, cy + 12, p.gold)}
        <text x="${cx + 44}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.5" fill="${p.gold}">QUEST ${numerals[i]}</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${p.ember}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 16}" y1="${cy + 36}" x2="${cx + cw - 16}" y2="${cy + 36}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 16}" y="${cy + 58}" font-family="${SERIF_STACK}" font-size="17" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 28))}</text>
        <text x="${cx + 16}" y="${cy + 77}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 16}" y="${cy + 93}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <circle cx="${cx + 21}" cy="${cy + 109}" r="3.5" fill="${track.languageColor || p.gold}" />
        <text x="${cx + 31}" y="${cy + 112.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.language || 'Rune', 16))}</text>
        <text x="${cx + cw - 16}" y="${cy + 112.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.gold}">INSCRIBED</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="RPG Quest Board">
  <defs><clipPath id="grim-q-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-q-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.gold}">QUEST BOARD</text>
    <text x="156" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">// CHAPTERS I — IV</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.ember}">ACTIVE CONTRACTS</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGrimoireAttributesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 44;
  const H = Math.max(180, 72 + genres.length * rowH + 18);
  const codes = ['INT', 'DEX', 'ARC', 'STR', 'WIS', 'LCK'];

  const rows = genres
    .map((g, i) => {
      const ry = 62 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 460));
      const color = i === 0 ? p.gold : i === 1 ? p.ember : i === 2 ? p.mana : p.gold;
      return `<g>
        <rect x="28" y="${ry}" width="804" height="36" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <rect x="38" y="${ry + 7}" width="44" height="22" rx="3" fill="${p.surfaceAlt}" stroke="${color}" stroke-width="1" />
        <text x="60" y="${ry + 21.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${color}">${codes[i % codes.length]}</text>

        <text x="98" y="${ry + 22.5}" font-family="${SERIF_STACK}" font-size="14" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="260" y="${ry + 12}" width="460" height="12" rx="2" fill="${p.barTrack}" stroke="${p.border}" stroke-width="0.9" />
        <rect x="261" y="${ry + 13}" width="${barW}" height="10" rx="1.5" fill="${color}" opacity="0.9" />
        <text x="814" y="${ry + 22.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="RPG Attributes Language Mastery">
  <defs><clipPath id="grim-at-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-at-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.gold}">ATTRIBUTE TREE</text>
    <text x="184" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">// LANGUAGE MASTERY</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkMuted}">RUNE AFFINITY</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateGrimoireChronicleSvg(config: MixtapeConfig): string {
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
      const hash = ((col * 19 + row * 23 + weekVal * 13) % 100) / 100;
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

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="RPG Campaign Chronicle">
  <defs><clipPath id="grim-ch-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-ch-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="42" fill="${p.surface}" />
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${p.gold}">CAMPAIGN CHRONICLE</text>
    <text x="218" y="26" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.inkSubtle}">// 26-WEEK RUNE LOG</text>
    <text x="832" y="26" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${p.ember}">BONFIRE LIT</text>

    ${cells.join('\n')}
    <text x="28" y="226" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${p.inkSubtle}">26 WEEKS OF EXPEDITIONS</text>

    <rect x="566" y="64" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">BONFIRE STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ember}">${config.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST QUEST</text>
    <text x="816" y="153" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.gold}">${config.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">XP EARNED</text>
    <text x="816" y="209" text-anchor="end" font-family="${MONO_STACK}" font-size="22" font-weight="800" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.5" />
</svg>`;
}

export function generateAllGrimoireSvgs(config: MixtapeConfig): GeneratedGrimoireBundle {
  return {
    'grimoire-hero.svg': generateGrimoireHeroSvg(config),
    'grimoire-sheet.svg': generateGrimoireSheetSvg(config),
    'grimoire-quests.svg': generateGrimoireQuestsSvg(config),
    'grimoire-attributes.svg': generateGrimoireAttributesSvg(config),
    'grimoire-chronicle.svg': generateGrimoireChronicleSvg(config),
  };
}
