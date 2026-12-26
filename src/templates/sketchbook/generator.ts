import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getInitials,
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
import { getSketchPalette } from './palette';

function buildDotPattern(dotColor: string, id: string): string {
  return `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">
    <circle cx="9" cy="9" r="1.15" fill="${dotColor}" opacity="0.65" />
  </pattern>`;
}

/**
 * 1. Sketchbook Ink Illustrated Hero (sketch-hero.svg)
 */
export function generateSketchHeroSvg(config: MixtapeConfig): string {
  const pal = getSketchPalette(config);
  const width = 860;
  const height = 380;
  const pad = 4;

  const displayName = truncate(config.displayName || config.username || 'Developer', 22);
  const role = truncate(config.role || 'Indie Software Craftsperson', 32);
  const loc = truncate(config.location || 'Studio', 20);
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayName, config.username);

  const avatarNode = safeUri
    ? `<defs><clipPath id="skAvClip"><circle cx="64" cy="316" r="24" /></clipPath></defs>
       <circle cx="64" cy="316" r="26" fill="${pal.surface}" stroke="${pal.ink}" stroke-width="2" />
       <image href="${escapeXml(safeUri)}" x="40" y="292" width="48" height="48" clip-path="url(#skAvClip)" preserveAspectRatio="xMidYMid slice" />`
    : `<circle cx="64" cy="316" r="26" fill="${pal.tapeBg}" stroke="${pal.ink}" stroke-width="2" />
       <text x="64" y="323" text-anchor="middle" font-family="${SANS_STACK}" font-size="16" font-weight="900" fill="${pal.ink}">${escapeXml(
        initials
      )}</text>`;

  const animCss = config.animateReels
    ? `<style>@keyframes skFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-2.5px); } } .sk-float { animation: skFloat 3.6s ease-in-out infinite; }</style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    displayName
  )} Sketchbook Ink">
  <defs>
    ${buildDotPattern(pal.dotColor, 'skDotsHero')}
  </defs>
  ${animCss}

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.paper}" stroke="${pal.ink}" stroke-width="2" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="url(#skDotsHero)" />
  <rect x="10" y="10" width="${width - 20}" height="${height - 20}" rx="8" fill="none" stroke="${pal.ink}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="6 4" />

  <!-- Watercolor Sun Wash + Sketched Horizon Hills -->
  <circle class="sk-float" cx="628" cy="108" r="54" fill="${pal.markerOrange}" fill-opacity="0.34" />
  <path d="M295 256 L388 188 L462 232 L548 158 L645 224 L742 162 L818 228" fill="none" stroke="${pal.ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M312 248 Q455 215 628 240 T820 236" fill="none" stroke="${pal.markerBlue}" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round" />

  <!-- Hand-drawn Pine Trees -->
  <g stroke="${pal.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M685 245 L698 182 L712 245 M698 182 L698 258" />
    <path d="M722 248 L740 164 L758 248 M740 164 L740 262" />
    <path d="M768 252 L784 188 L800 252 M784 188 L784 264" />
  </g>

  <!-- Sketch Ink Developer Seated with Laptop -->
  <g transform="translate(458, 178)" stroke="${pal.ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M12 108 Q64 96 122 108" stroke="${pal.markerOrange}" stroke-width="4" opacity="0.55" />
    <!-- Hoodie / torso -->
    <path d="M32 98 C28 68, 36 44, 56 42 C76 40, 86 64, 82 98 Z" fill="${pal.surface}" />
    <circle cx="57" cy="24" r="15" fill="${pal.surface}" />
    <!-- Sketch hair -->
    <path d="M43 20 Q52 4 68 12 Q76 20 71 26" />
    <!-- Laptop -->
    <polygon points="4,66 36,62 42,90 8,92" fill="${pal.paper}" />
    <line x1="2" y1="92" x2="46" y2="94" stroke-width="3" />
    <circle cx="24" cy="77" r="2.2" fill="${pal.markerBlue}" stroke="none" />
  </g>

  <!-- Left Bold Hand-Lettered Headline -->
  <text x="42" y="88" font-family="${SERIF_STACK}" font-style="italic" font-size="42" font-weight="900" fill="${pal.ink}">Build.</text>
  <text x="42" y="138" font-family="${SERIF_STACK}" font-style="italic" font-size="42" font-weight="900" fill="${pal.markerBlue}">Share.</text>
  <text x="42" y="188" font-family="${SERIF_STACK}" font-style="italic" font-size="42" font-weight="900" fill="${pal.markerOrange}">Improve.</text>
  <text x="42" y="238" font-family="${SERIF_STACK}" font-style="italic" font-size="42" font-weight="900" fill="${pal.ink}">Repeat.</text>
  <path d="M42 250 Q145 243 230 250" fill="none" stroke="${pal.markerRed}" stroke-width="3" stroke-linecap="round" />

  <!-- Right Handwritten Margin Doodle Note -->
  <g transform="translate(760, 294) rotate(-5)">
    <text x="0" y="0" text-anchor="middle" font-family="${SERIF_STACK}" font-style="italic" font-size="14" font-weight="700" fill="${pal.ink}">Good</text>
    <text x="0" y="18" text-anchor="middle" font-family="${SERIF_STACK}" font-style="italic" font-size="14" font-weight="700" fill="${pal.ink}">Software,</text>
    <text x="0" y="36" text-anchor="middle" font-family="${SERIF_STACK}" font-style="italic" font-size="14" font-weight="700" fill="${pal.markerBlue}">Better People</text>
  </g>

  <!-- Bottom Author Identity Strip -->
  ${avatarNode}
  <text x="104" y="310" font-family="${SANS_STACK}" font-size="19" font-weight="800" fill="${pal.ink}">${escapeXml(
    displayName
  )}</text>
  <text x="104" y="331" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.inkMuted}">${escapeXml(
    role
  )} · ${escapeXml(loc)}</text>
</svg>`;
}

/**
 * 2. Sketchbook Taped Field Card (sketch-profile.svg)
 */
export function generateSketchProfileSvg(config: MixtapeConfig): string {
  const pal = getSketchPalette(config);
  const bioLines = wrapAllLines(config.bio || 'Crafting open-source tools with care.', 50);
  const extraBioH = Math.max(0, bioLines.length - 2) * 22;
  const width = 860;
  const height = 160 + extraBioH;
  const pad = 4;

  const stats = [
    { label: 'Followers', val: formatCompactCount(config.followers), color: pal.markerBlue },
    { label: 'Repos', val: formatCompactCount(config.repoCount), color: pal.markerOrange },
    { label: 'Stars', val: formatCompactCount(config.totalStars), color: pal.markerRed },
    { label: 'Commits', val: formatCompactCount(config.totalContributions), color: pal.ink },
  ];

  const statBoxes = stats
    .map((s, idx) => {
      const bx = 468 + idx * 92;
      return `<g>
        <rect x="${bx}" y="38" width="84" height="84" rx="8" fill="${pal.surface}" stroke="${pal.ink}" stroke-width="1.6" />
        <text x="${bx + 42}" y="78" text-anchor="middle" font-family="${SANS_STACK}" font-size="20" font-weight="900" fill="${s.color}">${escapeXml(
        s.val
      )}</text>
        <text x="${bx + 42}" y="102" text-anchor="middle" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkMuted}">${s.label}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sketchbook Field Notes">
  <defs>${buildDotPattern(pal.dotColor, 'skDotsProf')}</defs>
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.paper}" stroke="${pal.ink}" stroke-width="2" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="url(#skDotsProf)" />

  <!-- Corner masking tape strip -->
  <rect x="30" y="14" width="76" height="14" rx="2" fill="${pal.tapeBg}" stroke="${pal.ink}" stroke-opacity="0.35" stroke-width="1" />
  <text x="32" y="48" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.4" fill="${pal.markerRed}">NOTE // ABOUT ME</text>
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="32" y="${80 + idx * 22}" font-family="${SERIF_STACK}" font-style="italic" font-size="16" fill="${pal.ink}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <text x="32" y="${134 + extraBioH}" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkMuted}">@${escapeXml(
    truncate(config.username || 'dev', 18)
  )} · ${config.yearsActive} yrs crafting</text>

  <g transform="translate(0, ${Math.round(extraBioH / 2)})">
    ${statBoxes}
  </g>
</svg>`;
}

/**
 * 3. Sketchbook Projects Grid (sketch-projects.svg)
 */
export function generateSketchProjectsSvg(config: MixtapeConfig): string {
  const pal = getSketchPalette(config);
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const width = 860;
  const pad = 4;
  const headerH = 56;
  const cardH = 124;
  const gap = 16;
  const cardW = (width - 52 - gap) / 2;
  const height = headerH + rows * cardH + (rows - 1) * gap + 22;

  const cards = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 26 + col * (cardW + gap);
      const y = headerH + row * (cardH + gap);
      const color = sanitizeSvgColor(track.languageColor, pal.markerBlue);
      const [d1, d2] = wrapTwoLines(track.description || 'Sketchbook repository', 38);

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
        <rect x="3" y="3" width="${cardW.toFixed(1)}" height="${cardH}" rx="10" fill="${pal.ink}" fill-opacity="0.14" />
        <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="10" fill="${pal.surface}" stroke="${pal.ink}" stroke-width="1.8" />
        <!-- Masking tape -->
        <rect x="18" y="-6" width="44" height="12" rx="2" fill="${pal.tapeBg}" stroke="${pal.ink}" stroke-opacity="0.4" stroke-width="1" />

        <text x="18" y="34" font-family="${SANS_STACK}" font-size="16" font-weight="900" fill="${pal.ink}">${escapeXml(
        truncate(track.name, 22)
      )}</text>
        <text x="${(cardW - 18).toFixed(1)}" y="34" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${pal.markerOrange}">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>

        <text x="18" y="60" font-family="${SANS_STACK}" font-size="12.5" fill="${pal.inkMuted}">${escapeXml(d1)}</text>
        ${d2 ? `<text x="18" y="78" font-family="${SANS_STACK}" font-size="12.5" fill="${pal.inkMuted}">${escapeXml(d2)}</text>` : ''}

        <rect x="18" y="96" width="12" height="12" rx="3" fill="${escapeXml(color)}" stroke="${pal.ink}" stroke-width="1" />
        <text x="36" y="106" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.ink}">${escapeXml(
        truncate(track.language, 16)
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sketchbook Projects">
  <defs>${buildDotPattern(pal.dotColor, 'skDotsProj')}</defs>
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.paper}" stroke="${pal.ink}" stroke-width="2" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="url(#skDotsProj)" />
  <text x="26" y="34" font-family="${SERIF_STACK}" font-style="italic" font-size="20" font-weight="900" fill="${pal.ink}">Sketchbook Builds</text>
  <text x="${width - 26}" y="34" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.markerBlue}">Pinned Pages (${featured.length})</text>
  ${cards}
</svg>`;
}

/**
 * 4. Sketchbook Highlighter Tech Stack (sketch-stack.svg)
 */
export function generateSketchStackSvg(config: MixtapeConfig): string {
  const pal = getSketchPalette(config);
  const genres = config.genres.slice(0, 6);
  const width = 860;
  const pad = 4;
  const rowH = 32;
  const height = 74 + genres.length * rowH + 16;
  const barX = 246;
  const barW = 528;

  const rows = genres
    .map((g, idx) => {
      const y = 78 + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(12, Math.round((pct / 100) * barW));
      const color = sanitizeSvgColor(g.color, pal.markerBlue);

      return `<g>
        <rect x="28" y="${y - 13}" width="18" height="18" rx="4" fill="${escapeXml(color)}" stroke="${pal.ink}" stroke-width="1.2" />
        <text x="37" y="${y}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8" font-weight="800" fill="#ffffff">${escapeXml(
        getLangShortBadge(g.name)
      )}</text>
        <text x="56" y="${y}" font-family="${SANS_STACK}" font-size="13.5" font-weight="800" fill="${pal.ink}">${escapeXml(
        truncate(g.name, 16)
      )}</text>
        <rect x="${barX}" y="${y - 11}" width="${barW}" height="12" rx="4" fill="${pal.barTrack}" stroke="${pal.ink}" stroke-opacity="0.28" stroke-width="1" />
        <rect x="${barX}" y="${y - 11}" width="${fillW}" height="12" rx="4" fill="${escapeXml(color)}" fill-opacity="0.88" stroke="${pal.ink}" stroke-width="1.2" />
        <text x="${width - 28}" y="${y}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${pal.ink}">${pct}%</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sketchbook Tech Stack">
  <defs>${buildDotPattern(pal.dotColor, 'skDotsStack')}</defs>
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.paper}" stroke="${pal.ink}" stroke-width="2" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="url(#skDotsStack)" />
  <text x="28" y="38" font-family="${SERIF_STACK}" font-style="italic" font-size="20" font-weight="900" fill="${pal.ink}">+ Tech Stack</text>
  <line x1="28" y1="50" x2="${width - 28}" y2="50" stroke="${pal.ink}" stroke-opacity="0.25" stroke-width="1.2" stroke-dasharray="5 4" />
  ${rows}
</svg>`;
}

/**
 * 5. Sketchbook Hand-Inked Activity Grid (sketch-activity.svg)
 */
export function generateSketchActivitySvg(config: MixtapeConfig): string {
  const pal = getSketchPalette(config);
  const width = 860;
  const height = 228;
  const pad = 4;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 15.5;
  const cellGap = 4;
  const gridStartX = 28;
  const gridStartY = 62;

  const cells: string[] = [];
  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const norm = weekVal / maxWeek;
    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-sk-${col}-${row}`);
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
      cells.push(
        `<rect x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="3" fill="${pal.heatPalette[level]}" stroke="${pal.ink}" stroke-opacity="${
          level > 0 ? '0.45' : '0.16'
        }" stroke-width="0.9" />`
      );
    }
  }

  const statRows = [
    { label: 'CURRENT STREAK', val: `${config.currentStreak} days`, color: pal.markerOrange },
    { label: 'BEST STREAK', val: `${config.longestStreak} days`, color: pal.markerBlue },
    { label: 'YEARLY INK', val: config.totalContributions.toLocaleString(), color: pal.ink },
  ];

  const statsSvg = statRows
    .map((item, idx) => {
      const ry = gridStartY + idx * 48;
      return `<g>
        <rect x="572" y="${ry}" width="260" height="40" rx="8" fill="${pal.surface}" stroke="${pal.ink}" stroke-width="1.6" />
        <text x="586" y="${ry + 24}" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkMuted}">${item.label}</text>
        <text x="818" y="${ry + 25.5}" text-anchor="end" font-family="${SANS_STACK}" font-size="17" font-weight="900" fill="${item.color}">${escapeXml(
        item.val
      )}</text>
      </g>`;
    })
    .join('');

  const legend = pal.heatPalette
    .map(
      (c, idx) =>
        `<rect x="${734 + idx * 13}" y="29" width="10" height="10" rx="2" fill="${c}" stroke="${pal.ink}" stroke-opacity="0.4" stroke-width="0.8" />`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sketchbook Ink Activity">
  <defs>${buildDotPattern(pal.dotColor, 'skDotsAct')}</defs>
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${pal.paper}" stroke="${pal.ink}" stroke-width="2" />
  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="url(#skDotsAct)" />
  <text x="28" y="37" font-family="${SERIF_STACK}" font-style="italic" font-size="18" font-weight="900" fill="${pal.ink}">Ink Log — 26 Weeks</text>
  <text x="726" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">LESS</text>
  ${legend}
  <text x="832" y="37.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">MORE</text>
  ${cells.join('\n  ')}
  ${statsSvg}
</svg>`;
}

export interface GeneratedSketchBundle {
  'sketch-hero.svg': string;
  'sketch-profile.svg': string;
  'sketch-projects.svg': string;
  'sketch-stack.svg': string;
  'sketch-activity.svg': string;
}

export function generateAllSketchSvgs(config: MixtapeConfig): GeneratedSketchBundle {
  return {
    'sketch-hero.svg': generateSketchHeroSvg(config),
    'sketch-profile.svg': generateSketchProfileSvg(config),
    'sketch-projects.svg': generateSketchProjectsSvg(config),
    'sketch-stack.svg': generateSketchStackSvg(config),
    'sketch-activity.svg': generateSketchActivitySvg(config),
  };
}
