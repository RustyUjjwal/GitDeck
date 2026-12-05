import { MixtapeConfig, TrackItem } from '../../types/studio';

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncate(str: string, maxLen: number): string {
  const clean = (str || '').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

function wrapTwoLines(str: string, maxCharsPerLine: number): [string, string] {
  const clean = (str || '').trim();
  if (clean.length <= maxCharsPerLine) return [clean, ''];
  const splitIdx = clean.lastIndexOf(' ', maxCharsPerLine);
  if (splitIdx > Math.floor(maxCharsPerLine * 0.45)) {
    const line1 = clean.slice(0, splitIdx).trim();
    const rest = clean.slice(splitIdx + 1).trim();
    return [line1, truncate(rest, maxCharsPerLine)];
  }
  return [clean.slice(0, maxCharsPerLine), truncate(clean.slice(maxCharsPerLine), maxCharsPerLine)];
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function formatCompactCount(n: number): string {
  if (n >= 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString();
}

function deriveProjectTags(track: TrackItem): string[] {
  const tags: string[] = [];
  if (track.language) {
    tags.push(track.language.toLowerCase().replace(/[^a-z0-9+#-]/g, ''));
  }
  const tokens = `${track.name} ${track.description}`
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((w) => w.length >= 3 && w.length <= 13)
    .filter(
      (w) =>
        ![
          'the',
          'and',
          'for',
          'with',
          'from',
          'that',
          'your',
          'into',
          'this',
          'are',
          'was',
          'powered',
          'built',
          'using',
          'project',
          'progress',
          'short',
          'description',
          'repository',
        ].includes(w)
    );

  for (const tok of tokens) {
    if (!tags.includes(tok)) tags.push(tok);
    if (tags.length >= 3) break;
  }

  if (tags.length < 2) tags.push('open-source');
  return tags.slice(0, 3);
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

/**
 * 1. Repo Galaxy Hero SVG (galaxy-hero.svg)
 */
export function generateGalaxyHeroSvg(config: MixtapeConfig): string {
  const width = 860;
  const height = 408;
  const pad = 2;
  const gcx = 562;
  const gcy = 204;

  const arms = config.genres.slice(0, 4);
  const armColors = [
    arms[0]?.color || '#3b82f6',
    arms[1]?.color || '#facc15',
    arms[2]?.color || '#34d399',
    arms[3]?.color || '#60a5fa',
  ];

  // Background deep-space starfield
  const bgStars: string[] = [];
  for (let i = 0; i < 84; i++) {
    const h = hashSeed(`${config.username}-gbg-${i}`);
    const sx = 24 + (h % (width - 48));
    const sy = 20 + ((h >> 8) % (height - 40));
    const r = (0.55 + ((h >> 16) % 10) * 0.1).toFixed(2);
    const op = (0.16 + ((h >> 20) % 45) / 100).toFixed(2);
    const twinkle = config.animateReels && i % 7 === 0 ? ' g-twinkle' : '';
    const delay =
      config.animateReels && i % 7 === 0
        ? ` style="animation-delay:-${((i * 0.9) % 5).toFixed(1)}s"`
        : '';
    bgStars.push(
      `<circle class="bg-dot${twinkle}"${delay} cx="${sx}" cy="${sy}" r="${r}" fill="#c7d2fe" opacity="${op}" />`
    );
  }

  // Logarithmic spiral galaxy dust arms
  const dustDots: string[] = [];
  const numArms = Math.max(3, Math.min(4, arms.length || 3));
  for (let arm = 0; arm < numArms; arm++) {
    const color = armColors[arm % armColors.length];
    const baseAngle = (arm * Math.PI * 2) / numArms + 0.35;
    for (let j = 0; j < 46; j++) {
      const h = hashSeed(`${config.username}-arm-${arm}-${j}`);
      const t = (j + 2) / 48; // 0..1 outward
      const angle = baseAngle + t * 2.55 + (((h % 100) - 50) / 100) * (0.28 + t * 0.35);
      const rx = (26 + t * 195) * (0.9 + ((h >> 7) % 22) / 100);
      const ry = rx * 0.64; // tilted perspective ellipse
      const x = gcx + Math.cos(angle) * rx;
      const y = gcy + Math.sin(angle) * ry;
      if (x < 330 || x > width - 22 || y < 22 || y > height - 22) continue;
      const r = (0.85 + ((h >> 14) % 14) * 0.1).toFixed(2);
      const op = (0.25 + (1 - t * 0.55) * 0.55).toFixed(2);
      dustDots.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" opacity="${op}" />`
      );
    }
  }

  // Featured repositories plotted as luminous stars sized by star count
  const repos = config.tracks.slice(0, 8);
  const maxStars = Math.max(1, ...repos.map((r) => r.stars));

  const starAnchors: Array<{ dx: number; dy: number; labelSide: 'left' | 'right' }> = [
    { dx: 42, dy: 24, labelSide: 'right' },
    { dx: -44, dy: 22, labelSide: 'left' },
    { dx: 62, dy: -26, labelSide: 'right' },
    { dx: -52, dy: -36, labelSide: 'left' },
    { dx: -16, dy: 64, labelSide: 'left' },
    { dx: 120, dy: 14, labelSide: 'right' },
    { dx: -124, dy: -5, labelSide: 'left' },
    { dx: 12, dy: -66, labelSide: 'right' },
  ];

  const repoStarsSvg = repos
    .map((repo, idx) => {
      const anchor = starAnchors[idx % starAnchors.length];
      const x = gcx + anchor.dx;
      const y = gcy + anchor.dy;
      const weight = Math.sqrt(Math.max(0.18, (repo.stars + 1) / (maxStars + 1)));
      const coreR = (3.2 + weight * 3.8).toFixed(1);
      const haloR = (10 + weight * 14).toFixed(1);
      const color = repo.languageColor || armColors[idx % armColors.length];
      const showLabel = idx < 5;
      const labelText = truncate(repo.name, 15);
      const starStr = formatCompactCount(repo.stars);

      const labelX = anchor.labelSide === 'right' ? x + Number(coreR) + 9 : x - Number(coreR) - 9;
      const textAnchor = anchor.labelSide === 'right' ? 'start' : 'end';

      const pulseClass = config.animateReels ? ' g-star-glow' : '';
      const pulseDelay = config.animateReels ? ` style="animation-delay:-${(idx * 0.7).toFixed(1)}s"` : '';

      return `<g>
      <circle class="${pulseClass}"${pulseDelay} cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${haloR}" fill="${color}" opacity="0.22" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(Number(coreR) * 1.65).toFixed(1)}" fill="${color}" opacity="0.45" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${coreR}" fill="${color}" />
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(Number(coreR) * 0.45).toFixed(1)}" fill="#ffffff" />
      ${
        showLabel
          ? `<text x="${labelX.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${textAnchor}" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="#f1f5f9">${escapeXml(
              labelText
            )} <tspan font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="#93a8dc">★ ${escapeXml(
              starStr
            )}</tspan></text>`
          : ''
      }
    </g>`;
    })
    .join('\n    ');

  // Left-side ARMS legend
  const armsLegendSvg = arms
    .map((g, idx) => {
      const y = 264 + idx * 24;
      return `<g transform="translate(34, ${y})">
      <circle cx="5" cy="-4" r="4.5" fill="${escapeXml(g.color)}" />
      <text x="18" y="0" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="#f1f5f9">${escapeXml(
        truncate(g.name, 14)
      )}</text>
      <text x="152" y="0" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="#8fa3d4">${g.percent}%</text>
    </g>`;
    })
    .join('\n  ');

  const animCss = config.animateReels
    ? `<style>
    @keyframes galaxyDrift {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes galaxyTwinkle {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.85; }
    }
    @keyframes galaxyStarGlow {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.36; }
    }
    .g-spiral { transform-origin: ${gcx}px ${gcy}px; animation: galaxyDrift 95s linear infinite; }
    .g-twinkle { animation: galaxyTwinkle 3.8s ease-in-out infinite; }
    .g-star-glow { animation: galaxyStarGlow 3.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Repo Galaxy">
  <defs>
    <linearGradient id="galaxyHeroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070a1b" />
      <stop offset="55%" stop-color="#090d22" />
      <stop offset="100%" stop-color="#050814" />
    </linearGradient>
    <radialGradient id="galaxyCoreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e0e7ff" stop-opacity="0.7" />
      <stop offset="28%" stop-color="#818cf8" stop-opacity="0.28" />
      <stop offset="68%" stop-color="#3b82f6" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#070a1b" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="galaxyBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#43538c" />
      <stop offset="50%" stop-color="#2c3a68" />
      <stop offset="100%" stop-color="#4c5d99" />
    </linearGradient>
    <clipPath id="galaxyHeroClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>
  ${animCss}

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#galaxyHeroBg)" stroke="url(#galaxyBorderGrad)" stroke-width="1.4" />

  <g clip-path="url(#galaxyHeroClip)">
    <!-- Deep-space stars -->
    ${bgStars.join('\n    ')}

    <!-- Central galactic bulge glow -->
    <ellipse cx="${gcx}" cy="${gcy}" rx="205" ry="132" fill="url(#galaxyCoreGlow)" />

    <!-- Slowly rotating spiral dust arms -->
    <g class="${config.animateReels ? 'g-spiral' : ''}">
      ${dustDots.join('\n      ')}
    </g>

    <!-- Elliptical galactic core rings -->
    <ellipse cx="${gcx}" cy="${gcy}" rx="42" ry="22" fill="#818cf8" fill-opacity="0.14" stroke="#a5b4fc" stroke-opacity="0.24" stroke-width="1" />
    <ellipse cx="${gcx}" cy="${gcy}" rx="22" ry="11" fill="#c7d2fe" fill-opacity="0.22" />
    <circle cx="${gcx}" cy="${gcy}" r="4.2" fill="#ffffff" />

    <!-- Luminous repository stars -->
    ${repoStarsSvg}
  </g>

  <!-- Left Info Column -->
  <text x="34" y="56" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="2.2" fill="#818cf8">REPO GALAXY</text>
  <text x="34" y="92" font-family="${SANS_STACK}" font-size="27" font-weight="800" fill="#ffffff">@${escapeXml(
    truncate(config.username || 'username', 18)
  )}</text>
  <text x="34" y="118" font-family="${SANS_STACK}" font-size="13.5" font-weight="600" fill="#a5b4fc">${escapeXml(
    formatCompactCount(config.totalStars)
  )} stars · ${config.repoCount.toLocaleString()} repositories</text>
  <text x="34" y="142" font-family="${SANS_STACK}" font-size="11.5" fill="#7080a8">Each star is a repository, sized by its stars.</text>

  <text x="34" y="238" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" letter-spacing="1.6" fill="#7889b8">ARMS</text>
  ${armsLegendSvg}
</svg>`;
}

/**
 * 2. Brightest Stars — PROJECTS.LIST 2x2 Grid SVG (galaxy-projects.svg)
 */
export function generateGalaxyProjectsSvg(config: MixtapeConfig): string {
  const width = 860;
  const pad = 2;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const cardH = 160;
  const gapX = 16;
  const gapY = 16;
  const innerX = 22;
  const cardW = (width - innerX * 2 - gapX) / 2;
  const topHeaderH = 68;
  const height = topHeaderH + rows * cardH + (rows - 1) * gapY + 28;

  const topGenrePct = config.genres[0]?.percent || 65;

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = innerX + col * (cardW + gapX);
      const y = topHeaderH + row * (cardH + gapY);
      const [desc1, desc2] = wrapTwoLines(track.description || 'Active repository', 35);
      const accent = track.languageColor || '#3b82f6';
      const matchingGenre = config.genres.find(
        (g) => g.name.toLowerCase() === track.language.toLowerCase()
      );
      const pct = Math.min(
        98,
        Math.max(42, matchingGenre ? Math.min(96, matchingGenre.percent + 42) : topGenrePct + ((3 - idx) * 7))
      );

      // Donut gauge ring geometry
      const gaugeCx = cardW - 48;
      const gaugeCy = 86;
      const gaugeR = 23;
      const circumference = 2 * Math.PI * gaugeR;
      const dashLen = ((pct / 100) * circumference).toFixed(1);

      const tags = deriveProjectTags(track);
      let tagCursor = 16;
      const tagsSvg = tags
        .map((tag) => {
          const w = Math.max(38, tag.length * 6.4 + 16);
          const el = `<g transform="translate(${tagCursor}, 105)">
            <rect x="0" y="0" width="${w.toFixed(0)}" height="18" rx="9" fill="#131a30" stroke="#2d3b63" stroke-width="1" />
            <text x="${(w / 2).toFixed(1)}" y="12" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" fill="#9fb0dc">${escapeXml(
              tag
            )}</text>
          </g>`;
          tagCursor += w + 6;
          return el;
        })
        .join('');

      return `<g transform="translate(${x.toFixed(1)}, ${y})">
      <rect x="0" y="0" width="${cardW.toFixed(1)}" height="${cardH}" rx="12" fill="#090d1c" fill-opacity="0.92" stroke="#28355c" stroke-width="1.2" />
      <!-- Mini terminal titlebar -->
      <circle cx="16" cy="17" r="2.2" fill="#6366f1" />
      <text x="25" y="20.5" font-family="${MONO_STACK}" font-size="10.5" fill="#93a4d4">${escapeXml(
        truncate(track.name, 26)
      )}</text>
      <circle cx="${(cardW - 16).toFixed(1)}" cy="17" r="3.2" fill="#22c55e" />
      <line x1="1" y1="31" x2="${(cardW - 1).toFixed(1)}" y2="31" stroke="#1e2948" stroke-width="1" />

      <!-- Repo heading + cursor -->
      <text x="16" y="56" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="#ffffff">${escapeXml(
        truncate(track.name, 20)
      )} <tspan font-family="${MONO_STACK}" font-size="14" font-weight="700" fill="#6366f1">_</tspan></text>

      <!-- Description -->
      <text x="16" y="76" font-family="${MONO_STACK}" font-size="10.5" fill="#a2b0d4">${escapeXml(
        desc1
      )}</text>
      ${
        desc2
          ? `<text x="16" y="91" font-family="${MONO_STACK}" font-size="10.5" fill="#a2b0d4">${escapeXml(
              desc2
            )}</text>`
          : ''
      }

      <!-- Language topic tags -->
      ${tagsSvg}

      <!-- Donut percentage gauge -->
      <g transform="translate(${gaugeCx.toFixed(1)}, ${gaugeCy})">
        <circle cx="0" cy="0" r="${gaugeR}" fill="none" stroke="#1f2a48" stroke-width="5.5" />
        <circle cx="0" cy="0" r="${gaugeR}" fill="none" stroke="${escapeXml(
          accent
        )}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${dashLen} ${circumference.toFixed(
        1
      )}" transform="rotate(-90)" />
        <text x="0" y="4" text-anchor="middle" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#f1f5f9">${pct}%</text>
      </g>

      <!-- Bottom metadata -->
      <text x="16" y="144" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="#cbd5e1">★ ${escapeXml(
        formatCompactCount(track.stars)
      )}</text>
      <circle cx="88" cy="140.5" r="3.5" fill="${escapeXml(accent)}" />
      <text x="97" y="144" font-family="${MONO_STACK}" font-size="10.5" fill="#7c8db8">${escapeXml(
        truncate(track.language, 16)
      )}</text>
    </g>`;
    })
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Brightest Stars — Projects List">
  <defs>
    <linearGradient id="gpOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080b1c" />
      <stop offset="50%" stop-color="#0b1024" />
      <stop offset="100%" stop-color="#070a18" />
    </linearGradient>
    <radialGradient id="gpNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaBottom" cx="65%" cy="100%" r="52%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.26" />
      <stop offset="100%" stop-color="#14b8a6" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaRight" cx="100%" cy="45%" r="42%">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0" />
    </radialGradient>
    <clipPath id="gpClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#gpOuterBg)" stroke="#354473" stroke-width="1.4" />
  <g clip-path="url(#gpClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaBottom)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gpNebulaRight)" />
  </g>

  <!-- Header bar -->
  <text x="24" y="37" font-family="${MONO_STACK}" font-size="12" font-weight="700" letter-spacing="1.8" fill="#818cf8">PROJECTS.LIST</text>
  <text x="160" y="37" font-family="${MONO_STACK}" font-size="11.5" fill="#94a3b8">./projects.sh --all</text>
  <text x="${width - 24}" y="37" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" fill="#7c8db8">${featured.length} ${
    featured.length === 1 ? 'project' : 'projects'
  }</text>
  <line x1="22" y1="50" x2="${width - 22}" y2="50" stroke="#2c3a66" stroke-width="1" />

  ${cardsSvg}
</svg>`;
}

/**
 * 3. Elements — Language Stack SVG (galaxy-elements.svg)
 */
export function generateGalaxyElementsSvg(config: MixtapeConfig): string {
  const width = 860;
  const pad = 2;
  const genres = config.genres.slice(0, 5);
  const rowH = 30;
  const innerTop = 20;
  const innerH = 88 + genres.length * rowH + 14;
  const height = innerH + innerTop * 2;
  const barX = 308;
  const barW = 496;

  const rowsSvg = genres
    .map((g, idx) => {
      const y = innerTop + 86 + idx * rowH;
      const pct = Math.max(1, Math.min(100, g.percent));
      const fillW = Math.max(10, Math.round((pct / 100) * barW));

      return `<g transform="translate(0, ${y})">
      <circle cx="48" cy="-4" r="4.5" fill="${escapeXml(g.color)}" />
      <text x="64" y="0" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="#f8fafc">${escapeXml(
        truncate(g.name, 16)
      )}</text>
      <text x="284" y="0" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="700" fill="${escapeXml(
        g.color
      )}">${pct}%</text>
      <rect x="${barX}" y="-9.5" width="${barW}" height="9" rx="4.5" fill="#23293c" />
      <rect x="${barX}" y="-9.5" width="${fillW}" height="9" rx="4.5" fill="${escapeXml(g.color)}" />
    </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Elements — Language Stack">
  <defs>
    <linearGradient id="geOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080b1c" />
      <stop offset="100%" stop-color="#070a18" />
    </linearGradient>
    <radialGradient id="geNebulaTop" cx="18%" cy="0%" r="55%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#14b8a6" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaRight" cx="98%" cy="55%" r="42%">
      <stop offset="0%" stop-color="#be185d" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#be185d" stop-opacity="0" />
    </radialGradient>
    <clipPath id="geClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#geOuterBg)" stroke="#354473" stroke-width="1.4" />
  <g clip-path="url(#geClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaBottom)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#geNebulaRight)" />
  </g>

  <!-- Inner cosmic glass panel -->
  <rect x="22" y="${innerTop}" width="${width - 44}" height="${innerH}" rx="12" fill="#090d1c" fill-opacity="0.88" stroke="#2c3a66" stroke-width="1.2" />

  <text x="42" y="${innerTop + 34}" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="#ffffff">Language Stack</text>
  <text x="42" y="${innerTop + 54}" font-family="${SANS_STACK}" font-size="12" font-weight="600" fill="#8fa3d4">Repository-weighted technologies</text>
  <text x="${width - 42}" y="${innerTop + 34}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="#818cf8">&gt; stack.scan _</text>

  ${rowsSvg}
</svg>`;
}

/**
 * 4. Transmission — Contact Signal Pill SVG (galaxy-transmission.svg)
 */
export function generateGalaxyTransmissionSvg(config: MixtapeConfig): string {
  const width = 860;
  const height = 132;
  const pad = 2;
  const handle = `@${truncate(config.username || 'username', 20)}`;
  const pillW = Math.max(196, handle.length * 9 + 110);
  const pillX = (width - pillW) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Transmission — ${escapeXml(
    handle
  )}">
  <defs>
    <linearGradient id="gtOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080b1c" />
      <stop offset="100%" stop-color="#070a18" />
    </linearGradient>
    <radialGradient id="gtNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gtNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.26" />
      <stop offset="100%" stop-color="#14b8a6" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="gtPillBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c7d2fe" stop-opacity="0.85" />
      <stop offset="50%" stop-color="#818cf8" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.45" />
    </linearGradient>
    <clipPath id="gtClip">
      <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="16" fill="url(#gtOuterBg)" stroke="#354473" stroke-width="1.4" />
  <g clip-path="url(#gtClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gtNebulaTop)" />
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#gtNebulaBottom)" />
  </g>

  <rect x="22" y="20" width="${width - 44}" height="${height - 40}" rx="12" fill="#090d1c" fill-opacity="0.88" stroke="#2c3a66" stroke-width="1.2" />

  <!-- Glowing Transmission Pill -->
  <g transform="translate(${pillX.toFixed(1)}, 40)">
    <rect x="0" y="0" width="${pillW}" height="52" rx="26" fill="#0c1124" stroke="url(#gtPillBorder)" stroke-width="1.5" />
    <circle cx="28" cy="26" r="14" fill="#1e2640" stroke="#475580" stroke-width="1" />
    <text x="28" y="30.5" text-anchor="middle" font-family="${SANS_STACK}" font-size="13" font-weight="800" fill="#f8fafc">G</text>
    <text x="52" y="22" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="#93a4d4">GitHub</text>
    <text x="52" y="38" font-family="${SANS_STACK}" font-size="14" font-weight="800" fill="#ffffff">${escapeXml(
      handle
    )}</text>
  </g>
</svg>`;
}

export interface GeneratedGalaxyBundle {
  'galaxy-hero.svg': string;
  'galaxy-projects.svg': string;
  'galaxy-elements.svg': string;
  'galaxy-transmission.svg': string;
}

export function generateAllGalaxySvgs(config: MixtapeConfig): GeneratedGalaxyBundle {
  return {
    'galaxy-hero.svg': generateGalaxyHeroSvg(config),
    'galaxy-projects.svg': generateGalaxyProjectsSvg(config),
    'galaxy-elements.svg': generateGalaxyElementsSvg(config),
    'galaxy-transmission.svg': generateGalaxyTransmissionSvg(config),
  };
}
