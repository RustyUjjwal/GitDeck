import { MixtapeConfig } from '../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
} from '../shared/svgUtils';
import { AuroraPalette, buildAuroraAnimStyle, renderAuroraCardDefs } from './palette';

/**
 * 3. Tech Orbit + Grouped Glowing Chip Grid (aurora-stack.svg) — 860x356
 */
export function generateAuroraStackSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const W = 860;
  const H = 356;

  const genres = config.genres.filter((g) => g.name.trim()).slice(0, 6);
  const trackLangs = config.tracks
    .map((t) => t.language.trim())
    .filter(Boolean);
  const chipPool: string[] = [];
  const seen = new Set<string>();
  for (const name of [...genres.map((g) => g.name), ...trackLangs]) {
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    chipPool.push(name);
  }
  while (chipPool.length < 6) {
    chipPool.push(['TypeScript', 'React', 'Node.js', 'Python', 'SVG', 'Actions'][chipPool.length]);
  }

  const cx = 196;
  const cy = 196;
  const orbitNodes = [
    { label: truncate(chipPool[0], 10), rx: 126, ry: 44, angle: -24, cls: 'au-orbit-a', color: pal.cyan, hasMoons: true },
    { label: truncate(chipPool[1], 10), rx: 126, ry: 44, angle: 36, cls: 'au-orbit-b', color: pal.violet, hasMoons: false },
    { label: truncate(chipPool[2], 10), rx: 126, ry: 44, angle: 96, cls: 'au-orbit-c', color: pal.pink, hasMoons: false },
  ];

  const orbitsSvg = orbitNodes
    .map(
      (orb) => `<g transform="translate(${cx}, ${cy}) rotate(${orb.angle})">
        <ellipse cx="0" cy="0" rx="${orb.rx}" ry="${orb.ry}" fill="none" stroke="${orb.color}" stroke-opacity="0.45" stroke-width="1.35" stroke-dasharray="4 3" />
        <g class="${config.animateReels ? orb.cls : ''}">
          <circle cx="${orb.rx}" cy="0" r="14" fill="${pal.surfaceStrong}" stroke="${orb.color}" stroke-width="1.6" />
          <text x="${orb.rx}" y="3.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="7.5" font-weight="800" fill="${pal.ink}">${escapeXml(
            orb.label.slice(0, 3).toUpperCase()
          )}</text>
          ${
            orb.hasMoons
              ? `<circle cx="${orb.rx}" cy="-24" r="4" fill="${pal.pink}" />
                 <circle cx="${orb.rx + 22}" cy="10" r="3.2" fill="${pal.violet}" />`
              : ''
          }
        </g>
      </g>`
    )
    .join('\n  ');

  const groups = [
    { title: 'CORE STACK', color: pal.cyan, items: chipPool.slice(0, 4) },
    { title: 'ECOSYSTEM', color: pal.violet, items: chipPool.slice(4, 8).length > 0 ? chipPool.slice(4, 8) : chipPool.slice(0, 3) },
    { title: 'LANGUAGES & MIX', color: pal.pink, items: genres.slice(0, 4).map((g) => `${g.name} ${Math.max(0, Math.round(g.percent))}%`) },
  ];

  const chipsSvg = groups
    .map((group, gIdx) => {
      const gy = 84 + gIdx * 84;
      const pills = group.items
        .slice(0, 4)
        .map((label, cIdx) => {
          const px = 408 + cIdx * 105;
          const delay = ((gIdx * 4 + cIdx) * 0.32).toFixed(2);
          const animAttr = config.animateReels ? ` class="au-chip" style="animation-delay:${delay}s"` : '';
          return `<g>
            <rect${animAttr} x="${px}" y="${gy + 22}" width="98" height="34" rx="8" fill="${pal.surface}" stroke="${group.color}" stroke-width="1.2" stroke-opacity="0.65" />
            <text x="${px + 49}" y="${gy + 43}" text-anchor="middle" font-family="${MONO_STACK}" font-size="10.2" font-weight="700" fill="${pal.ink}">${escapeXml(
              truncate(label, 12)
            )}</text>
          </g>`;
        })
        .join('\n  ');
      return `<text x="408" y="${gy + 12}" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.2" fill="${group.color}">${escapeXml(group.title)}</text>\n  ${pills}`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech Orbit and Skill Chips">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auStack', W, H, pal, 18)}
  <defs>
    <radialGradient id="auCoreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.cyan}" stop-opacity="0.85" />
      <stop offset="55%" stop-color="${pal.violet}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <text x="32" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.2" fill="${pal.cyan}">04 // TECH ORBIT</text>
  <text x="828" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSubtle}">${genres.length} ACTIVE TECHNOLOGIES</text>

  <!-- Atom Orbit Core -->
  <circle cx="${cx}" cy="${cy}" r="56" fill="url(#auCoreGlow)" />
  ${orbitsSvg}
  <circle cx="${cx}" cy="${cy}" r="24" fill="${pal.surfaceStrong}" stroke="url(#auStackAuroraGrad)" stroke-width="2" />
  <circle cx="${cx}" cy="${cy}" r="7" fill="${pal.cyan}" />

  <!-- Divider -->
  <line x1="382" y1="68" x2="382" y2="326" stroke="${pal.border}" stroke-width="1" />

  <!-- Grouped Glowing Chip Grid -->
  ${chipsSvg}
</svg>`;
}

/**
 * 4. Swinging Holographic Lanyard ID Badge + Live Dashboard (aurora-badge.svg) — 860x382
 */
export function generateAuroraBadgeSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const W = 860;
  const H = 382;
  const displayName = truncate(config.displayName || config.username || 'Developer', 18);
  const username = truncate(config.username || 'developer', 18);
  const role = truncate(config.role || 'Developer', 22);
  const safeAvatar = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayName, username);

  const kpis = [
    { label: 'CONTRIBS', value: formatCompactCount(config.totalContributions), color: pal.cyan },
    { label: 'STARS', value: formatCompactCount(config.totalStars), color: pal.violet },
    { label: 'REPOS', value: formatCompactCount(config.repoCount), color: pal.pink },
    { label: 'FOLLOWERS', value: formatCompactCount(config.followers), color: pal.cyan },
  ];

  const kpisSvg = kpis
    .map((k, idx) => {
      const kx = 328 + idx * 127;
      return `<rect x="${kx}" y="66" width="117" height="66" rx="11" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
      <rect x="${kx}" y="66" width="117" height="3" rx="1.5" fill="${k.color}" />
      <text x="${kx + 14}" y="90" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${pal.inkMuted}">${k.label}</text>
      <text x="${kx + 14}" y="118" font-family="${MONO_STACK}" font-size="21" font-weight="800" fill="${pal.ink}">${escapeXml(
        k.value
      )}</text>`;
    })
    .join('\n  ');

  const topRepos = config.tracks.slice(0, 4);
  const maxMetric = Math.max(
    1,
    ...topRepos.map((t) => Math.max(0, t.stars || 0))
  );
  const barsSvg = topRepos
    .map((repo, idx) => {
      const by = 166 + idx * 32;
      const val = Math.max(0, repo.stars || 0);
      const ratio = val === 0 ? 0.14 : Math.max(0.18, val / maxMetric);
      const barW = Math.round(ratio * 282);
      return `<text x="342" y="${by + 15}" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.ink}">${escapeXml(
        truncate(repo.name, 16)
      )}</text>
      <rect x="492" y="${by + 4}" width="282" height="14" rx="7" fill="${pal.trackBg}" />
      <rect x="492" y="${by + 4}" width="${barW}" height="14" rx="7" fill="url(#auBadgeAuroraGrad)" />
      <text x="814" y="${by + 15}" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.cyan}">${formatCompactCount(
        val
      )}</text>`;
    })
    .join('\n  ');

  const nowNote = truncate(
    config.recentCommits[0] || `Building ${config.tracks[0]?.name || 'software'}`,
    54
  );

  // Barcode stripes
  const barcode = Array.from({ length: 18 }, (_, i) => {
    const bw = i % 3 === 0 ? 3 : i % 2 === 0 ? 1.5 : 2;
    return `<rect x="${96 + i * 7}" y="302" width="${bw}" height="18" fill="${pal.ink}" opacity="${i % 4 === 0 ? 0.85 : 0.5}" />`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Holographic ID Badge and Dashboard">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auBadge', W, H, pal, 18)}
  <defs>
    <clipPath id="auIdClip"><rect x="64" y="88" width="188" height="252" rx="14" /></clipPath>
    <clipPath id="auIdAvClip"><rect x="98" y="122" width="120" height="110" rx="10" /></clipPath>
    <linearGradient id="auFoilGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="${pal.isLight ? '0.45' : '0.24'}" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
  </defs>

  <text x="328" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.2" fill="${pal.violet}">05 // ID BADGE + DASHBOARD</text>
  <text x="828" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkSubtle}">PASS // VERIFIED</text>

  <!-- Swinging Lanyard ID Badge -->
  <g class="${config.animateReels ? 'au-badge-swing' : ''}">
    <!-- Strap -->
    <rect x="142" y="12" width="32" height="58" rx="4" fill="${pal.surfaceStrong}" stroke="${pal.borderStrong}" stroke-width="1" />
    <text x="158" y="47" text-anchor="middle" font-family="${MONO_STACK}" font-size="7.5" font-weight="800" letter-spacing="1.4" fill="${pal.cyan}">DEV</text>
    <!-- Metal clasp -->
    <rect x="148" y="66" width="20" height="18" rx="4" fill="${pal.metal}" />
    <rect x="136" y="80" width="44" height="12" rx="4" fill="${pal.surfaceStrong}" stroke="${pal.metal}" stroke-width="1.4" />

    <!-- Badge Body -->
    <g clip-path="url(#auIdClip)">
      <rect x="64" y="88" width="188" height="252" rx="14" fill="${pal.surface}" />
      <rect x="64" y="88" width="188" height="24" fill="url(#auBadgeAuroraGrad)" />
      <text x="158" y="104" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${pal.isLight ? '#ffffff' : '#0d0e16'}">CREATOR PASS</text>

      <!-- Portrait -->
      <g clip-path="url(#auIdAvClip)">
        ${
          safeAvatar
            ? `<image href="${escapeXml(safeAvatar)}" x="98" y="122" width="120" height="110" preserveAspectRatio="xMidYMid slice" />`
            : `<rect x="98" y="122" width="120" height="110" fill="${pal.surfaceAlt}" />
               <text x="158" y="189" text-anchor="middle" font-family="${SANS_STACK}" font-size="36" font-weight="800" fill="${pal.cyan}">${escapeXml(
                 initials
               )}</text>`
        }
      </g>
      <rect x="98" y="122" width="120" height="110" rx="10" fill="none" stroke="url(#auBadgeAuroraGrad)" stroke-width="1.8" />

      <!-- Gold EMV chip -->
      <rect x="80" y="246" width="28" height="20" rx="4" fill="${pal.gold}" fill-opacity="0.88" stroke="${pal.gold}" stroke-width="1" />
      <line x1="94" y1="246" x2="94" y2="266" stroke="${pal.bg}" stroke-opacity="0.5" stroke-width="1" />
      <line x1="80" y1="256" x2="108" y2="256" stroke="${pal.bg}" stroke-opacity="0.5" stroke-width="1" />

      <text x="116" y="255" font-family="${SANS_STACK}" font-size="12.5" font-weight="800" fill="${pal.ink}">${escapeXml(
        displayName
      )}</text>
      <text x="116" y="269" font-family="${MONO_STACK}" font-size="9" font-weight="600" fill="${pal.cyan}">@${escapeXml(
        username
      )}</text>
      <text x="158" y="290" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkMuted}">${escapeXml(
        role
      )}</text>
      ${barcode}

      <!-- Holographic foil sweep -->
      ${
        config.animateReels
          ? `<rect class="au-foil" x="64" y="88" width="56" height="252" fill="url(#auFoilGrad)" />`
          : ''
      }
    </g>
    <rect x="64" y="88" width="188" height="252" rx="14" fill="none" stroke="url(#auBadgeAuroraGrad)" stroke-width="1.8" />
  </g>

  <!-- Right Live Dashboard -->
  ${kpisSvg}

  <rect x="328" y="146" width="498" height="150" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
  <text x="342" y="160" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1" fill="${pal.inkSubtle}">TOP REPOSITORIES // STARS</text>
  ${barsSvg}

  <!-- Now panel -->
  <rect x="328" y="308" width="498" height="44" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.cyan}" stroke-opacity="0.45" stroke-width="1" />
  <circle class="au-rec" cx="348" cy="330" r="4.5" fill="${pal.cyan}" />
  <text x="362" y="334" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" fill="${pal.cyan}">NOW:</text>
  <text x="398" y="334" font-family="${SANS_STACK}" font-size="12" font-weight="600" fill="${pal.ink}">${escapeXml(
    nowNote
  )}</text>
</svg>`;
}
