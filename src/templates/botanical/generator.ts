import { MixtapeConfig, TrackItem } from '../../types/studio';
import { escapeXml, truncate } from '../shared/svgUtils';

const SERIF_STACK = "'Georgia', 'Times New Roman', serif";
const SANS_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

interface BotanicalPalette {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  leaf: string;
  leafSoft: string;
  ochre: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  barTrack: string;
  heat: [string, string, string, string, string];
}

function getPalette(config: MixtapeConfig): BotanicalPalette {
  if (config.botanicalStyleId === 'night-conservatory') {
    return {
      isDark: true,
      bg: '#101915',
      surface: '#16231d',
      surfaceAlt: '#1d2f27',
      border: '#2d463a',
      leaf: '#6ea87e',
      leafSoft: '#457554',
      ochre: '#d19854',
      ink: '#ebe6da',
      inkMuted: '#a2b0a6',
      inkSubtle: '#708276',
      barTrack: '#1f3129',
      heat: ['#1a2922', '#294737', '#3f6e53', '#6ea87e', '#d19854'],
    };
  }
  return {
    isDark: false,
    bg: '#f4efe3',
    surface: '#faf6ec',
    surfaceAlt: '#eae3d2',
    border: '#d3cab7',
    leaf: '#497354',
    leafSoft: '#7fa185',
    ochre: '#b37a3a',
    ink: '#1d2821',
    inkMuted: '#4c5950',
    inkSubtle: '#7a857c',
    barTrack: '#e4ddcc',
    heat: ['#e8e1d1', '#c6d8c8', '#8eb496', '#497354', '#b37a3a'],
  };
}

function getInitials(name: string, username: string): string {
  const parts = (name || username || 'BT').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || 'BT').slice(0, 2).toUpperCase();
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

function renderSpecimenGlyph(index: number, x: number, y: number, p: BotanicalPalette): string {
  const cx = x + 13;
  const cy = y + 13;
  const k = index % 4;
  if (k === 0) {
    // Pressed botanical leaf
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.leaf}" stroke-width="1.2" />
      <path d="M ${cx - 5},${cy + 5} Q ${cx - 5},${cy - 4} ${cx + 5},${cy - 5} Q ${cx + 4},${cy + 5} ${cx - 5},${cy + 5} Z" fill="${p.leaf}" opacity="0.88" />
      <line x1="${cx - 5}" y1="${cy + 5}" x2="${cx + 4}" y2="${cy - 4}" stroke="${p.surfaceAlt}" stroke-width="1" />
    </g>`;
  }
  if (k === 1) {
    // Fern frond
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.ochre}" stroke-width="1.2" />
      <line x1="${cx}" y1="${cy + 6}" x2="${cx}" y2="${cy - 6}" stroke="${p.leaf}" stroke-width="1.3" />
      <line x1="${cx}" y1="${cy + 2}" x2="${cx - 5}" y2="${cy}" stroke="${p.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy + 2}" x2="${cx + 5}" y2="${cy}" stroke="${p.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy - 2}" x2="${cx - 4}" y2="${cy - 4}" stroke="${p.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy - 2}" x2="${cx + 4}" y2="${cy - 4}" stroke="${p.leaf}" stroke-width="1.3" stroke-linecap="round" />
    </g>`;
  }
  if (k === 2) {
    // 4-petal botanical blossom
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.leaf}" stroke-width="1.2" />
      <circle cx="${cx}" cy="${cy - 3.6}" r="2.6" fill="${p.ochre}" opacity="0.9" />
      <circle cx="${cx}" cy="${cy + 3.6}" r="2.6" fill="${p.ochre}" opacity="0.9" />
      <circle cx="${cx - 3.6}" cy="${cy}" r="2.6" fill="${p.ochre}" opacity="0.9" />
      <circle cx="${cx + 3.6}" cy="${cy}" r="2.6" fill="${p.ochre}" opacity="0.9" />
      <circle cx="${cx}" cy="${cy}" r="1.8" fill="${p.surfaceAlt}" />
    </g>`;
  }
  // Seed pod / acorn
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${p.surfaceAlt}" stroke="${p.ochre}" stroke-width="1.2" />
    <ellipse cx="${cx}" cy="${cy + 1}" rx="4.4" ry="5.5" fill="${p.leaf}" opacity="0.88" />
    <path d="M ${cx - 5.2},${cy - 2} Q ${cx},${cy - 7} ${cx + 5.2},${cy - 2} Z" fill="${p.ochre}" />
  </g>`;
}

export function generateBotanicalHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 376;
  const displayName = config.displayName.trim() || config.username.trim() || 'Naturalist';
  const username = config.username.trim() || 'botanist';
  const role = config.role.trim() || 'Systems Naturalist';
  const location = (config.location.trim() || 'HERBARIUM').toUpperCase();
  const bioLines = wrapLines(
    config.bio.trim() || 'Cultivating resilient software ecosystems and field-tested open source.',
    44,
    2
  );
  const initials = getInitials(config.displayName, config.username);

  const animCss = config.animateReels
    ? `<style>
    @keyframes sporeFloat {
      0%, 100% { transform: translateY(0px); opacity: 0.45; }
      50% { transform: translateY(-9px); opacity: 0.9; }
    }
    .bot-spore-a { animation: sporeFloat 5.2s ease-in-out infinite; }
    .bot-spore-b { animation: sporeFloat 6.8s ease-in-out infinite 1.2s; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Botanical Journal">
  <defs>
    <clipPath id="bt-hero-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="bt-hero-av"><circle cx="78" cy="126" r="34" /></clipPath>
    <clipPath id="bt-plate"><rect x="524" y="42" width="302" height="292" rx="8" /></clipPath>
  </defs>
  ${animCss}
  <g clip-path="url(#bt-hero-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="6" fill="none" stroke="${p.border}" stroke-width="1.1" />

    <!-- Left Herbarium Cover Copy -->
    <text x="42" y="54" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="2" fill="${p.leaf}">HERBARIUM ARCHIVE · ${escapeXml(location)}</text>
    <line x1="42" y1="66" x2="492" y2="66" stroke="${p.border}" stroke-width="1" />

    <g clip-path="url(#bt-hero-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="44" y="92" width="68" height="68" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="44" y="92" width="68" height="68" fill="${p.surfaceAlt}" />
             <text x="78" y="135" text-anchor="middle" font-family="${SERIF_STACK}" font-size="22" font-weight="700" fill="${p.leaf}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="78" cy="126" r="34" fill="none" stroke="${p.leaf}" stroke-width="1.4" />

    <text x="128" y="114" font-family="${SERIF_STACK}" font-style="italic" font-size="12" fill="${p.ochre}">${escapeXml(truncate(role, 34))}</text>
    <text x="128" y="148" font-family="${SERIF_STACK}" font-size="${displayName.length > 15 ? 28 : 34}" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 21))}</text>
    <text x="128" y="168" font-family="${MONO_STACK}" font-size="11" fill="${p.inkMuted}">@${escapeXml(username)}</text>

    <text x="42" y="210" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[0] || '')}</text>
    ${bioLines[1] ? `<text x="42" y="230" font-family="${SANS_STACK}" font-size="13" fill="${p.inkMuted}">${escapeXml(bioLines[1])}</text>` : ''}

    <!-- Archival Specimen Ledger Strip -->
    <rect x="42" y="264" width="450" height="70" rx="7" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="60" y="288" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">SPECIMENS</text>
    <text x="60" y="318" font-family="${SERIF_STACK}" font-size="22" font-weight="700" fill="${p.ink}">${config.repoCount.toLocaleString()}</text>

    <line x1="190" y1="276" x2="190" y2="322" stroke="${p.border}" stroke-width="1" />
    <text x="208" y="288" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">STARS ★</text>
    <text x="208" y="318" font-family="${SERIF_STACK}" font-size="22" font-weight="700" fill="${p.ochre}">${config.totalStars.toLocaleString()}</text>

    <line x1="332" y1="276" x2="332" y2="322" stroke="${p.border}" stroke-width="1" />
    <text x="350" y="288" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${p.inkSubtle}">ANNUAL GROWTH</text>
    <text x="350" y="318" font-family="${SERIF_STACK}" font-size="22" font-weight="700" fill="${p.leaf}">${config.totalContributions.toLocaleString()}</text>

    <!-- Right Pressed Herbarium Specimen Plate -->
    <g clip-path="url(#bt-plate)">
      <rect x="524" y="42" width="302" height="292" fill="${p.surface}" />
      <!-- Tape mounting strips -->
      <rect x="652" y="286" width="46" height="10" rx="1" fill="${p.surfaceAlt}" stroke="${p.border}" stroke-width="0.8" transform="rotate(-12 675 291)" />
      <!-- Main botanical branch -->
      <path d="M 676,304 C 668,244 684,186 672,90" fill="none" stroke="${p.leaf}" stroke-width="2.4" stroke-linecap="round" />
      <!-- Symmetrical pressed leaves -->
      <path d="M 674,244 C 638,238 614,218 608,196 C 634,196 660,214 674,244 Z" fill="${p.leaf}" opacity="0.82" />
      <path d="M 676,226 C 712,220 738,200 744,176 C 716,178 690,196 676,226 Z" fill="${p.leafSoft}" opacity="0.85" />
      <path d="M 674,184 C 638,176 616,154 612,130 C 638,134 662,154 674,184 Z" fill="${p.leafSoft}" opacity="0.85" />
      <path d="M 674,162 C 708,154 732,132 736,110 C 710,114 686,134 674,162 Z" fill="${p.leaf}" opacity="0.85" />
      <path d="M 672,118 C 654,104 652,82 672,66 C 692,82 690,104 672,118 Z" fill="${p.ochre}" opacity="0.88" />
      <!-- Delicate leaf center veins -->
      <line x1="674" y1="242" x2="620" y2="204" stroke="${p.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="676" y1="224" x2="732" y2="184" stroke="${p.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="674" y1="182" x2="624" y2="140" stroke="${p.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="674" y1="160" x2="724" y2="120" stroke="${p.surface}" stroke-width="0.9" opacity="0.7" />
      <!-- Floating pollen specks -->
      <circle class="bot-spore-a" cx="584" cy="112" r="2.2" fill="${p.ochre}" />
      <circle class="bot-spore-b" cx="764" cy="146" r="1.8" fill="${p.leaf}" />
      <circle class="bot-spore-a" cx="596" cy="248" r="1.6" fill="${p.leafSoft}" />
      <circle class="bot-spore-b" cx="758" cy="244" r="2.1" fill="${p.ochre}" />
      <!-- Taxonomic label footer inside plate -->
      <line x1="544" y1="308" x2="806" y2="308" stroke="${p.border}" stroke-width="0.8" />
      <text x="675" y="324" text-anchor="middle" font-family="${SERIF_STACK}" font-style="italic" font-size="10.5" fill="${p.inkMuted}">Flora GitHubensis · Plate ${config.yearsActive}</text>
    </g>
    <rect x="524" y="42" width="302" height="292" rx="8" fill="none" stroke="${p.border}" stroke-width="1.15" />
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateBotanicalNotesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const W = 860;
  const H = 200;
  const displayName = config.displayName.trim() || config.username.trim() || 'Naturalist';
  const bio = truncate(
    config.bio.trim() || 'Field observations in software craft and maintainable tooling.',
    88
  );
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'SPECIMENS', value: config.repoCount.toLocaleString(), color: p.ink },
    { label: 'STARS ★', value: config.totalStars.toLocaleString(), color: p.ochre },
    { label: 'ENTRIES', value: config.totalContributions.toLocaleString(), color: p.leaf },
    { label: 'FELLOWS', value: config.followers.toLocaleString(), color: p.ink },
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

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} Field Notes">
  <defs>
    <clipPath id="bt-nt-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath>
    <clipPath id="bt-nt-av"><circle cx="88" cy="118" r="50" /></clipPath>
  </defs>
  <g clip-path="url(#bt-nt-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.leaf}">FIELD JOURNAL · NATURALIST</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">@${escapeXml(config.username || 'botanist')} · ${escapeXml(config.location || 'Herbarium')}</text>

    <g clip-path="url(#bt-nt-av)">
      ${
        config.avatarDataUri
          ? `<image href="${escapeXml(config.avatarDataUri)}" x="38" y="68" width="100" height="100" preserveAspectRatio="xMidYMid slice" />`
          : `<rect x="38" y="68" width="100" height="100" fill="${p.surfaceAlt}" />
             <text x="88" y="128" text-anchor="middle" font-family="${SERIF_STACK}" font-size="28" font-weight="700" fill="${p.leaf}">${escapeXml(initials)}</text>`
      }
    </g>
    <circle cx="88" cy="118" r="50" fill="none" stroke="${p.leaf}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${SERIF_STACK}" font-size="26" font-weight="700" fill="${p.ink}">${escapeXml(truncate(displayName, 26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${SERIF_STACK}" font-style="italic" font-size="12" fill="${p.ochre}">${escapeXml(config.role || 'Naturalist')}</text>
    <text x="166" y="106" font-family="${SANS_STACK}" font-size="12.5" fill="${p.inkMuted}">${escapeXml(bio)}</text>
    ${tiles}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateBotanicalSpecimensSvg(config: MixtapeConfig): string {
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
      const desc = wrapLines(track.description || 'Catalogued botanical software specimen.', 46, 2);

      return `<g>
        <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1.1" />
        ${renderSpecimenGlyph(i, cx + 14, cy + 12, p)}
        <text x="${cx + 48}" y="${cy + 25}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${p.leaf}">FIG. 0${i + 1} · SPECIMEN</text>
        <text x="${cx + cw - 16}" y="${cy + 25}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${p.ochre}">★ ${track.stars.toLocaleString()}</text>
        <line x1="${cx + 14}" y1="${cy + 44}" x2="${cx + cw - 16}" y2="${cy + 44}" stroke="${p.border}" stroke-width="0.9" />

        <text x="${cx + 14}" y="${cy + 65}" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.ink}">${escapeXml(truncate(track.name, 28))}</text>
        <text x="${cx + 14}" y="${cy + 83}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[0] || '')}</text>
        ${desc[1] ? `<text x="${cx + 14}" y="${cy + 98}" font-family="${SANS_STACK}" font-size="11.5" fill="${p.inkMuted}">${escapeXml(desc[1])}</text>` : ''}

        <text x="${cx + 14}" y="${cy + 114}" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${p.leaf}">${escapeXml(truncate(track.language || 'FLORA', 16).toUpperCase())}</text>
        <text x="${cx + cw - 16}" y="${cy + 114}" text-anchor="end" font-family="${SERIF_STACK}" font-style="italic" font-size="10" fill="${p.inkSubtle}">pressed</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pressed Botanical Specimens">
  <defs><clipPath id="bt-sp-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-sp-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.leaf}">PRESSED SPECIMENS · FIG. 01 — 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">CATALOGUED WORKS</text>
    ${cards}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateBotanicalFloraSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 42;
  const H = Math.max(176, 66 + genres.length * rowH + 18);
  const tones = [p.leaf, p.ochre, p.leafSoft, '#6d8b74', '#a07d4f', '#5a7a6d'];

  const rows = genres
    .map((g, i) => {
      const ry = 56 + i * rowH;
      const barW = Math.max(14, Math.round((g.percent / 100) * 510));
      const color = tones[i % tones.length];
      return `<g>
        <rect x="28" y="${ry}" width="804" height="34" rx="6" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
        <circle cx="48" cy="${ry + 17}" r="5" fill="${color}" />
        <text x="66" y="${ry + 21.5}" font-family="${SERIF_STACK}" font-size="13.5" font-weight="700" fill="${p.ink}">${escapeXml(truncate(g.name, 16))}</text>
        <rect x="228" y="${ry + 12}" width="510" height="10" rx="5" fill="${p.barTrack}" />
        <rect x="228" y="${ry + 12}" width="${barW}" height="10" rx="5" fill="${color}" opacity="0.9" />
        <text x="816" y="${ry + 21.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${p.ink}">${g.percent}%</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Flora Taxonomy Languages">
  <defs><clipPath id="bt-fl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-fl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.leaf}">FLORA TAXONOMY · LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">SPECIES RATIO</text>
    ${rows}
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateBotanicalBloomSvg(config: MixtapeConfig): string {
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
      const wave = ((col * 4 + row * 7) % 9) / 9;
      const level = norm <= 0.01 ? 0 : Math.min(4, Math.max(1, Math.round(norm * 3.5 + wave * 0.85)));
      const x = 32 + col * 20;
      const y = 70 + row * 18;
      cells.push(`<rect x="${x}" y="${y}" width="14" height="14" rx="4" fill="${p.heat[level]}" />`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Seasonal Bloom 26 Weeks">
  <defs><clipPath id="bt-bl-outer"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-bl-outer)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="${p.bg}" />
    <rect x="0" y="0" width="${W}" height="38" fill="${p.surface}" />
    <line x1="0" y1="38" x2="${W}" y2="38" stroke="${p.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${p.leaf}">SEASONAL BLOOM · 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${p.inkMuted}">GROWTH LOG</text>

    ${cells.join('')}

    <rect x="576" y="62" width="256" height="140" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">GROWING STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.leaf}">${config.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">LONGEST BLOOM</text>
    <text x="812" y="132" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.ochre}">${config.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${p.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${p.inkSubtle}">ENTRIES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${SERIF_STACK}" font-size="18" font-weight="700" fill="${p.ink}">${config.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.4" />
</svg>`;
}

export function generateAllBotanicalSvgs(config: MixtapeConfig): Record<string, string> {
  return {
    'botanical-hero.svg': generateBotanicalHeroSvg(config),
    'botanical-notes.svg': generateBotanicalNotesSvg(config),
    'botanical-specimens.svg': generateBotanicalSpecimensSvg(config),
    'botanical-flora.svg': generateBotanicalFloraSvg(config),
    'botanical-bloom.svg': generateBotanicalBloomSvg(config),
  };
}
