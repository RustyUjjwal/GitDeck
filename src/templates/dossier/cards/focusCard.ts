import { MixtapeConfig } from '../../../../types/studio';
import { escapeXml, MONO_STACK, SANS_STACK, truncate } from '../../../shared/svgUtils';
import { DossierPalette } from '../palette';
import { renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierFocusSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const W = 422;
  const H = 364;
  const username = truncate(config.username || 'developer', 18);

  const pillars = [
    { num: '01', label: 'CREATE', color: pal.cyan },
    { num: '02', label: 'ENGINEER', color: pal.crimson },
    { num: '03', label: 'SHIP', color: pal.indigo },
  ];

  const pillarCards = pillars
    .map((item, idx) => {
      const px = 22 + idx * 128;
      return `<g transform="translate(${px}, 136)">
        <rect x="0" y="0" width="118" height="66" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
        <text x="104" y="19" text-anchor="end" font-family="${MONO_STACK}" font-size="10" font-weight="800" fill="${pal.inkSubtle}">${item.num}</text>
        <rect x="12" y="12" width="22" height="22" rx="5" fill="${item.color}" fill-opacity="0.16" stroke="${item.color}" stroke-width="1" />
        <circle cx="23" cy="23" r="4" fill="${item.color}" />
        <text x="12" y="53" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="0.9" fill="${pal.ink}">${item.label}</text>
      </g>`;
    })
    .join('');

  const track1 = config.tracks[0];
  const track2 = config.tracks[1];
  const rows = [
    {
      title: truncate(track1?.name ? `${track1.language || 'Full-Stack'} Systems` : 'Full-Stack Web Systems', 28),
      sub: truncate(
        track1?.description || `${config.genres[0]?.name || 'TypeScript'} · Web Platforms · APIs`,
        42
      ),
      accent: pal.cyan,
    },
    {
      title: truncate(track2?.name ? `${track2.language || 'Applied'} Engineering` : 'Applied AI & Architecture', 28),
      sub: truncate(
        track2?.description || `${config.genres[1]?.name || 'Python'} · Pipelines · Automation`,
        42
      ),
      accent: pal.amber,
    },
    {
      title: 'CS Core & Open Source',
      sub: truncate(
        `${config.repoCount} Repositories · ${config.totalStars} Stars · Active Builds`,
        42
      ),
      accent: pal.crimson,
    },
  ];

  const focusRows = rows
    .map((r, idx) => {
      const ry = 216 + idx * 44;
      return `<g transform="translate(22, ${ry})">
        <rect x="0" y="0" width="378" height="36" rx="7" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1" />
        <rect x="10" y="9" width="18" height="18" rx="4" fill="${r.accent}" fill-opacity="0.18" />
        <circle cx="19" cy="18" r="3.5" fill="${r.accent}" />
        <text x="36" y="16" font-family="${SANS_STACK}" font-size="11.5" font-weight="800" fill="${pal.ink}">${escapeXml(r.title)}</text>
        <text x="36" y="29" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkMuted}">${escapeXml(r.sub)}</text>
        <text x="364" y="22" text-anchor="end" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${pal.inkSubtle}">&#x203A;</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="From Thought to Engine">
  ${renderDossierBackdrop('dsFocus', W, H, pal, 12)}
  <text x="22" y="28" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">01 //</tspan> FROM THOUGHT TO ENGINE</text>
  ${renderSignalBars(372, 20, pal)}

  <text x="22" y="60" font-family="${SANS_STACK}" font-size="24" font-weight="900" letter-spacing="-0.5" fill="${pal.ink}">IDEAS. BUILT DIFFERENT.</text>
  <text x="22" y="82" font-family="${MONO_STACK}" font-size="10" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">&lt;/&gt;</tspan> github.com/${escapeXml(username)} <tspan fill="${pal.inkSubtle}"> // </tspan> <tspan fill="${pal.cyan}">README.md</tspan></text>

  <!-- Code Command Strip -->
  <rect x="22" y="94" width="378" height="28" rx="6" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
  <text x="32" y="112" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${pal.inkBody}"><tspan fill="${pal.cyan}">&gt;_</tspan> turn_curiosity_into_impact()</text>
  <circle cx="374" cy="108" r="3" fill="${pal.crimson}" />
  <circle cx="386" cy="108" r="3" fill="${pal.blue}" />

  ${pillarCards}
  ${focusRows}
</svg>`;
}
