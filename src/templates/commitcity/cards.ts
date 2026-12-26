import { MixtapeConfig } from '../../types/studio';
import {
  cleanDomain,
  escapeXml,
  formatCompactCount,
  getInitials,
  MONO_STACK,
  renderBioLines,
  sanitizeSvgAvatarDataUri,
  sanitizeSvgColor,
  SANS_STACK,
  truncate,
  wrapAllLines,
} from '../shared/svgUtils';
import { renderCommitCitySkyline, renderMiniIsoBuilding } from './cityIso';
import { buildCityAnimStyle, CommitCityPalette, renderCityBackdrop } from './palette';

function safeNum(v: number | undefined): number {
  return Number.isFinite(v) ? Math.max(0, Number(v)) : 0;
}

export function generateCityHeroSvg(config: MixtapeConfig, pal: CommitCityPalette): string {
  const W = 860;
  const bioLines = wrapAllLines(config.bio || '', 68);
  const extraBioH = Math.max(0, bioLines.length - 1) * 19;
  const H = 414 + extraBioH;
  const animate = config.animateReels !== false;

  const displayName = truncate(config.displayName || config.username || 'Developer', 28);
  const handle = `@${truncate(config.username || 'developer', 26)}`;
  const role = truncate(config.role || 'Software Engineer', 34);
  const location = truncate(config.location || '', 24);
  const avatarUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(config.displayName, config.username);

  const stats = [
    { label: 'COMMITS', value: formatCompactCount(safeNum(config.totalContributions)), color: pal.cyan },
    { label: 'STREAK', value: `${safeNum(config.currentStreak)}d`, color: pal.violet },
    { label: 'BEST', value: `${safeNum(config.longestStreak)}d`, color: pal.pink },
    { label: 'STARS', value: formatCompactCount(safeNum(config.totalStars)), color: pal.sky },
  ];

  const statsY = 128 + extraBioH;
  const skylineY = statsY + 56;
  const skylineH = H - skylineY - 22;

  const avatarMarkup = avatarUri
    ? `<clipPath id="ccHeroAvatarClip"><circle cx="58" cy="54" r="24" /></clipPath>
       <circle cx="58" cy="54" r="26" fill="none" stroke="url(#ccHeroAuroraGrad)" stroke-width="2" />
       <image href="${escapeXml(avatarUri)}" x="34" y="30" width="48" height="48" preserveAspectRatio="xMidYMid slice" clip-path="url(#ccHeroAvatarClip)" />`
    : `<circle cx="58" cy="54" r="25" fill="${pal.surfaceAlt}" stroke="url(#ccHeroAuroraGrad)" stroke-width="2" />
       <text x="58" y="60" text-anchor="middle" font-family="${SANS_STACK}" font-size="16" font-weight="800" fill="${pal.ink}">${escapeXml(initials)}</text>`;

  const statPills = stats
    .map((s, i) => {
      const px = 34 + i * 198;
      return `<g transform="translate(${px}, ${statsY})">
        <rect x="0" y="0" width="186" height="44" rx="10" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" opacity="${pal.isLight ? '0.96' : '0.88'}" />
        <rect x="10" y="10" width="4" height="24" rx="2" fill="${s.color}" />
        <text x="24" y="21" font-family="${MONO_STACK}" font-size="9" font-weight="600" letter-spacing="1.2" fill="${pal.inkSubtle}">${s.label}</text>
        <text x="24" y="36" font-family="${SANS_STACK}" font-size="15" font-weight="800" fill="${pal.ink}">${escapeXml(s.value)}</text>
      </g>`;
    })
    .join('\n    ');

  const metaParts = [role, location].filter(Boolean).join(' · ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayName)} — 3D Commit City">
  ${buildCityAnimStyle(animate)}
  ${renderCityBackdrop('ccHero', W, H, pal, 18, true)}

  <!-- Top Eyebrow & Live Pill -->
  <g transform="translate(96, 38)">
    <text x="0" y="0" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" letter-spacing="1.6" fill="${pal.cyan}">01 // 3D CONTRIBUTION SKYLINE</text>
  </g>
  <g transform="translate(698, 22)">
    <rect x="0" y="0" width="132" height="24" rx="12" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1" />
    <circle cx="14" cy="12" r="4" fill="${pal.pink}"${animate ? ' class="cc-beacon"' : ''} />
    <text x="25" y="15.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${pal.inkMuted}">52-WK SKYLINE</text>
  </g>

  ${avatarMarkup}

  <text x="96" y="65" font-family="${SANS_STACK}" font-size="28" font-weight="900" letter-spacing="-0.6" fill="${pal.ink}">${escapeXml(displayName)}</text>
  <text x="96" y="84" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.violet}">${escapeXml(handle)}${metaParts ? ` · ${escapeXml(metaParts)}` : ''}</text>

  <!-- Expandable Full Bio (never truncated) -->
  <g>
    ${renderBioLines(bioLines, {
      x: 34,
      startY: 111,
      lineHeight: 19,
      fontFamily: SANS_STACK,
      fontSize: 13,
      fill: pal.inkMuted,
      fontWeight: 500,
    })}
  </g>

  <!-- KPI Summary Strip -->
  ${statPills}

  <!-- 3D Isometric City Skyline -->
  ${renderCommitCitySkyline(config.weeklyBars, 26, skylineY, W - 52, skylineH, pal, animate)}

  <!-- Legend Footer -->
  <g transform="translate(34, ${H - 15})">
    <text x="0" y="0" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkSubtle}">HEIGHT = WEEKLY COMMITS · SPIRES = PEAK WEEKS</text>
    <g transform="translate(658, -8)">
      <text x="0" y="8" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkSubtle}">LOW</text>
      <rect x="26" y="0" width="12" height="9" rx="2" fill="${pal.dim}" />
      <rect x="42" y="0" width="12" height="9" rx="2" fill="${pal.sky}" />
      <rect x="58" y="0" width="12" height="9" rx="2" fill="${pal.violet}" />
      <rect x="74" y="0" width="12" height="9" rx="2" fill="${pal.cyan}" />
      <rect x="90" y="0" width="12" height="9" rx="2" fill="${pal.pink}" />
      <text x="108" y="8" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkSubtle}">PEAK</text>
    </g>
  </g>
</svg>`;
}

export function generateCityProjectsSvg(config: MixtapeConfig, pal: CommitCityPalette): string {
  const W = 860;
  const H = 316;
  const animate = config.animateReels !== false;
  const tracks = (Array.isArray(config.tracks) ? config.tracks : []).slice(0, 4);
  const maxStars = Math.max(1, ...tracks.map((t) => safeNum(t.stars)));

  const rows = tracks.length > 0
    ? tracks
        .map((t, i) => {
          const ry = 92 + i * 50;
          const stars = safeNum(t.stars);
          const barW = Math.max(10, Math.round((stars / maxStars) * 144));
          const langColor = sanitizeSvgColor(t.languageColor, pal.cyan);
          const repoName = truncate(t.name || `repo-${i + 1}`, 24);
          const desc = truncate(t.description || 'Featured repository build', 48);
          const lang = truncate(t.language || 'Code', 14);
          const idxLabel = String(i + 1).padStart(2, '0');

          return `<g transform="translate(28, ${ry})">
            <rect x="0" y="0" width="${W - 56}" height="42" rx="9" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
            <text x="16" y="25" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.pink}">${idxLabel}</text>
            <text x="44" y="19" font-family="${SANS_STACK}" font-size="13.5" font-weight="800" fill="${pal.ink}">${escapeXml(repoName)}</text>
            <text x="44" y="34" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">${escapeXml(desc)}</text>

            <rect x="442" y="11" width="112" height="20" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="0.9" />
            <circle cx="456" cy="21" r="4" fill="${langColor}" />
            <text x="466" y="24.5" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkMuted}">${escapeXml(lang)}</text>

            <rect x="578" y="16" width="144" height="10" rx="5" fill="${pal.trackBg}" />
            <rect x="578" y="16" width="${barW}" height="10" rx="5" fill="url(#ccProjAuroraGrad)"${animate ? ' class="cc-sweep"' : ''} />

            <text x="786" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.ink}">★ ${escapeXml(formatCompactCount(stars))}</text>
          </g>`;
        })
        .join('\n  ')
    : `<text x="430" y="185" text-anchor="middle" font-family="${MONO_STACK}" font-size="12" fill="${pal.inkSubtle}">Add repositories in the editor to populate the city directory.</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="City Projects Directory">
  ${buildCityAnimStyle(animate)}
  ${renderCityBackdrop('ccProj', W, H, pal, 16, false)}

  <text x="28" y="36" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" letter-spacing="1.6" fill="${pal.violet}">02 // CITY DIRECTORY — FEATURED REPOS</text>
  <text x="28" y="60" font-family="${SANS_STACK}" font-size="22" font-weight="900" letter-spacing="-0.4" fill="${pal.ink}">Landmark Builds &amp; Star Gauges</text>
  <text x="832" y="36" text-anchor="end" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkSubtle}">${escapeXml(String(safeNum(config.repoCount)))} REPOS</text>

  <g transform="translate(28, 82)" font-family="${MONO_STACK}" font-size="9" letter-spacing="1.1" fill="${pal.inkSubtle}">
    <text x="16" y="0">#</text>
    <text x="44" y="0">REPOSITORY</text>
    <text x="442" y="0">LANGUAGE</text>
    <text x="578" y="0">STAR INTENSITY</text>
    <text x="786" y="0" text-anchor="end">STARS</text>
  </g>

  ${rows}
</svg>`;
}

export function generateCityDistrictsSvg(config: MixtapeConfig, pal: CommitCityPalette): string {
  const W = 422;
  const H = 300;
  const animate = config.animateReels !== false;
  const genres = (Array.isArray(config.genres) ? config.genres : []).slice(0, 5);
  const maxPct = Math.max(1, ...genres.map((g) => safeNum(g.percent)));

  const districtPalette = [pal.cyan, pal.violet, pal.pink, pal.sky, pal.inkMuted];
  const baseY = 182;
  const towerHalfW = 20;
  const stepX = genres.length > 1 ? Math.min(72, 288 / (genres.length - 1)) : 0;
  const totalSpan = genres.length > 1 ? stepX * (genres.length - 1) : 0;
  const startX = (W - totalSpan) / 2;

  // Max tower height 78 + roof halfD (10.4) + spire (14.7) = 103.1 -> peak at y=78.9 (20px below title)
  const towers = genres
    .map((g, i) => {
      const pct = safeNum(g.percent);
      const h = 20 + (pct / maxPct) * 58;
      const accent = sanitizeSvgColor(g.color, districtPalette[i % districtPalette.length]);
      const cx = genres.length === 1 ? W / 2 : startX + i * stepX;
      return renderMiniIsoBuilding(cx, baseY, towerHalfW, h, accent, pal, animate, i);
    })
    .join('\n  ');

  const legend = genres
    .map((g, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const lx = 24 + col * 194;
      const ly = 222 + row * 23;
      const accent = sanitizeSvgColor(g.color, districtPalette[i % districtPalette.length]);
      const label = truncate(g.name || 'Lang', 14);
      const pct = `${Math.round(safeNum(g.percent))}%`;
      return `<g transform="translate(${lx}, ${ly})">
        <rect x="0" y="-9" width="9" height="9" rx="2.5" fill="${accent}" />
        <text x="16" y="-1" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="${pal.ink}">${escapeXml(label)}</text>
        <text x="176" y="-1" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.inkMuted}">${escapeXml(pct)}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Language Districts">
  ${buildCityAnimStyle(animate)}
  ${renderCityBackdrop('ccDist', W, H, pal, 16, false)}

  <text x="24" y="32" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${pal.cyan}">03 // LANGUAGE DISTRICTS</text>
  <text x="24" y="54" font-family="${SANS_STACK}" font-size="18" font-weight="900" fill="${pal.ink}">Stack Skyline</text>

  <line x1="24" y1="196" x2="${W - 24}" y2="196" stroke="${pal.border}" stroke-width="1" />
  ${towers || `<text x="${W / 2}" y="138" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" fill="${pal.inkSubtle}">No languages yet</text>`}

  ${legend}
</svg>`;
}

export function generateCityMetricsSvg(config: MixtapeConfig, pal: CommitCityPalette): string {
  const W = 422;
  const H = 300;
  const animate = config.animateReels !== false;

  const metrics = [
    { label: 'COMMITS', raw: safeNum(config.totalContributions), display: formatCompactCount(safeNum(config.totalContributions)), ratio: Math.min(1, Math.max(0.18, Math.log10(safeNum(config.totalContributions) + 1) / 3.4)), color: pal.cyan },
    { label: 'STREAK', raw: safeNum(config.currentStreak), display: `${safeNum(config.currentStreak)}d`, ratio: Math.min(1, Math.max(0.14, safeNum(config.currentStreak) / 60)), color: pal.violet },
    { label: 'LONGEST', raw: safeNum(config.longestStreak), display: `${safeNum(config.longestStreak)}d`, ratio: Math.min(1, Math.max(0.16, safeNum(config.longestStreak) / 100)), color: pal.pink },
    { label: 'REPOS', raw: safeNum(config.repoCount), display: formatCompactCount(safeNum(config.repoCount)), ratio: Math.min(1, Math.max(0.15, safeNum(config.repoCount) / 80)), color: pal.sky },
  ];

  const trackH = 148;
  const topY = 82;

  const ticks = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const ty = topY + trackH * (1 - f);
      return `<line x1="28" y1="${ty.toFixed(1)}" x2="${W - 28}" y2="${ty.toFixed(1)}" stroke="${pal.border}" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.65" />`;
    })
    .join('\n  ');

  const bars = metrics
    .map((m, i) => {
      const bx = 52 + i * 86;
      const barH = Math.round(trackH * m.ratio);
      const by = topY + trackH - barH;
      return `<g>
        <rect x="${bx}" y="${topY}" width="46" height="${trackH}" rx="8" fill="${pal.trackBg}" stroke="${pal.border}" stroke-width="0.9" />
        <rect x="${bx}" y="${by}" width="46" height="${barH}" rx="8" fill="${m.color}" opacity="${pal.isLight ? '0.88' : '0.84'}"${animate ? ' class="cc-tower"' : ''} />
        <rect x="${bx + 6}" y="${by + 6}" width="34" height="4" rx="2" fill="${pal.ink}" opacity="0.45" />
        <text x="${bx + 23}" y="${topY + trackH + 22}" text-anchor="middle" font-family="${SANS_STACK}" font-size="14" font-weight="900" fill="${pal.ink}">${escapeXml(m.display)}</text>
        <text x="${bx + 23}" y="${topY + trackH + 37}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="0.9" fill="${pal.inkSubtle}">${m.label}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Skyline Elevation Metrics">
  ${buildCityAnimStyle(animate)}
  ${renderCityBackdrop('ccMet', W, H, pal, 16, false)}

  <text x="24" y="34" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${pal.pink}">04 // ELEVATION METRICS</text>
  <text x="24" y="56" font-family="${SANS_STACK}" font-size="18" font-weight="900" fill="${pal.ink}">Tower Telemetry</text>

  ${ticks}
  ${bars}
</svg>`;
}

export function generateCityConnectSvg(config: MixtapeConfig, pal: CommitCityPalette): string {
  const W = 860;
  const H = 184;
  const animate = config.animateReels !== false;
  const displayName = truncate(config.displayName || config.username || 'Developer', 28);
  const handle = `@${truncate(config.username || 'developer', 24)}`;
  const role = truncate(config.role || 'Software Engineer', 30);
  const location = truncate(config.location || '', 24);
  const website = cleanDomain(config.website || '');
  const avatarUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(config.displayName, config.username);

  // Subtle decorative skyline silhouette along bottom right
  const skylineBars = [
    [556, 36, 22], [582, 58, 26], [612, 44, 18], [634, 82, 28],
    [666, 62, 22], [692, 98, 30], [726, 48, 24], [754, 72, 26],
    [784, 54, 22], [810, 40, 22],
  ]
    .map(
      ([sx, sh, sw], idx) =>
        `<rect x="${sx}" y="${H - sh}" width="${sw}" height="${sh}" rx="2" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="0.9" opacity="${idx % 2 === 0 ? '0.92' : '0.72'}" />` +
        `<rect x="${sx + 4}" y="${H - sh + 7}" width="${sw - 8}" height="3" rx="1" fill="${idx % 3 === 0 ? pal.cyan : idx % 3 === 1 ? pal.violet : pal.pink}" opacity="0.7" />`
    )
    .join('\n  ');

  const avatarMarkup = avatarUri
    ? `<clipPath id="ccFootAvatarClip"><circle cx="72" cy="92" r="32" /></clipPath>
       <circle cx="72" cy="92" r="35" fill="none" stroke="url(#ccFootAuroraGrad)" stroke-width="2.2" />
       <image href="${escapeXml(avatarUri)}" x="40" y="60" width="64" height="64" preserveAspectRatio="xMidYMid slice" clip-path="url(#ccFootAvatarClip)" />`
    : `<circle cx="72" cy="92" r="34" fill="${pal.surfaceAlt}" stroke="url(#ccFootAuroraGrad)" stroke-width="2.2" />
       <text x="72" y="99" text-anchor="middle" font-family="${SANS_STACK}" font-size="20" font-weight="800" fill="${pal.ink}">${escapeXml(initials)}</text>`;

  const metaChips = [
    location ? `LOC · ${location}` : '',
    website ? `WEB · ${truncate(website, 28)}` : '',
    `REPOS · ${safeNum(config.repoCount)}`,
  ].filter(Boolean);

  const chipMarkup = metaChips
    .map((label, i) => {
      const cx = 128 + i * 168;
      return `<g transform="translate(${cx}, 118)">
        <rect x="0" y="0" width="158" height="24" rx="7" fill="${pal.surface}" stroke="${pal.border}" stroke-width="0.9" />
        <text x="10" y="15.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}">${escapeXml(truncate(label, 21))}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Connect with ${escapeXml(displayName)}">
  ${buildCityAnimStyle(animate)}
  ${renderCityBackdrop('ccFoot', W, H, pal, 16, true)}

  ${skylineBars}

  ${avatarMarkup}

  <text x="128" y="54" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.5" fill="${pal.cyan}">05 // CONNECT AT NIGHTFALL</text>
  <text x="128" y="84" font-family="${SANS_STACK}" font-size="24" font-weight="900" letter-spacing="-0.4" fill="${pal.ink}">${escapeXml(displayName)}</text>
  <text x="128" y="104" font-family="${MONO_STACK}" font-size="11.5" fill="${pal.violet}">${escapeXml(handle)} · ${escapeXml(role)}</text>

  ${chipMarkup}

  <g transform="translate(702, 24)">
    <rect x="0" y="0" width="132" height="24" rx="12" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1" />
    <circle cx="14" cy="12" r="4" fill="${pal.cyan}"${animate ? ' class="cc-beacon"' : ''} />
    <text x="25" y="15.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${pal.inkMuted}">CITY ONLINE</text>
  </g>
</svg>`;
}
