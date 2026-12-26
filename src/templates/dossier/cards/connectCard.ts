import { formatSocialLinks } from '../../../../config/defaults';
import { MixtapeConfig } from '../../../../types/studio';
import {
  cleanDomain,
  escapeXml,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
} from '../../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderCornerBrackets, renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierConnectSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const W = 860;
  const H = 314;
  const displayName = truncate(config.displayName || config.username || 'Developer', 22);
  const initials = getInitials(displayName, config.username);
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);

  const links = formatSocialLinks(config);
  const linkedinHref = links.find((l) => l.kind === 'linkedin')?.href;
  const websiteHref = links.find((l) => l.kind === 'website')?.href;
  const emailHref = links.find((l) => l.kind === 'email')?.href;

  const channelDefs = [
    {
      label: 'GitHub',
      sub: `@${truncate(config.username || 'developer', 18)}`,
      color: pal.ink,
    },
    {
      label: 'LinkedIn',
      sub: truncate(linkedinHref ? cleanDomain(linkedinHref) : 'Connect & Exchange Ideas', 24),
      color: pal.blue,
    },
    {
      label: 'Website',
      sub: truncate(websiteHref ? cleanDomain(websiteHref) : 'Portfolio & Case Studies', 24),
      color: pal.cyan,
    },
    {
      label: 'Email',
      sub: truncate(emailHref ? emailHref.replace(/^mailto:/i, '') : 'Direct Collaboration', 24),
      color: pal.crimson,
    },
  ];

  const channelCards = channelDefs
    .map((ch, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = 318 + col * 262;
      const cy = 128 + row * 68;
      return `<g transform="translate(${cx}, ${cy})">
        <rect x="0" y="0" width="250" height="56" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
        <rect x="12" y="13" width="30" height="30" rx="6" fill="${ch.color}" fill-opacity="0.14" stroke="${ch.color}" stroke-opacity="0.5" stroke-width="1" />
        <circle cx="27" cy="28" r="5" fill="${ch.color}" />
        <text x="52" y="25" font-family="${SANS_STACK}" font-size="13" font-weight="800" fill="${pal.ink}">${escapeXml(ch.label)}</text>
        <text x="52" y="41" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">${escapeXml(ch.sub)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Let's Connect — Build Something Great">
  ${renderDossierBackdrop('dsConn', W, H, pal, 12)}
  <defs>
    <clipPath id="dsConnAvClip">
      <rect x="34" y="134" width="236" height="154" rx="9" />
    </clipPath>
    <linearGradient id="dsConnFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="55%" stop-color="${pal.bg}" stop-opacity="0" />
      <stop offset="100%" stop-color="${pal.bgDeep}" stop-opacity="${pal.isLight ? '0.6' : '0.88'}" />
    </linearGradient>
  </defs>

  <text x="${W / 2}" y="28" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">05 //</tspan> START A CONVERSATION</text>
  ${renderSignalBars(804, 19, pal)}

  <!-- Left Headline + Portrait -->
  <text x="34" y="76" font-family="${SANS_STACK}" font-size="31" font-weight="900" letter-spacing="-0.6" fill="${pal.ink}">LET&apos;S</text>
  <text x="34" y="110" font-family="${SANS_STACK}" font-size="31" font-weight="900" letter-spacing="-0.6" fill="${pal.cyan}">CONNECT.</text>

  <rect x="30" y="130" width="244" height="162" rx="11" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1.2" />
  <ellipse cx="152" cy="210" rx="95" ry="74" fill="url(#dsConnAmberGlow)" />
  <g clip-path="url(#dsConnAvClip)">
    ${
      safeUri
        ? `<image href="${escapeXml(safeUri)}" x="34" y="134" width="236" height="154" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="34" y="134" width="236" height="154" fill="${pal.surfaceAlt}" />
           <circle cx="152" cy="206" r="40" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-width="1.5" />
           <text x="152" y="218" text-anchor="middle" font-family="${SANS_STACK}" font-size="30" font-weight="900" fill="${pal.cyan}">${escapeXml(initials)}</text>`
    }
    <rect x="34" y="134" width="236" height="154" fill="url(#dsConnFade)" />
  </g>
  ${renderCornerBrackets(34, 134, 236, 154, pal.cyan, 9)}

  <!-- Right Headline + 2x2 Social Grid -->
  <text x="318" y="80" font-family="${SANS_STACK}" font-size="29" font-weight="900" letter-spacing="-0.6" fill="${pal.ink}">BUILD SOMETHING GREAT.</text>
  <text x="318" y="102" font-family="${MONO_STACK}" font-size="10.5" fill="${pal.inkMuted}">Ideas. Opportunities. Your next big build.</text>

  ${channelCards}

  <!-- Footer Reply Signal -->
  <rect x="318" y="268" width="512" height="24" rx="5" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="0.9" />
  <circle cx="332" cy="280" r="3" fill="${pal.cyan}" />
  <text x="342" y="283.5" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="1" fill="${pal.inkMuted}">100% REPLY  ·  OPEN FOR COLLABORATIONS &amp; ENGINEERING ROLES</text>
</svg>`;
}
