import { MixtapeConfig } from '../../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
  wrapAllLines,
} from '../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderCornerBrackets, renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierHeroSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const bioLines = wrapAllLines(
    config.bio || 'Engineering full-stack platforms, developer tools, and applied intelligence systems.',
    54
  );
  const extraBioH = Math.max(0, bioLines.length - 2) * 18;
  const W = 860;
  const H = 336 + extraBioH;
  const displayNameRaw = (config.displayName || config.username || 'Developer').trim();
  const parts = displayNameRaw.split(/\s+/).filter(Boolean);
  const line1Raw = (parts[0] || 'DEVELOPER').toUpperCase();
  const line2Raw = (parts.slice(1).join(' ') || config.username || 'DEV').toUpperCase();
  const line1 = truncate(line1Raw, 12);
  const line2 = truncate(line2Raw, 12);

  const role = truncate(config.role || 'Full-Stack & AI Engineer', 30);
  const location = truncate((config.location || 'REMOTE').toUpperCase(), 20);
  const topGenres = config.genres
    .slice(0, 3)
    .map((g) => truncate(g.name, 14))
    .filter(Boolean);
  const stackInline = topGenres.length > 0 ? topGenres.join(' · ') : 'TypeScript · React · AI';

  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayNameRaw, config.username);
  const yearsText = `${Math.max(1, config.yearsActive || 1)}+ YRS ACTIVE`;
  const starsText = `${formatCompactCount(config.totalStars)} STARS`;
  const reposText = `${formatCompactCount(config.repoCount)} REPOS`;
  const contribsText = `${formatCompactCount(config.totalContributions)} CONTRIBS`;

  const animCss = config.animateReels
    ? `<style>
        @keyframes dsPulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.86); } }
        @keyframes dsScanBar { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.85; } }
        .ds-dot { transform-box: fill-box; transform-origin: center; animation: dsPulseDot 2.2s ease-in-out infinite; }
        .ds-scan { animation: dsScanBar 3.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ds-dot, .ds-scan { animation: none !important; } }
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeXml(displayNameRaw)} Apex Dossier Hero">
  ${animCss}
  ${renderDossierBackdrop('dsHero', W, H, pal, 14)}
  <defs>
    <clipPath id="dsHeroAvClip">
      <rect x="614" y="54" width="210" height="202" rx="10" />
    </clipPath>
    <linearGradient id="dsHeroAvFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="62%" stop-color="${pal.bg}" stop-opacity="0" />
      <stop offset="100%" stop-color="${pal.bgDeep}" stop-opacity="${pal.isLight ? '0.68' : '0.92'}" />
    </linearGradient>
  </defs>

  <!-- Subtle Aura Blobs -->
  <ellipse cx="718" cy="145" rx="155" ry="125" fill="url(#dsHeroAmberGlow)" />
  <ellipse cx="265" cy="148" rx="220" ry="120" fill="url(#dsHeroCyanGlow)" />

  <!-- Top Telemetry Header Bar -->
  <rect x="2" y="2" width="${W - 4}" height="34" rx="12" fill="${pal.surface}" opacity="0.92" />
  <line x1="2" y1="36" x2="${W - 2}" y2="36" stroke="${pal.border}" stroke-width="1" />
  <circle cx="24" cy="19" r="3.5" fill="${pal.crimson}" />
  <text x="35" y="22.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">00 //</tspan> ${escapeXml(role.toUpperCase())}</text>
  <text x="790" y="22.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${pal.inkSubtle}">${escapeXml(location)}</text>
  ${renderSignalBars(802, 17, pal)}

  <!-- Status Pill -->
  <g transform="translate(26, 52)">
    <rect x="0" y="0" width="136" height="22" rx="11" fill="${pal.pillBg}" stroke="${pal.pillBorder}" stroke-width="1" />
    <circle cx="13" cy="11" r="3.5" fill="${pal.cyan}" class="ds-dot" />
    <text x="24" y="14.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.1" fill="${pal.cyan}">OPEN TO COLLAB</text>
  </g>

  <!-- Left Identity Stack -->
  <text x="26" y="96" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="1.8" fill="${pal.inkMuted}">HI THERE, I&apos;M</text>

  <text x="24" y="140" font-family="${SANS_STACK}" font-size="45" font-weight="900" letter-spacing="-1.2" fill="${pal.ink}">${escapeXml(line1)}</text>
  <text x="24" y="182" font-family="${SANS_STACK}" font-size="45" font-weight="900" letter-spacing="-1.2" fill="${pal.cyan}">${escapeXml(line2)}</text>

  <!-- Stacked Motto Beside Name -->
  <text x="342" y="158" font-family="${SANS_STACK}" font-size="15.5" font-weight="900" letter-spacing="0.4" fill="${pal.inkMuted}">BUILD.</text>
  <text x="342" y="177" font-family="${SANS_STACK}" font-size="15.5" font-weight="900" letter-spacing="0.4" fill="${pal.ink}">BEYOND.</text>

  <!-- Role + Stack Highlight Strip -->
  <rect x="26" y="198" width="546" height="26" rx="5" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
  <rect x="26" y="198" width="3.5" height="26" rx="1.5" fill="${pal.cyan}" />
  <text x="38" y="215" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${pal.ink}">${escapeXml(truncate(role, 26))} <tspan fill="${pal.cyan}"> · </tspan> <tspan font-weight="600" fill="${pal.cyan}">${escapeXml(truncate(stackInline, 42))}</tspan></text>

  <!-- Bio -->
  ${bioLines
    .map(
      (line, idx) =>
        `<text x="26" y="${246 + idx * 18}" font-family="${SANS_STACK}" font-size="12.5" fill="${
          idx === 0 ? pal.inkBody : pal.inkMuted
        }">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Right Portrait Card -->
  <rect x="610" y="50" width="218" height="214" rx="12" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1.3" />
  <ellipse cx="719" cy="148" rx="88" ry="88" fill="url(#dsHeroAmberGlow)" />
  <g clip-path="url(#dsHeroAvClip)">
    ${
      safeUri
        ? `<image href="${escapeXml(safeUri)}" x="614" y="54" width="210" height="202" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="614" y="54" width="210" height="202" fill="${pal.surfaceAlt}" />
           <circle cx="719" cy="145" r="54" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-width="1.5" />
           <text x="719" y="160" text-anchor="middle" font-family="${SANS_STACK}" font-size="40" font-weight="900" fill="${pal.cyan}">${escapeXml(initials)}</text>`
    }
    <rect x="614" y="54" width="210" height="202" fill="url(#dsHeroAvFade)" />
  </g>
  ${renderCornerBrackets(614, 54, 210, 202, pal.cyan, 11)}
  <!-- Portrait Footer Overlay -->
  <rect x="622" y="228" width="194" height="26" rx="5" fill="${pal.bgDeep}" opacity="0.88" stroke="${pal.border}" stroke-width="0.9" />
  <circle cx="634" cy="241" r="3" fill="${pal.amber}" />
  <text x="644" y="244.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="#f8fafc">${escapeXml(truncate(role.toUpperCase(), 20))}</text>
  <rect x="795" y="239" width="6" height="3.5" rx="1" fill="${pal.crimson}" class="ds-scan" />
  <rect x="803" y="239" width="6" height="3.5" rx="1" fill="${pal.cyan}" />

  <!-- Bottom 4-Badge Telemetry Footer -->
  <line x1="26" y1="${286 + extraBioH}" x2="834" y2="${286 + extraBioH}" stroke="${pal.border}" stroke-width="1" />
  <g transform="translate(26, ${297 + extraBioH})">
    <rect x="0" y="0" width="188" height="26" rx="6" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
    <circle cx="13" cy="13" r="3.5" fill="${pal.crimson}" />
    <text x="24" y="16.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkBody}">${escapeXml(truncate(location, 18))}</text>

    <rect x="202" y="0" width="188" height="26" rx="6" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
    <circle cx="215" cy="13" r="3.5" fill="${pal.cyan}" />
    <text x="226" y="16.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkBody}">${escapeXml(yearsText)}</text>

    <rect x="404" y="0" width="196" height="26" rx="6" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
    <circle cx="417" cy="13" r="3.5" fill="${pal.amber}" />
    <text x="428" y="16.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkBody}">${escapeXml(contribsText)}</text>

    <rect x="614" y="0" width="194" height="26" rx="6" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
    <circle cx="627" cy="13" r="3.5" fill="${pal.blue}" />
    <text x="638" y="16.5" font-family="${MONO_STACK}" font-size="10" font-weight="700" fill="${pal.inkBody}">${escapeXml(starsText)} · ${escapeXml(reposText)}</text>
  </g>
</svg>`;
}
