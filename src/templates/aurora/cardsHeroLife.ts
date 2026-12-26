import { MixtapeConfig } from '../../types/studio';
import {
  cleanDomain,
  escapeXml,
  formatCompactCount,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
  wrapAllLines,
} from '../shared/svgUtils';
import { AuroraPalette, buildAuroraAnimStyle, renderAuroraCardDefs } from './palette';

function renderCornerBrackets(x: number, y: number, w: number, h: number, color: string): string {
  const L = 18;
  return `<path d="M${x} ${y + L} V${y} H${x + L} M${x + w - L} ${y} H${x + w} V${y + L} M${x} ${y + h - L} V${y + h} H${x + L} M${x + w - L} ${y + h} H${x + w} V${y + h - L}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`;
}

/**
 * 1. Camera Viewfinder Hero Card (aurora-hero.svg) — 860x340+ (full-bio expandable)
 */
export function generateAuroraHeroSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const bioLines = wrapAllLines(config.bio || '', 48);
  const extraBioH = Math.max(0, bioLines.length - 2) * 20;
  const W = 860;
  const H = 340 + extraBioH;

  const displayName = truncate(config.displayName || config.username || 'Developer', 22);
  const username = truncate(config.username || 'developer', 24);
  const roleText = truncate(config.role || 'Full-Stack Developer', 38);
  const locationText = truncate(config.location || 'Earth', 22);
  const safeAvatar = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayName, username);
  const clipName = `${username.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'intro'}.mp4`;

  const vfX = 540;
  const vfY = 34 + Math.round(extraBioH / 2);
  const vfW = 286;
  const vfH = 272;

  const reposLabel = `${formatCompactCount(config.repoCount)} repos`;
  const starsLabel = `${formatCompactCount(config.totalStars)} stars`;
  const metaY = 272 + extraBioH;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(
    displayName
  )} Aurora Glass Hero">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auHero', W, H, pal, 18)}
  <defs>
    <clipPath id="auHeroPortClip">
      <rect x="${vfX + 12}" y="${vfY + 12}" width="${vfW - 24}" height="${vfH - 46}" rx="12" />
    </clipPath>
    <linearGradient id="auHeroVig" x1="0%" y1="60%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${pal.bg}" stop-opacity="0" />
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0.72" />
    </linearGradient>
  </defs>

  <!-- Open to collabs pill -->
  <rect x="34" y="34" width="160" height="26" rx="13" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-opacity="0.55" stroke-width="1" />
  <circle class="au-rec" cx="50" cy="47" r="4" fill="${pal.cyan}" />
  <text x="62" y="51" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" letter-spacing="0.6" fill="${pal.cyan}">OPEN TO COLLABS</text>

  <!-- Greeting + Gradient Display Name -->
  <text x="34" y="92" font-family="${MONO_STACK}" font-size="13.5" font-weight="600" fill="${pal.inkMuted}">&gt; Hi there, I&apos;m<tspan class="au-cursor" fill="${pal.cyan}">_</tspan></text>
  <text x="34" y="146" font-family="${SANS_STACK}" font-size="44" font-weight="800" letter-spacing="-1.2" fill="url(#auHeroAuroraGrad)">${escapeXml(
    displayName
  )}</text>

  <!-- Role chip line -->
  <text x="34" y="178" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.violet}">${escapeXml(
    roleText
  )}</text>

  <!-- Full bio (never truncated) -->
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="34" y="${210 + idx * 20}" font-family="${SANS_STACK}" font-size="13.8" font-weight="500" fill="${pal.inkMuted}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}

  <!-- Meta row with drawn vector icons -->
  <g transform="translate(34, ${metaY})">
    <path d="M7 1.5C4.5 1.5 2.5 3.5 2.5 6C2.5 9.2 7 13.5 7 13.5C7 13.5 11.5 9.2 11.5 6C11.5 3.5 9.5 1.5 7 1.5Z M7 7.6A1.7 1.7 0 1 1 7 4.2A1.7 1.7 0 0 1 7 7.6Z" fill="none" stroke="${pal.cyan}" stroke-width="1.25" />
    <text x="19" y="11" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.ink}">${escapeXml(
      locationText
    )}</text>

    <g transform="translate(158, 0)">
      <rect x="0" y="2.5" width="12" height="10" rx="2" fill="none" stroke="${pal.violet}" stroke-width="1.25" />
      <path d="M0 5.8 H12" stroke="${pal.violet}" stroke-width="1.2" />
      <text x="19" y="11" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.ink}">${escapeXml(
        reposLabel
      )}</text>
    </g>

    <g transform="translate(274, 0)">
      <path d="M7 1.5 L8.7 5 L12.5 5.5 L9.7 8.1 L10.4 11.9 L7 10.1 L3.6 11.9 L4.3 8.1 L1.5 5.5 L5.3 5 Z" fill="none" stroke="${pal.pink}" stroke-width="1.25" stroke-linejoin="round" />
      <text x="19" y="11" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${pal.ink}">${escapeXml(
        starsLabel
      )}</text>
    </g>
  </g>
  <text x="34" y="${metaY + 34}" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkSubtle}">@${escapeXml(
    username
  )} · ${escapeXml(cleanDomain(config.website) || `github.com/${username}`)}</text>

  <!-- Camera Viewfinder Frame -->
  <rect x="${vfX}" y="${vfY}" width="${vfW}" height="${vfH}" rx="16" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.2" />
  <g clip-path="url(#auHeroPortClip)">
    ${
      safeAvatar
        ? `<image href="${escapeXml(safeAvatar)}" x="${vfX + 12}" y="${vfY + 12}" width="${vfW - 24}" height="${vfH - 46}" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="${vfX + 12}" y="${vfY + 12}" width="${vfW - 24}" height="${vfH - 46}" fill="${pal.surfaceAlt}" />
           <circle cx="${vfX + vfW / 2}" cy="${vfY + 114}" r="54" fill="${pal.surfaceStrong}" stroke="url(#auHeroAuroraGrad)" stroke-width="2.5" />
           <text x="${vfX + vfW / 2}" y="${vfY + 126}" text-anchor="middle" font-family="${SANS_STACK}" font-size="38" font-weight="800" fill="${pal.ink}">${escapeXml(
             initials
           )}</text>`
    }
    <rect x="${vfX + 12}" y="${vfY + 12}" width="${vfW - 24}" height="${vfH - 46}" fill="url(#auHeroVig)" />
  </g>

  ${renderCornerBrackets(vfX + 20, vfY + 20, vfW - 40, vfH - 62, pal.cyan)}

  <!-- REC badge + filename -->
  <rect x="${vfX + 26}" y="${vfY + 26}" width="54" height="20" rx="10" fill="${pal.bg}" fill-opacity="0.78" stroke="${pal.pink}" stroke-opacity="0.6" stroke-width="1" />
  <circle class="au-rec" cx="${vfX + 38}" cy="${vfY + 36}" r="3.5" fill="${pal.pink}" />
  <text x="${vfX + 46}" y="${vfY + 39.5}" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" fill="${pal.ink}">REC</text>

  <text x="${vfX + vfW - 26}" y="${vfY + 40}" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.ink}" opacity="0.86">${escapeXml(
    truncate(clipName, 18)
  )}</text>

  <!-- Scrubber bar synced to loop -->
  <rect x="${vfX + 16}" y="${vfY + vfH - 22}" width="${vfW - 86}" height="6" rx="3" fill="${pal.trackBg}" />
  <rect class="au-scrub" x="${vfX + 16}" y="${vfY + vfH - 22}" width="${vfW - 86}" height="6" rx="3" fill="url(#auHeroAuroraGrad)" />
  <text x="${vfX + vfW - 16}" y="${vfY + vfH - 15.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkMuted}">00:04</text>
</svg>`;
}

/**
 * 2a. What I Build Half-Width Card (aurora-build.svg) — 422x320
 */
export function generateAuroraBuildSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const W = 422;
  const H = 320;
  const username = truncate(config.username || 'developer', 18);
  const g0 = truncate(config.genres[0]?.name || 'Frontend', 16);
  const g1 = truncate(config.genres[1]?.name || 'Systems', 16);
  const g2 = truncate(config.genres[2]?.name || 'Tooling', 16);

  const capabilities = [
    {
      title: `${g0} Architecture`,
      sub: truncate(config.tracks[0]?.description || 'Clean modular interfaces and fast UX', 38),
      accent: pal.cyan,
      glyph: '<path d="M5 9 L9 5 M5 9 L9 13 M15 5 L19 9 L15 13" fill="none" stroke="' + pal.cyan + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />',
    },
    {
      title: `${g1} Engineering`,
      sub: truncate(config.tracks[1]?.description || 'Reliable APIs, workflows, and automation', 38),
      accent: pal.violet,
      glyph: '<rect x="5" y="4" width="14" height="10" rx="2" fill="none" stroke="' + pal.violet + '" stroke-width="1.8" /><path d="M9 14 V17 H15" stroke="' + pal.violet + '" stroke-width="1.6" stroke-linecap="round" />',
    },
    {
      title: `${g2} & Open Source`,
      sub: truncate(config.tracks[2]?.description || 'Shipping practical developer utilities', 38),
      accent: pal.pink,
      glyph: '<polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="none" stroke="' + pal.pink + '" stroke-width="1.7" stroke-linejoin="round" />',
    },
  ];

  const rowsSvg = capabilities
    .map((cap, idx) => {
      const y = 96 + idx * 66;
      return `<g transform="translate(26, ${y})">
        <rect x="0" y="0" width="370" height="54" rx="11" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
        <rect x="12" y="11" width="32" height="32" rx="8" fill="${cap.accent}" fill-opacity="0.14" stroke="${cap.accent}" stroke-opacity="0.55" stroke-width="1" />
        <g transform="translate(16, 17)">${cap.glyph}</g>
        <text x="56" y="24" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${pal.ink}">${escapeXml(
        cap.title
      )}</text>
        <text x="56" y="41" font-family="${SANS_STACK}" font-size="11" fill="${pal.inkMuted}">${escapeXml(
        cap.sub
      )}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="What I Build">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auBuild', W, H, pal, 16)}

  <!-- Fake browser header -->
  <rect x="18" y="18" width="386" height="34" rx="9" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
  <circle cx="34" cy="35" r="4" fill="${pal.pink}" />
  <circle cx="48" cy="35" r="4" fill="${pal.gold}" />
  <circle cx="62" cy="35" r="4" fill="${pal.cyan}" />
  <rect x="80" y="25" width="312" height="20" rx="5" fill="${pal.surfaceAlt}" />
  <text x="92" y="39" font-family="${MONO_STACK}" font-size="10.2" fill="${pal.inkMuted}">github.com/${escapeXml(
    username
  )}<tspan class="au-cursor" fill="${pal.cyan}">|</tspan></text>

  <text x="26" y="78" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.2" fill="${pal.cyan}">02 // WHAT I BUILD</text>
  ${rowsSvg}
</svg>`;
}

/**
 * 2b. Hobbies & Daily Rhythm Carousel Half-Width Card (aurora-life.svg) — 422x320
 */
export function generateAuroraLifeSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const W = 422;
  const H = 320;
  const commits = config.recentCommits.filter((c) => c.trim().length > 0);
  const slides = [
    truncate(commits[0] || `Building ${config.tracks[0]?.name || 'open source tools'}`, 44),
    truncate(commits[1] || `Exploring ${config.genres[0]?.name || 'modern architectures'}`, 44),
    truncate(commits[2] || `Refining craft & developer workflows`, 44),
  ];

  const contribsPct = Math.min(1, Math.max(0.12, (config.totalContributions || 0) / 1000));
  const streakPct = Math.min(1, Math.max(0.12, (config.longestStreak || 0) / 30));
  const repoPct = Math.min(1, Math.max(0.15, (config.repoCount || 0) / 40));

  const rings = [
    { label: 'COMMITS', value: formatCompactCount(config.totalContributions), pct: contribsPct, color: pal.cyan },
    { label: 'BEST STREAK', value: `${Math.max(0, Math.round(config.longestStreak || 0))}d`, pct: streakPct, color: pal.violet },
    { label: 'REPOS', value: formatCompactCount(config.repoCount), pct: repoPct, color: pal.pink },
  ];

  const r = 28;
  const circ = 2 * Math.PI * r;

  const ringsSvg = rings
    .map((ring, idx) => {
      const cx = 86 + idx * 125;
      const cy = 240;
      const dash = (circ * ring.pct).toFixed(1);
      return `<g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${pal.trackBg}" stroke-width="6.5" />
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ring.color}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${dash} ${circ.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" />
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="13" font-weight="800" fill="${pal.ink}">${escapeXml(
        ring.value
      )}</text>
        <text x="${cx}" y="${cy + 46}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${pal.inkMuted}">${ring.label}</text>
      </g>`;
    })
    .join('\n  ');

  const segClasses = ['au-seg-1', 'au-seg-2', 'au-seg-3'];
  const slideClasses = ['au-slide-1', 'au-slide-2', 'au-slide-3'];
  const slideTitles = ['CURRENT FOCUS', 'RECENT SIGNAL', 'SHIPPING LOG'];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hobbies and daily rhythm carousel">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auLife', W, H, pal, 16)}

  <text x="26" y="38" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.2" fill="${pal.pink}">03 // DAILY RHYTHM</text>
  <text x="396" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkSubtle}">STORY REEL</text>

  <!-- Instagram-style story progress bars -->
  ${[0, 1, 2]
    .map((i) => {
      const sx = 26 + i * 126;
      return `<rect x="${sx}" y="52" width="118" height="4" rx="2" fill="${pal.trackBg}" />
      <rect class="${config.animateReels ? segClasses[i] : ''}" x="${sx}" y="52" width="118" height="4" rx="2" fill="url(#auLifeAuroraGrad)" />`;
    })
    .join('\n  ')}

  <!-- Carousel slide container -->
  <rect x="26" y="70" width="370" height="106" rx="12" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
  ${slides
    .map((text, i) => {
      const cls = config.animateReels ? ` class="${slideClasses[i]}"` : i === 0 ? '' : ' opacity="0"';
      return `<g${cls}>
        <rect x="42" y="86" width="108" height="20" rx="10" fill="${pal.surfaceAlt}" stroke="${i === 0 ? pal.cyan : i === 1 ? pal.violet : pal.pink}" stroke-opacity="0.6" stroke-width="1" />
        <text x="96" y="99.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="0.6" fill="${pal.ink}">${slideTitles[i]}</text>
        <text x="42" y="132" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${pal.ink}">${escapeXml(
        text
      )}</text>
        <text x="42" y="156" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkSubtle}">Slide 0${i + 1} / 03 · auto-synced from profile</text>
      </g>`;
    })
    .join('\n  ')}

  <!-- Three daily rings -->
  ${ringsSvg}
</svg>`;
}
