import { MixtapeConfig } from '../../../../types/studio';
import {
  escapeXml,
  formatCompactCount,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgColor,
  truncate,
} from '../../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierProjectsSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const W = 860;
  const H = 296;
  const tracks = config.tracks.slice(0, 4);

  const rows = tracks
    .map((track, idx) => {
      const ry = 104 + idx * 44;
      const langColor = sanitizeSvgColor(track.languageColor, pal.cyan);
      const stars = formatCompactCount(track.stars || 0);
      const name = truncate(track.name || `project-${idx + 1}`, 20);
      const desc = truncate(
        track.description || 'Production-ready open source system and engineering toolkit.',
        56
      );
      const lang = truncate(track.language || 'TypeScript', 14);

      return `<g transform="translate(26, ${ry})">
        <rect x="0" y="0" width="808" height="38" rx="6" fill="${idx % 2 === 0 ? pal.surface : pal.surfaceAlt}" stroke="${pal.border}" stroke-width="0.9" />
        <text x="14" y="23" font-family="${MONO_STACK}" font-size="11.5" font-weight="800" fill="${pal.cyan}" text-decoration="underline">${escapeXml(name)}</text>
        <rect x="176" y="10" width="48" height="18" rx="4" fill="${pal.pillBg}" stroke="${pal.pillBorder}" stroke-width="0.8" />
        <text x="200" y="22.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${pal.ink}">★ ${escapeXml(stars)}</text>
        <text x="242" y="23" font-family="${SANS_STACK}" font-size="11.5" fill="${pal.inkBody}">${escapeXml(desc)}</text>
        <rect x="688" y="8" width="106" height="22" rx="5" fill="${pal.bgDeep}" stroke="${pal.borderStrong}" stroke-width="0.9" />
        <circle cx="701" cy="19" r="3.5" fill="${langColor}" />
        <text x="712" y="22.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.ink}">${escapeXml(lang)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Things I've Built">
  ${renderDossierBackdrop('dsProj', W, H, pal, 12)}

  <text x="26" y="34" font-family="${SANS_STACK}" font-size="22" font-weight="900" letter-spacing="-0.4" fill="${pal.ink}">THINGS I&apos;VE BUILT</text>
  <text x="26" y="52" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${pal.inkMuted}">FEATURED REPOSITORIES <tspan fill="${pal.crimson}">//</tspan> PRODUCTION &amp; PROTOTYPES</text>
  ${renderSignalBars(804, 24, pal)}

  <!-- Table Header -->
  <rect x="26" y="66" width="808" height="28" rx="5" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
  <text x="40" y="84" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${pal.inkMuted}">PROJECT</text>
  <text x="268" y="84" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${pal.inkMuted}">WHAT IT DOES</text>
  <text x="714" y="84" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${pal.inkMuted}">FOCUS</text>

  ${rows}
</svg>`;
}
