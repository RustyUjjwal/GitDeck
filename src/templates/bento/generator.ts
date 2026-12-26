import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getInitials,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  SERIF_STACK,
  sanitizeSvgAvatarDataUri,
  sanitizeSvgColor,
  truncate,
  wrapAllLines,
  wrapTwoLines,
} from '../shared/svgUtils';
import { renderStackToolIcon } from '../squares/icons';
import { getBentoPalette } from './palette';

/**
 * 1. Signature Bento Profile & Scenic Banner Hero (bento-hero.svg)
 */
export function generateBentoHeroSvg(config: MixtapeConfig): string {
  const pal = getBentoPalette(config);
  const bioLines = wrapAllLines(config.bio || 'Building useful tools together in public.', 30);
  const extraBioH = Math.max(0, bioLines.length - 2) * 16;
  const width = 860;
  const height = 276 + extraBioH;
  const innerH = 240 + extraBioH;
  const pad = 2;

  const displayName = truncate(config.displayName || config.username || 'Developer', 22);
  const handle = `@${truncate(config.username || 'developer', 18)}`;
  const role = truncate(config.role || 'Software Engineer', 24);
  const loc = truncate(config.location || 'Earth', 24);
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayName, config.username);

  const avatarNode = safeUri
    ? `<defs><clipPath id="bnAvClip"><circle cx="72" cy="70" r="40" /></clipPath></defs>
       <image href="${escapeXml(safeUri)}" x="32" y="30" width="80" height="80" clip-path="url(#bnAvClip)" preserveAspectRatio="xMidYMid slice" />`
    : `<circle cx="72" cy="70" r="40" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.5" />
       <text x="72" y="81" text-anchor="middle" font-family="${SANS_STACK}" font-size="26" font-weight="800" fill="${pal.accent}">${escapeXml(
        initials
      )}</text>`;

  const tags = [
    { label: truncate(config.role || 'Developer', 13), color: pal.accentPurple },
    { label: 'Open Source', color: pal.accentGreen },
    { label: truncate(config.genres[0]?.name || 'Code', 12), color: pal.accent },
    { label: 'Building', color: pal.bannerAccent },
  ];

  let tagX = 282;
  const tagChips = tags
    .map((t) => {
      const w = Math.max(76, t.label.length * 6.8 + 26);
      const node = `<g transform="translate(${tagX}, 198)">
        <rect x="0" y="0" width="${w.toFixed(0)}" height="24" rx="12" fill="#0b1020" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1" />
        <circle cx="12" cy="12" r="3.5" fill="${t.color}" />
        <text x="21" y="15.5" font-family="${SANS_STACK}" font-size="11" font-weight="600" fill="#f8fafc">${escapeXml(
        t.label
      )}</text>
      </g>`;
      tagX += w + 8;
      return node;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    displayName
  )} Signature Profile">
  <defs>
    <linearGradient id="bnBannerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bannerTop}" />
      <stop offset="58%" stop-color="${pal.bannerBot}" />
      <stop offset="100%" stop-color="#c96b4b" />
    </linearGradient>
    <clipPath id="bnBannerClip">
      <rect x="262" y="18" width="580" height="${innerH}" rx="12" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />

  <!-- Left GitHub Profile Sidebar Card -->
  <rect x="18" y="18" width="230" height="${innerH}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  ${avatarNode}
  <circle cx="100" cy="100" r="8" fill="${pal.accentGreen}" stroke="${pal.surface}" stroke-width="2.5" />

  <text x="32" y="138" font-family="${SANS_STACK}" font-size="18" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
    truncate(displayName, 19)
  )}</text>
  <text x="32" y="156" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.inkMuted}">${escapeXml(handle)}</text>
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="32" y="${180 + idx * 16}" font-family="${SANS_STACK}" font-size="11.5" fill="${pal.inkBody}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <text x="32" y="${224 + extraBioH}" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">⌘ ${escapeXml(role)}</text>
  <text x="32" y="${242 + extraBioH}" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">⌖ ${escapeXml(loc)}</text>

  <!-- Right Scenic Signature Banner -->
  <g clip-path="url(#bnBannerClip)">
    <rect x="262" y="18" width="580" height="${innerH}" fill="url(#bnBannerGrad)" />
    <!-- Layered Twilight Horizon Mountains -->
    <g transform="translate(0, ${extraBioH})">
      <path d="M262 195 L355 138 L448 172 L560 112 L675 154 L765 118 L842 152 L842 258 L262 258 Z" fill="#1e1b4b" opacity="0.65" />
      <path d="M262 214 L385 170 L505 204 L625 148 L745 190 L842 162 L842 258 L262 258 Z" fill="#0f172a" opacity="0.78" />
      <path d="M775 258 L788 192 L802 258 M800 258 L818 168 L836 258" fill="#090d16" opacity="0.85" />
    </g>

    <!-- Handwritten / Italic Signature Display Name -->
    <text x="282" y="54" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="#cbd5e1">&lt;/&gt; Hey, I&apos;m</text>
    <text x="282" y="106" font-family="${SERIF_STACK}" font-style="italic" font-size="40" font-weight="700" fill="#ffffff">${escapeXml(
    truncate(displayName, 20)
  )}</text>
    <path d="M284 118 Q410 110 532 119" fill="none" stroke="${pal.bannerAccent}" stroke-width="2.2" stroke-linecap="round" opacity="0.85" />

    <text x="282" y="148" font-family="${MONO_STACK}" font-size="12" font-weight="600" letter-spacing="1.6" fill="#e2e8f0">BUILDING USEFUL THINGS TOGETHER.</text>
    <text x="282" y="172" font-family="${SANS_STACK}" font-size="12" fill="#cbd5e1">${escapeXml(
    truncate(`${role} · ${loc} · ${config.totalContributions.toLocaleString()} commits this year`, 64)
  )}</text>

    <g transform="translate(0, ${extraBioH})">
      ${tagChips}
    </g>
  </g>
  <rect x="262" y="18" width="580" height="${innerH}" rx="12" fill="none" stroke="${pal.border}" stroke-width="1" />
</svg>`;
}

/**
 * 2. Signature Bento KPI Row & Highlights Ribbon (bento-kpis.svg)
 */
export function generateBentoKpisSvg(config: MixtapeConfig): string {
  const pal = getBentoPalette(config);
  const bioLines = wrapAllLines(config.bio || 'Open source builds better software.', 98);
  const extraBioH = Math.max(0, bioLines.length - 1) * 16;
  const width = 860;
  const height = 186 + extraBioH;
  const pad = 2;

  const kpis = [
    { label: 'Followers', val: formatCompactCount(config.followers), color: pal.accentGreen },
    { label: 'Repositories', val: formatCompactCount(config.repoCount), color: pal.accentPurple },
    { label: 'Total Stars', val: formatCompactCount(config.totalStars), color: pal.accentOrange },
    { label: 'Contributions', val: formatCompactCount(config.totalContributions), color: pal.accent },
  ];

  const cardW = 198;
  const gap = 14;
  const kpiCards = kpis
    .map((k, idx) => {
      const x = 14 + idx * (cardW + gap);
      return `<g transform="translate(${x}, 14)">
        <rect x="0" y="0" width="${cardW}" height="74" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
        <circle cx="24" cy="30" r="9" fill="${k.color}" fill-opacity="0.16" />
        <circle cx="24" cy="30" r="4" fill="${k.color}" />
        <text x="42" y="34" font-family="${SANS_STACK}" font-size="21" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        k.val
      )}</text>
        <text x="42" y="54" font-family="${SANS_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${k.label}</text>
      </g>`;
    })
    .join('');

  const highlights = [
    { label: 'Open Source Builder', color: pal.accentGreen },
    { label: `${config.yearsActive} Yrs Coding`, color: pal.accentPurple },
    { label: `${config.pullRequests ?? 0} Pull Requests`, color: pal.accent },
    { label: `${config.longestStreak}d Best Streak`, color: pal.accentOrange },
  ];

  let hx = 30;
  const chipsY = 126 + extraBioH;
  const chips = highlights
    .map((h) => {
      const w = 188;
      const el = `<g transform="translate(${hx}, ${chipsY})">
        <rect x="0" y="0" width="${w}" height="24" rx="6" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <circle cx="13" cy="12" r="3.5" fill="${h.color}" />
        <text x="24" y="15.5" font-family="${SANS_STACK}" font-size="11" font-weight="600" fill="${pal.inkBody}">${escapeXml(
        h.label
      )}</text>
      </g>`;
      hx += w + 12;
      return el;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bento KPIs and Highlights">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />
  ${kpiCards}

  <!-- Highlights & Quote Bento -->
  <rect x="14" y="98" width="${width - 28}" height="${74 + extraBioH}" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  <text x="30" y="118" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${pal.inkPrimary}">✦ Highlights</text>
  ${bioLines
    .map((line, idx) => {
      const quoted =
        bioLines.length === 1
          ? `“${line}”`
          : idx === 0
            ? `“${line}`
            : idx === bioLines.length - 1
              ? `${line}”`
              : line;
      return `<text x="${width - 30}" y="${118 + idx * 16}" text-anchor="end" font-family="${SERIF_STACK}" font-style="italic" font-size="11.5" fill="${pal.inkMuted}">${escapeXml(
        quoted
      )}</text>`;
    })
    .join('\n  ')}
  ${chips}
</svg>`;
}

/**
 * 3. Signature Bento Featured Projects (bento-projects.svg)
 */
export function generateBentoProjectsSvg(config: MixtapeConfig): string {
  const pal = getBentoPalette(config);
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const width = 860;
  const pad = 2;
  const headerH = 52;
  const cardH = 122;
  const gap = 14;
  const cardW = (width - 44 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + 20;

  const cards = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 22 + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const accent = sanitizeSvgColor(track.languageColor, pal.accent);
      const [d1, d2] = wrapTwoLines(track.description || 'Active open-source project', 38);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
        <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.1" />
        <rect x="16" y="18" width="28" height="28" rx="7" fill="${escapeXml(accent)}" fill-opacity="0.18" />
        <circle cx="30" cy="32" r="5" fill="${escapeXml(accent)}" />

        <text x="54" y="34" font-family="${SANS_STACK}" font-size="15" font-weight="800" fill="${pal.accent}">${escapeXml(
        truncate(track.name, 22)
      )}</text>

        <rect x="${(cardW - 64).toFixed(1)}" y="19" width="48" height="20" rx="10" fill="${pal.pillBg}" stroke="${pal.pillBorder}" stroke-width="1" />
        <text x="${(cardW - 40).toFixed(1)}" y="32.5" text-anchor="middle" font-family="${SANS_STACK}" font-size="10" font-weight="700" fill="${pal.accent}">Public</text>

        <text x="16" y="68" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d1)}</text>
        ${d2 ? `<text x="16" y="86" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d2)}</text>` : ''}

        <circle cx="22" cy="105" r="4" fill="${escapeXml(accent)}" />
        <text x="32" y="108.5" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 16)
      )}</text>
        <text x="${(cardW - 16).toFixed(1)}" y="108.5" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.accentOrange}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bento Featured Projects">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="22" y="34" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${pal.inkPrimary}">Featured Repositories</text>
  <text x="${width - 22}" y="34" text-anchor="end" font-family="${SANS_STACK}" font-size="11.5" font-weight="600" fill="${pal.accent}">View all →</text>
  ${cards}
</svg>`;
}

/**
 * 4. Signature Bento Split Stack & Top Languages (bento-stack.svg)
 */
export function generateBentoStackSvg(config: MixtapeConfig): string {
  const pal = getBentoPalette(config);
  const genres = config.genres.slice(0, 8);
  const width = 860;
  const height = 228;
  const pad = 2;

  // Left Bento: 4x2 Icon Tiles
  const tiles = genres
    .map((g, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const tx = 28 + col * 98;
      const ty = 64 + row * 72;
      const color = sanitizeSvgColor(g.color, pal.accent);
      return `<g transform="translate(${tx}, ${ty})">
        <rect x="0" y="0" width="88" height="62" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        ${renderStackToolIcon(g.name, 33, 10, 22, pal.inkPrimary, color)}
        <text x="44" y="51" text-anchor="middle" font-family="${SANS_STACK}" font-size="10.5" font-weight="700" fill="${pal.inkBody}">${escapeXml(
        truncate(g.name, 10)
      )}</text>
      </g>`;
    })
    .join('');

  // Right Bento: Top 5 Languages Bar Chart
  const topLangs = genres.slice(0, 5);
  const barX = 562;
  const barW = 220;
  const langRows = topLangs
    .map((g, idx) => {
      const y = 76 + idx * 29;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(8, Math.round((pct / 100) * barW));
      const color = sanitizeSvgColor(g.color, pal.accent);
      return `<g>
        <circle cx="464" cy="${y - 4.5}" r="4.5" fill="${escapeXml(color)}" />
        <text x="476" y="${y}" font-family="${SANS_STACK}" font-size="12" font-weight="600" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 11)
      )}</text>
        <rect x="${barX}" y="${y - 9}" width="${barW}" height="8" rx="4" fill="${pal.barTrack}" />
        <rect x="${barX}" y="${y - 9}" width="${fillW}" height="8" rx="4" fill="${escapeXml(color)}" />
        <text x="826" y="${y}" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.inkMuted}">${pct}%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bento Tech Stack and Top Languages">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />

  <!-- Left Bento Panel -->
  <rect x="14" y="14" width="414" height="${height - 28}" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  <text x="30" y="42" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${pal.accent}">&lt;/&gt; <tspan font-family="${SANS_STACK}" font-size="15" fill="${pal.inkPrimary}">Tech Stack</tspan></text>
  ${tiles}

  <!-- Right Bento Panel -->
  <rect x="442" y="14" width="404" height="${height - 28}" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  <text x="458" y="42" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${pal.accentGreen}">&lt;/&gt; <tspan font-family="${SANS_STACK}" font-size="15" fill="${pal.inkPrimary}">Top Languages</tspan></text>
  ${langRows}
</svg>`;
}

/**
 * 5. Signature Bento Contribution Activity (bento-activity.svg)
 */
export function generateBentoActivitySvg(config: MixtapeConfig): string {
  const pal = getBentoPalette(config);
  const width = 860;
  const height = 228;
  const pad = 2;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 15.5;
  const cellGap = 4;
  const gridStartX = 28;
  const gridStartY = 64;

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-bento-${col}-${row}`);
      const jitter = (seed % 100) / 100;
      let level = 0;
      if (weekVal > 0) {
        const score = norm * 0.75 + jitter * 0.45;
        if (score > 0.96) level = 4;
        else if (score > 0.72) level = 3;
        else if (score > 0.45) level = 2;
        else if (score > 0.2) level = 1;
      }
      const cx = gridStartX + col * (cellSize + cellGap);
      const cy = gridStartY + row * (cellSize + cellGap);
      const cls = config.animateReels && level === 4 ? ' class="bn-cell"' : '';
      cells.push(
        `<rect${cls} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3" fill="${pal.heatPalette[level]}" />`
      );
    }
  }

  const statRows = [
    { label: 'CURRENT STREAK', val: `${config.currentStreak} days`, color: pal.accentGreen },
    { label: 'LONGEST STREAK', val: `${config.longestStreak} days`, color: pal.accent },
    { label: 'TOTAL COMMITS', val: config.totalContributions.toLocaleString(), color: pal.inkPrimary },
  ];

  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 46;
      return `<g>
        <rect x="572" y="${ry}" width="260" height="38" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <text x="586" y="${ry + 23}" font-family="${SANS_STACK}" font-size="11" font-weight="600" fill="${pal.inkMuted}">${item.label}</text>
        <text x="818" y="${ry + 24}" text-anchor="end" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${item.color}">${escapeXml(
        item.val
      )}</text>
      </g>`;
    })
    .join('');

  const legend = pal.heatPalette
    .map((c, idx) => `<rect x="${734 + idx * 13}" y="29" width="10" height="10" rx="2.5" fill="${c}" />`)
    .join('');

  const animCss = config.animateReels
    ? `<style>@keyframes bnCell { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } } .bn-cell { animation: bnCell 2.8s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bento Contribution Activity">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="28" y="36" font-family="${SANS_STACK}" font-size="15" font-weight="800" fill="${pal.inkPrimary}">Contribution Activity</text>
  <text x="28" y="52" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">${config.totalContributions.toLocaleString()} contributions in the last year</text>
  <text x="726" y="37.5" text-anchor="end" font-family="${SANS_STACK}" font-size="10" fill="${pal.inkMuted}">Less</text>
  ${legend}
  <text x="832" y="37.5" text-anchor="end" font-family="${SANS_STACK}" font-size="10" fill="${pal.inkMuted}">More</text>
  ${cells.join('\n  ')}
  ${statsSvg}
</svg>`;
}

export interface GeneratedBentoBundle {
  'bento-hero.svg': string;
  'bento-kpis.svg': string;
  'bento-projects.svg': string;
  'bento-stack.svg': string;
  'bento-activity.svg': string;
}

export function generateAllBentoSvgs(config: MixtapeConfig): GeneratedBentoBundle {
  return {
    'bento-hero.svg': generateBentoHeroSvg(config),
    'bento-kpis.svg': generateBentoKpisSvg(config),
    'bento-projects.svg': generateBentoProjectsSvg(config),
    'bento-stack.svg': generateBentoStackSvg(config),
    'bento-activity.svg': generateBentoActivitySvg(config),
  };
}
