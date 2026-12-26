import { MixtapeConfig } from '../../../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  getInitials,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
} from '../../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderCornerBrackets, renderDossierBackdrop } from './shared';

export function generateDossierImpactSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const W = 860;
  const H = 378;
  const displayName = truncate(config.displayName || config.username || 'Developer', 20);
  const role = truncate(config.role || 'Full-Stack & AI Engineer', 28);
  const initials = getInitials(displayName, config.username);
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const passNum = String((hashSeed(config.username || 'dev') % 89999) + 10000);

  // Barcode bars generated deterministically from username
  const barcodeSeed = hashSeed(config.username || 'dossier');
  let bx = 68;
  const bars: string[] = [];
  for (let i = 0; i < 34; i++) {
    const bit = ((barcodeSeed >> (i % 24)) ^ (i * 7)) & 3;
    const bw = bit === 0 ? 1.5 : bit === 1 ? 2.8 : 2;
    if (bx + bw <= 238) {
      bars.push(
        `<rect x="${bx.toFixed(1)}" y="316" width="${bw.toFixed(1)}" height="16" fill="${pal.ink}" opacity="${bit === 3 ? '0.9' : '0.62'}" />`
      );
    }
    bx += bw + (i % 2 === 0 ? 2.4 : 3.2);
  }

  const featured = config.tracks.slice(0, 4);
  const repoRows = featured
    .map((track, idx) => {
      const ry = 200 + idx * 29;
      return `<g transform="translate(306, ${ry})">
        <rect x="0" y="0" width="522" height="24" rx="4" fill="${pal.surface}" stroke="${pal.border}" stroke-width="0.9" />
        <text x="12" y="15.5" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.ink}">${escapeXml(truncate(track.name, 26))}</text>
        <text x="274" y="15.5" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkMuted}">${escapeXml(truncate(track.language || 'Code', 14))}</text>
        <text x="510" y="15.5" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${pal.amber}">${formatCompactCount(track.stars || 0)} ★</text>
      </g>`;
    })
    .join('');

  const nowText = truncate(
    config.tracks[0]?.description || `Building ${config.tracks[0]?.name || 'full-stack & GenAI platforms'}`,
    48
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Real Work Real Impact Telemetry">
  ${renderDossierBackdrop('dsImpact', W, H, pal, 12)}
  <defs>
    <clipPath id="dsIdAvClip">
      <rect x="86" y="144" width="134" height="118" rx="7" />
    </clipPath>
  </defs>

  <!-- Centered Top Section Title -->
  <text x="${W / 2}" y="28" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">04 //</tspan> DELIVERED TELEMETRY</text>
  <text x="${W / 2}" y="60" text-anchor="middle" font-family="${SANS_STACK}" font-size="28" font-weight="900" letter-spacing="-0.6" fill="${pal.ink}">REAL WORK. <tspan fill="${pal.cyan}">REAL IMPACT.</tspan></text>
  <text x="${W / 2}" y="78" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1.4" fill="${pal.inkSubtle}">PUBLIC SNAPSHOT  ·  @${escapeXml(truncate((config.username || 'DEV').toUpperCase(), 20))}</text>

  <!-- Left Lanyard Builder ID Card -->
  <rect x="134" y="88" width="38" height="12" rx="4" fill="${pal.surfaceAlt}" stroke="${pal.borderStrong}" stroke-width="1" />
  <rect x="34" y="98" width="238" height="256" rx="12" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1.3" />
  <ellipse cx="153" cy="200" rx="88" ry="82" fill="url(#dsImpactAmberGlow)" />

  <text x="50" y="122" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.1" fill="${pal.cyan}">${escapeXml(initials)} // BUILDER PASS</text>
  <text x="256" y="122" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkSubtle}">#${passNum}</text>
  <line x1="48" y1="131" x2="258" y2="131" stroke="${pal.border}" stroke-width="1" />

  <g clip-path="url(#dsIdAvClip)">
    ${
      safeUri
        ? `<image href="${escapeXml(safeUri)}" x="86" y="144" width="134" height="118" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="86" y="144" width="134" height="118" fill="${pal.surfaceAlt}" />
           <circle cx="153" cy="203" r="34" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-width="1.4" />
           <text x="153" y="214" text-anchor="middle" font-family="${SANS_STACK}" font-size="26" font-weight="900" fill="${pal.cyan}">${escapeXml(initials)}</text>`
    }
  </g>
  ${renderCornerBrackets(86, 144, 134, 118, pal.cyan, 8)}

  <text x="153" y="286" text-anchor="middle" font-family="${SANS_STACK}" font-size="16" font-weight="900" letter-spacing="0.4" fill="${pal.ink}">${escapeXml(displayName.toUpperCase())}</text>
  <text x="153" y="303" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkMuted}">${escapeXml(role)}</text>
  ${bars.join('')}

  <!-- Right Column: 3 Big KPI Metrics -->
  <g transform="translate(306, 98)">
    <rect x="0" y="0" width="166" height="72" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
    <text x="14" y="20" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.1" fill="${pal.inkMuted}">CONTRIBUTIONS</text>
    <text x="14" y="54" font-family="${SANS_STACK}" font-size="30" font-weight="900" fill="${pal.crimson}">${escapeXml(formatCompactCount(config.totalContributions))}</text>

    <rect x="178" y="0" width="166" height="72" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
    <text x="192" y="20" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.1" fill="${pal.inkMuted}">REPOSITORIES</text>
    <text x="192" y="54" font-family="${SANS_STACK}" font-size="30" font-weight="900" fill="${pal.cyan}">${escapeXml(formatCompactCount(config.repoCount))}+</text>

    <rect x="356" y="0" width="166" height="72" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
    <text x="370" y="20" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.1" fill="${pal.inkMuted}">TOTAL STARS</text>
    <text x="370" y="54" font-family="${SANS_STACK}" font-size="30" font-weight="900" fill="${pal.ink}">${escapeXml(formatCompactCount(config.totalStars))}</text>
  </g>

  <text x="306" y="191" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.3" fill="${pal.inkSubtle}">MOST STARRED  //  FEATURED REPOSITORIES</text>
  ${repoRows}

  <!-- Bottom NOW Amber Status Strip -->
  <rect x="306" y="320" width="522" height="34" rx="7" fill="${pal.surfaceAlt}" stroke="${pal.amber}" stroke-opacity="0.7" stroke-width="1.1" />
  <rect x="316" y="328" width="42" height="18" rx="4" fill="${pal.amber}" />
  <text x="337" y="340.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="900" fill="#090d16">NOW</text>
  <text x="368" y="341" font-family="${SANS_STACK}" font-size="11.5" font-weight="700" fill="${pal.ink}">${escapeXml(nowText)}</text>
</svg>`;
}
