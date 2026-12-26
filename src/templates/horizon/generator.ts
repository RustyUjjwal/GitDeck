import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getLangShortBadge,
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
import { getHorizonPalette } from './palette';

/**
 * 1. Cinematic Horizon Scenic Hero (horizon-hero.svg)
 */
export function generateHorizonHeroSvg(config: MixtapeConfig): string {
  const pal = getHorizonPalette(config);
  const bioLines = wrapAllLines(
    config.bio || 'I love building open-source tools and crafting clean interfaces.',
    44
  );
  const extraBioH = Math.max(0, bioLines.length - 2) * 22;
  const width = 860;
  const height = 384 + extraBioH;
  const pad = 2;

  const fullName = truncate(config.displayName || config.username || 'Developer', 22).toUpperCase();
  const spaceIdx = fullName.indexOf(' ');
  const firstWord = spaceIdx > 0 ? fullName.slice(0, spaceIdx) : fullName;
  const secondWord = spaceIdx > 0 ? fullName.slice(spaceIdx + 1) : '';
  const roleLine = truncate(config.role || 'Full Stack Developer', 36).toUpperCase();

  // Night stars in upper sky
  const stars: string[] = [];
  for (let i = 0; i < 42; i++) {
    const h = hashSeed(`${config.username}-horstar-${i}`);
    const sx = 240 + (h % 590);
    const sy = 16 + ((h >> 7) % 130);
    const r = (0.6 + ((h >> 14) % 8) * 0.12).toFixed(2);
    const op = (0.25 + ((h >> 18) % 60) / 100).toFixed(2);
    const cls = config.animateReels && i % 6 === 0 ? ' class="hz-twinkle"' : '';
    stars.push(`<circle${cls} cx="${sx}" cy="${sy}" r="${r}" fill="#ffffff" opacity="${op}" />`);
  }

  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const avatarOverlay = safeUri
    ? `<defs><clipPath id="hzAvClip"><circle cx="56" cy="52" r="22" /></clipPath></defs>
       <circle cx="56" cy="52" r="24" fill="none" stroke="${pal.glowSun}" stroke-opacity="0.7" stroke-width="1.5" />
       <image href="${escapeXml(safeUri)}" x="34" y="30" width="44" height="44" clip-path="url(#hzAvClip)" preserveAspectRatio="xMidYMid slice" />`
    : '';

  const textOffsetX = safeUri ? 92 : 36;

  // Bottom quick badges
  const chipLabels = [
    truncate(config.location || 'Worldwide', 16),
    `${formatCompactCount(config.followers)} Followers`,
    `${formatCompactCount(config.repoCount)} Repos`,
    `${formatCompactCount(config.totalStars)} Stars`,
  ];
  let chipX = 36;
  const chipsSvg = chipLabels
    .map((lbl, idx) => {
      const w = Math.max(78, lbl.length * 6.8 + 22);
      const col = idx === 0 ? pal.accent : idx === 1 ? '#34d399' : idx === 2 ? pal.accentSecondary : pal.glowSun;
      const el = `<g transform="translate(${chipX}, 318)">
        <rect x="0" y="0" width="${w.toFixed(0)}" height="28" rx="6" fill="#090d1a" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1" />
        <circle cx="12" cy="14" r="3.2" fill="${col}" />
        <text x="21" y="18" font-family="${SANS_STACK}" font-size="11" font-weight="600" fill="#f8fafc">${escapeXml(
        lbl
      )}</text>
      </g>`;
      chipX += w + 8;
      return el;
    })
    .join('');

  const animCss = config.animateReels
    ? `<style>
    @keyframes hzTwinkle {
      0%, 100% { opacity: 0.25; }
      50% { opacity: 0.9; }
    }
    @keyframes hzGlow {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .hz-twinkle { animation: hzTwinkle 3.4s ease-in-out infinite; }
    .hz-glow { animation: hzGlow 3s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Cinematic Horizon">
  <defs>
    <linearGradient id="hzSkyGrad" x1="0%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="${pal.skyTop}" />
      <stop offset="56%" stop-color="${pal.skyMid}" />
      <stop offset="100%" stop-color="${pal.skyHorizon}" />
    </linearGradient>
    <radialGradient id="hzSunGlow" cx="68%" cy="62%" r="42%">
      <stop offset="0%" stop-color="${pal.glowSun}" stop-opacity="0.65" />
      <stop offset="45%" stop-color="${pal.skyHorizon}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${pal.skyMid}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="hzLakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${pal.lakeTop}" />
      <stop offset="100%" stop-color="${pal.lakeBot}" />
    </linearGradient>
    <linearGradient id="hzTextScrim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#070a18" stop-opacity="0.82" />
      <stop offset="52%" stop-color="#070a18" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#070a18" stop-opacity="0" />
    </linearGradient>
    <clipPath id="hzClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#hzClip)">
    <!-- Sky + Sunrise/Sunset Glow -->
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#hzSkyGrad)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#hzSunGlow)" />
    ${stars.join('\n    ')}

    <!-- Crescent Moon -->
    <circle cx="722" cy="72" r="16" fill="#fef3c7" opacity="0.92" />
    <circle cx="728" cy="68" r="14" fill="${pal.skyMid}" />

    <!-- Far Mountain Silhouette & Landscape -->
    <g transform="translate(0, ${extraBioH})">
      <path d="M0 245 L120 198 L245 224 L390 156 L515 196 L640 132 L765 184 L860 152 L860 270 L0 270 Z" fill="${pal.mountainFar}" opacity="0.85" />
      <!-- Mid Ridge -->
      <path d="M0 264 L190 218 L340 242 L485 182 L615 222 L755 196 L860 228 L860 278 L0 278 Z" fill="${pal.mountainMid}" />
      <!-- Lake Reflection -->
      <rect x="0" y="256" width="${width}" height="130" fill="url(#hzLakeGrad)" />
      <line x1="420" y1="266" x2="720" y2="266" stroke="${pal.glowSun}" stroke-opacity="0.4" stroke-width="2" />
      <line x1="470" y1="278" x2="660" y2="278" stroke="${pal.skyHorizon}" stroke-opacity="0.35" stroke-width="1.5" />
      <line x1="510" y1="292" x2="625" y2="292" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.2" />

      <!-- Foreground Pine Silhouette & Cliff Rock -->
      <path d="M475 384 L515 330 L640 318 L730 342 L860 320 L860 384 Z" fill="${pal.silhouette}" />
      <path d="M770 324 L785 256 L800 324 M805 322 L824 226 L844 322 M834 324 L852 248 L868 324" fill="${pal.silhouette}" />
      <path d="M268 258 L280 186 L292 258 M290 258 L306 160 L322 258 M316 258 L328 198 L340 258" fill="${pal.mountainNear}" opacity="0.82" />

      <!-- Coder Silhouette with Glowing Laptop overlooking Horizon -->
      <g transform="translate(558, 240)">
        <ellipse cx="44" cy="84" rx="34" ry="12" fill="${pal.silhouette}" />
        <path d="M24 84 C20 62, 26 42, 42 40 C58 38, 66 56, 62 84 Z" fill="${pal.silhouette}" />
        <circle cx="43" cy="26" r="14" fill="${pal.silhouette}" />
        <!-- Open Laptop -->
        <polygon points="48,54 78,44 82,66 50,70" fill="#1e293b" stroke="#93c5fd" stroke-width="1.2" />
        <rect x="46" y="69" width="38" height="4" rx="2" fill="#0f172a" />
        <circle class="hz-glow" cx="65" cy="56" r="3.5" fill="#93c5fd" />
      </g>
    </g>

    <!-- Contrast gradient behind left typography -->
    <rect x="0" y="0" width="540" height="${height}" fill="url(#hzTextScrim)" />

    ${avatarOverlay}

    <!-- Hero Typography -->
    <text x="${textOffsetX}" y="58" font-family="${SERIF_STACK}" font-style="italic" font-size="22" font-weight="600" fill="${pal.glowSun}">Hey, I&apos;m</text>
    <text x="36" y="120" font-family="${SANS_STACK}" font-size="38" font-weight="900" letter-spacing="1.2" fill="#ffffff">${escapeXml(
    firstWord
  )}${secondWord ? ` <tspan fill="#7dd3fc">${escapeXml(secondWord)}</tspan>` : ''}</text>

    <text x="36" y="148" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="2.8" fill="#cbd5e1">${escapeXml(
    roleLine
  )}</text>

    ${bioLines
      .map(
        (line, idx) =>
          `<text x="36" y="${198 + idx * 22}" font-family="${SERIF_STACK}" font-style="italic" font-size="15.5" fill="#e2e8f0">${escapeXml(
            line
          )}</text>`
      )
      .join('\n    ')}

    <g transform="translate(0, ${extraBioH})">
      ${chipsSvg}

      <!-- Corner Motto -->
      <text x="828" y="314" text-anchor="end" font-family="${SERIF_STACK}" font-style="italic" font-size="13" fill="#e2e8f0" opacity="0.9">Code · Explore</text>
      <text x="828" y="334" text-anchor="end" font-family="${SERIF_STACK}" font-style="italic" font-size="13" fill="${pal.glowSun}" opacity="0.95">Build · Repeat</text>
    </g>
  </g>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="none" stroke="${pal.border}" stroke-width="1.4" />
</svg>`;
}

/**
 * 2. Horizon Narrative & 4 KPI Cards (horizon-story.svg)
 */
export function generateHorizonStorySvg(config: MixtapeConfig): string {
  const pal = getHorizonPalette(config);
  const width = 860;
  const height = 104;
  const pad = 2;

  const kpis = [
    { label: 'Followers', val: formatCompactCount(config.followers), accent: '#34d399' },
    { label: 'Repositories', val: formatCompactCount(config.repoCount), accent: '#a855f7' },
    { label: 'Total Stars', val: formatCompactCount(config.totalStars), accent: '#f97316' },
    { label: 'Contributions', val: formatCompactCount(config.totalContributions), accent: pal.accent },
  ];

  const cardW = 198;
  const gap = 14;

  const cards = kpis
    .map((k, idx) => {
      const x = 14 + idx * (cardW + gap);
      return `<g transform="translate(${x}, 14)">
        <rect x="0" y="0" width="${cardW}" height="76" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
        <circle cx="24" cy="30" r="8" fill="${k.accent}" fill-opacity="0.18" />
        <circle cx="24" cy="30" r="3.8" fill="${k.accent}" />
        <text x="42" y="35" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        k.val
      )}</text>
        <text x="42" y="56" font-family="${SANS_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${k.label}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Cinematic Horizon Metrics">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.bg}" stroke="${pal.border}" stroke-width="1.3" />
  ${cards}
</svg>`;
}

/**
 * 3. Horizon Featured Projects (horizon-projects.svg)
 */
export function generateHorizonProjectsSvg(config: MixtapeConfig): string {
  const pal = getHorizonPalette(config);
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const width = 860;
  const pad = 2;
  const headerH = 56;
  const cardH = 128;
  const gap = 16;
  const cardW = (width - 48 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + 22;

  const cards = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 24 + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const accent = sanitizeSvgColor(track.languageColor, pal.accent);
      const badge = getLangShortBadge(track.language);
      const [d1, d2] = wrapTwoLines(track.description || 'Featured open-source repository', 40);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
        <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="12" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.2" />
        <rect x="16" y="18" width="32" height="32" rx="8" fill="${escapeXml(accent)}" fill-opacity="0.18" stroke="${escapeXml(
        accent
      )}" stroke-opacity="0.5" stroke-width="1" />
        <text x="32" y="38.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${escapeXml(
        accent
      )}">${escapeXml(badge)}</text>

        <text x="60" y="34" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
        truncate(track.name, 24)
      )}</text>
        <text x="60" y="51" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">${escapeXml(
        truncate(track.language, 16)
      )}</text>

        <text x="16" y="76" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d1)}</text>
        ${d2 ? `<text x="16" y="94" font-family="${SANS_STACK}" font-size="12" fill="${pal.inkBody}">${escapeXml(d2)}</text>` : ''}

        <text x="16" y="114" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.glowSun}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>
        <text x="${(cardW - 16).toFixed(1)}" y="114" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.accent}">View repo →</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Featured Projects">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="24" y="35" font-family="${SANS_STACK}" font-size="17" font-weight="800" fill="${pal.inkPrimary}">Featured Projects</text>
  <text x="${width - 24}" y="35" text-anchor="end" font-family="${MONO_STACK}" font-size="11" fill="${pal.accent}">${featured.length} pinned builds →</text>
  ${cards}
</svg>`;
}

/**
 * 4. Horizon Tech Stack Badges & Bars (horizon-stack.svg)
 */
export function generateHorizonStackSvg(config: MixtapeConfig): string {
  const pal = getHorizonPalette(config);
  const genres = config.genres.slice(0, 8);
  const width = 860;
  const pad = 2;
  const barGenres = genres.slice(0, 5);
  const rowH = 26;
  const height = 132 + barGenres.length * rowH + 16;

  // Top Pill Grid (up to 8 tools)
  const badges = genres
    .map((g, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const bx = 24 + col * 204;
      const by = 52 + row * 34;
      const color = sanitizeSvgColor(g.color, pal.accent);
      const short = getLangShortBadge(g.name);
      return `<g>
        <rect x="${bx}" y="${by}" width="194" height="28" rx="7" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <rect x="${bx + 6}" y="${by + 5}" width="18" height="18" rx="4" fill="${escapeXml(color)}" />
        <text x="${bx + 15}" y="${by + 17.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" fill="#0b1018">${escapeXml(
        short
      )}</text>
        <text x="${bx + 32}" y="${by + 18}" font-family="${SANS_STACK}" font-size="12" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 14)
      )}</text>
        <text x="${bx + 184}" y="${by + 18}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.inkMuted}">${g.percent}%</text>
      </g>`;
    })
    .join('');

  const barsStartY = 142;
  const bars = barGenres
    .map((g, idx) => {
      const y = barsStartY + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(10, Math.round((pct / 100) * 536));
      const color = sanitizeSvgColor(g.color, pal.accent);
      return `<g>
        <circle cx="32" cy="${y - 4.5}" r="4.5" fill="${escapeXml(color)}" />
        <text x="46" y="${y}" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
        truncate(g.name, 16)
      )}</text>
        <rect x="230" y="${y - 9.5}" width="536" height="9" rx="4.5" fill="${pal.barTrack}" />
        <rect x="230" y="${y - 9.5}" width="${fillW}" height="9" rx="4.5" fill="${escapeXml(color)}" />
        <text x="${width - 26}" y="${y}" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.inkMuted}">${pct}%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tech Stack">
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="24" y="34" font-family="${MONO_STACK}" font-size="13" font-weight="800" fill="${pal.accent}">&lt;/&gt; <tspan font-family="${SANS_STACK}" font-size="16" fill="${pal.inkPrimary}">Tech Stack</tspan></text>
  ${badges}
  <line x1="24" y1="122" x2="${width - 24}" y2="122" stroke="${pal.divider}" stroke-width="1" />
  ${bars}
</svg>`;
}

/**
 * 5. Horizon Activity Heatmap (horizon-activity.svg)
 */
export function generateHorizonActivitySvg(config: MixtapeConfig): string {
  const pal = getHorizonPalette(config);
  const width = 860;
  const height = 228;
  const pad = 2;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 16;
  const cellGap = 4;
  const gridStartX = 28;
  const gridStartY = 62;

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-hor-${col}-${row}`);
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
      const cls = config.animateReels && level === 4 ? ' class="hz-cell"' : '';
      cells.push(
        `<rect${cls} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3.5" fill="${pal.heatPalette[level]}" />`
      );
    }
  }

  const statRows = [
    { label: 'CURRENT STREAK', val: `${config.currentStreak} days`, color: pal.accent },
    { label: 'BEST STREAK', val: `${config.longestStreak} days`, color: pal.inkPrimary },
    { label: 'CONTRIBUTIONS', val: config.totalContributions.toLocaleString(), color: pal.accentSecondary },
  ];

  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 48;
      return `<g>
        <rect x="574" y="${ry}" width="258" height="40" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <text x="588" y="${ry + 24}" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkMuted}">${item.label}</text>
        <text x="818" y="${ry + 25.5}" text-anchor="end" font-family="${SANS_STACK}" font-size="17" font-weight="800" fill="${item.color}">${escapeXml(
        item.val
      )}</text>
      </g>`;
    })
    .join('\n  ');

  const legend = pal.heatPalette
    .map((c, idx) => `<rect x="${734 + idx * 13}" y="29" width="10" height="10" rx="2.5" fill="${c}" />`)
    .join('');

  const animCss = config.animateReels
    ? `<style>@keyframes hzCell { 0%, 100% { opacity: 0.68; } 50% { opacity: 1; } } .hz-cell { animation: hzCell 2.8s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizon Contribution Activity">
  ${animCss}
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="14" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.3" />
  <text x="28" y="37" font-family="${SANS_STACK}" font-size="15" font-weight="800" fill="${pal.inkPrimary}">Contribution Horizon</text>
  <text x="726" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">LESS</text>
  ${legend}
  <text x="832" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">MORE</text>
  ${cells.join('\n  ')}
  ${statsSvg}
</svg>`;
}

export interface GeneratedHorizonBundle {
  'horizon-hero.svg': string;
  'horizon-story.svg': string;
  'horizon-projects.svg': string;
  'horizon-stack.svg': string;
  'horizon-activity.svg': string;
}

export function generateAllHorizonSvgs(config: MixtapeConfig): GeneratedHorizonBundle {
  return {
    'horizon-hero.svg': generateHorizonHeroSvg(config),
    'horizon-story.svg': generateHorizonStorySvg(config),
    'horizon-projects.svg': generateHorizonProjectsSvg(config),
    'horizon-stack.svg': generateHorizonStackSvg(config),
    'horizon-activity.svg': generateHorizonActivitySvg(config),
  };
}
