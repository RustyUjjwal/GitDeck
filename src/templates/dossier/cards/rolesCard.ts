import { MixtapeConfig } from '../../../types/studio';
import {
  escapeXml,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgAvatarDataUri,
  truncate,
  wrapAllLines,
} from '../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderCornerBrackets, renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierRolesSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const roleUpper = truncate((config.role || 'BUILDER').toUpperCase(), 20);
  const footerLines = wrapAllLines(
    config.bio || `${roleUpper} · Shipping thoughtful software in public`,
    52
  );
  const extraBioH = Math.max(0, footerLines.length - 1) * 14;
  const W = 422;
  const H = 364 + extraBioH;
  const displayName = truncate(config.displayName || config.username || 'Developer', 22);
  const initials = getInitials(displayName, config.username);
  const safeUri = sanitizeSvgAvatarDataUri(config.avatarDataUri);

  const g1 = truncate((config.genres[0]?.name || 'SYSTEMS').toUpperCase(), 14);
  const g2 = truncate((config.genres[1]?.name || 'ARCHITECTURE').toUpperCase(), 14);

  const items = [
    { num: '01', text: `${g1} ROADMAP` },
    { num: '02', text: `${g2} GUIDANCE` },
    { num: '03', text: 'HACKATHON PLAYBOOKS' },
    { num: '04', text: 'DESIGN & CODE CRAFT' },
    { num: '05', text: 'BUILDING IN PUBLIC' },
  ];

  const checklist = items
    .map((it, idx) => {
      const iy = 104 + idx * 34;
      return `<g transform="translate(178, ${iy})">
        <rect x="0" y="0" width="222" height="27" rx="5" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
        <rect x="7" y="5" width="22" height="17" rx="3.5" fill="${pal.crimson}" fill-opacity="0.16" stroke="${pal.crimson}" stroke-width="0.9" />
        <text x="18" y="16.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${pal.crimson}">${it.num}</text>
        <text x="37" y="17" font-family="${MONO_STACK}" font-size="10" font-weight="700" letter-spacing="0.6" fill="${pal.ink}">${escapeXml(truncate(it.text, 22))}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="More Than a Job Title">
  ${renderDossierBackdrop('dsRoles', W, H, pal, 12)}
  <defs>
    <clipPath id="dsRolesAvClip">
      <rect x="26" y="108" width="132" height="156" rx="8" />
    </clipPath>
  </defs>

  <text x="22" y="28" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">02 //</tspan> LIFE OUTSIDE THE COMMIT</text>
  ${renderSignalBars(372, 20, pal)}

  <text x="22" y="60" font-family="${SANS_STACK}" font-size="24" font-weight="900" letter-spacing="-0.5" fill="${pal.ink}">MORE THAN A JOB TITLE.</text>
  <line x1="22" y1="78" x2="400" y2="78" stroke="${pal.border}" stroke-width="1" />

  <!-- Left Portrait Emblem -->
  <rect x="22" y="104" width="140" height="164" rx="10" fill="${pal.surface}" stroke="${pal.borderStrong}" stroke-width="1.2" />
  <ellipse cx="92" cy="184" rx="64" ry="68" fill="url(#dsRolesAmberGlow)" />
  <g clip-path="url(#dsRolesAvClip)">
    ${
      safeUri
        ? `<image href="${escapeXml(safeUri)}" x="26" y="108" width="132" height="156" preserveAspectRatio="xMidYMid slice" />`
        : `<rect x="26" y="108" width="132" height="156" fill="${pal.surfaceAlt}" />
           <circle cx="92" cy="176" r="36" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-width="1.4" />
           <text x="92" y="188" text-anchor="middle" font-family="${SANS_STACK}" font-size="28" font-weight="900" fill="${pal.cyan}">${escapeXml(initials)}</text>`
    }
  </g>
  ${renderCornerBrackets(26, 108, 132, 156, pal.cyan, 8)}

  <!-- Right Numbered Focus List -->
  ${checklist}

  <!-- Bottom Highlight Strip -->
  <rect x="22" y="294" width="378" height="${48 + extraBioH}" rx="8" fill="${pal.surfaceAlt}" stroke="${pal.borderStrong}" stroke-width="1.1" />
  <rect x="22" y="294" width="4" height="${48 + extraBioH}" rx="2" fill="${pal.cyan}" />
  <text x="36" y="314" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${pal.ink}">${escapeXml(truncate(config.role || 'Developer & Mentor', 34))}</text>
  ${footerLines
    .map(
      (line, idx) =>
        `<text x="36" y="${330 + idx * 14}" font-family="${MONO_STACK}" font-size="9.5" fill="${pal.inkMuted}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <text x="386" y="${323 + extraBioH / 2}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.cyan}">&#x203A;</text>
</svg>`;
}
