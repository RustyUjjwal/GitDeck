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
} from '../shared/svgUtils';
import { AuroraPalette, buildAuroraAnimStyle, renderAuroraCardDefs } from './palette';

/**
 * 5. Connect Footer Card (aurora-connect.svg) — 860x236
 */
export function generateAuroraConnectSvg(config: MixtapeConfig, pal: AuroraPalette): string {
  const W = 860;
  const H = 236;
  const username = truncate(config.username || 'developer', 20);
  const displayName = truncate(config.displayName || username, 24);
  const safeAvatar = sanitizeSvgAvatarDataUri(config.avatarDataUri);
  const initials = getInitials(displayName, username);

  const cards = [
    {
      label: 'GITHUB',
      value: `@${username}`,
      color: pal.cyan,
    },
    {
      label: 'WEBSITE',
      value: truncate(cleanDomain(config.website) || `github.com/${username}`, 22),
      color: pal.violet,
    },
    {
      label: 'EMAIL',
      value: truncate(config.email || 'Open for messages', 22),
      color: pal.pink,
    },
    {
      label: 'COMMUNITY',
      value: `${formatCompactCount(config.followers)} followers`,
      color: pal.cyan,
    },
  ];

  const cardsSvg = cards
    .map((card, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 324 + col * 256;
      const y = 70 + row * 72;
      return `<g transform="translate(${x}, ${y})">
        <rect x="0" y="0" width="242" height="58" rx="12" fill="${pal.surface}" stroke="${card.color}" stroke-opacity="0.48" stroke-width="1.2" />
        <rect x="12" y="14" width="6" height="30" rx="3" fill="${card.color}" />
        <text x="28" y="25" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1" fill="${card.color}">${card.label}</text>
        <text x="28" y="44" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${pal.ink}">${escapeXml(
        card.value
      )}</text>
        <text class="${config.animateReels ? 'au-nudge' : ''}" x="218" y="34" text-anchor="middle" font-family="${MONO_STACK}" font-size="15" font-weight="700" fill="${card.color}">&#x2192;</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Connect footer card">
  ${buildAuroraAnimStyle(config.animateReels)}
  ${renderAuroraCardDefs('auConnect', W, H, pal, 18)}
  <defs>
    <clipPath id="auConnAv"><circle cx="110" cy="118" r="56" /></clipPath>
  </defs>

  <!-- Left character emblem + neon handle sign -->
  <circle cx="110" cy="118" r="64" fill="${pal.surfaceAlt}" stroke="url(#auConnectAuroraGrad)" stroke-width="2" />
  <g clip-path="url(#auConnAv)">
    ${
      safeAvatar
        ? `<image href="${escapeXml(safeAvatar)}" x="54" y="62" width="112" height="112" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="54" y="62" width="112" height="112" fill="${pal.surfaceStrong}" />
           <text x="110" y="131" text-anchor="middle" font-family="${SANS_STACK}" font-size="34" font-weight="800" fill="${pal.pink}">${escapeXml(
             initials
           )}</text>`
    }
  </g>
  <rect x="184" y="96" width="116" height="44" rx="10" fill="${pal.surface}" stroke="${pal.pink}" stroke-opacity="0.7" stroke-width="1.3" />
  <text x="242" y="114" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1" fill="${pal.pink}">SAY HELLO</text>
  <text x="242" y="130" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="800" fill="${pal.ink}">@${escapeXml(
    truncate(username, 12)
  )}</text>

  <!-- Right link cards -->
  <text x="324" y="42" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.2" fill="${pal.pink}">06 // CONNECT</text>
  <text x="822" y="42" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${pal.inkSubtle}">LINKS BELOW</text>
  ${cardsSvg}
</svg>`;
}
