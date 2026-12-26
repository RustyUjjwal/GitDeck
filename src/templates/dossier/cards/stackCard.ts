import { MixtapeConfig } from '../../../../types/studio';
import {
  escapeXml,
  getInitials,
  MONO_STACK,
  SANS_STACK,
  sanitizeSvgColor,
  truncate,
} from '../../../shared/svgUtils';
import { renderStackToolIcon } from '../../squares/icons';
import { DossierPalette } from '../palette';
import { renderDossierBackdrop, renderSignalBars } from './shared';

export function generateDossierStackSvg(config: MixtapeConfig, pal: DossierPalette): string {
  const W = 860;
  const H = 392;
  const displayName = config.displayName || config.username || 'Developer';
  const initials = getInitials(displayName, config.username);

  const primaryGenres = config.genres.slice(0, 6);
  const trackLangs = config.tracks
    .map((t) => t.language)
    .filter((l) => Boolean(l && l.trim()))
    .filter((l, i, arr) => arr.indexOf(l) === i);

  const mergedTools: Array<{ name: string; color: string; sub: string }> = [];
  for (const g of primaryGenres) {
    mergedTools.push({
      name: g.name,
      color: sanitizeSvgColor(g.color, pal.cyan),
      sub: `${g.percent}%`,
    });
  }
  for (const lang of trackLangs) {
    if (!mergedTools.some((m) => m.name.toLowerCase() === lang.toLowerCase())) {
      mergedTools.push({ name: lang, color: pal.blue, sub: 'CORE' });
    }
  }
  const fallbackPool = [
    { name: 'TypeScript', color: pal.blue, sub: 'CORE' },
    { name: 'React', color: pal.cyan, sub: 'UI' },
    { name: 'Python', color: pal.amber, sub: 'AI/ML' },
    { name: 'Node.js', color: pal.crimson, sub: 'API' },
    { name: 'Docker', color: pal.cyan, sub: 'OPS' },
    { name: 'PostgreSQL', color: pal.indigo, sub: 'DATA' },
  ];
  for (const fb of fallbackPool) {
    if (mergedTools.length >= 9) break;
    if (!mergedTools.some((m) => m.name.toLowerCase() === fb.name.toLowerCase())) {
      mergedTools.push(fb);
    }
  }

  const row1Tools = mergedTools.slice(0, 3);
  const row2Tools = mergedTools.slice(3, 6);
  const chipTools = mergedTools.slice(0, 6);

  // Constellation orbital nodes on left panel (center at 180, 212)
  const cx = 180;
  const cy = 216;
  const orbitNodes = [
    { label: truncate((row1Tools[0]?.name || 'LANGUAGES').toUpperCase(), 11), dx: 0, dy: -82, color: pal.cyan },
    { label: truncate((row1Tools[1]?.name || 'FULL-STACK').toUpperCase(), 11), dx: 88, dy: -26, color: pal.blue },
    { label: truncate((row1Tools[2]?.name || 'SYSTEMS').toUpperCase(), 11), dx: 66, dy: 72, color: pal.amber },
    { label: truncate((row2Tools[0]?.name || 'BACKEND').toUpperCase(), 11), dx: -66, dy: 72, color: pal.crimson },
    { label: truncate((row2Tools[1]?.name || 'DATA & AI').toUpperCase(), 11), dx: -88, dy: -26, color: pal.indigo },
  ];

  const animCss = config.animateReels
    ? `<style>
        @keyframes dsOrbitPulse { 0%, 100% { stroke-opacity: 0.45; } 50% { stroke-opacity: 0.9; } }
        .ds-orbit-link { animation: dsOrbitPulse 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ds-orbit-link { animation: none !important; } }
      </style>`
    : '';

  const orbitLinesAndNodes = orbitNodes
    .map((n) => {
      const nx = cx + n.dx;
      const ny = cy + n.dy;
      return `
      <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${n.color}" stroke-width="1.2" stroke-dasharray="3 3" class="ds-orbit-link" />
      <rect x="${nx - 42}" y="${ny - 13}" width="84" height="26" rx="6" fill="${pal.surface}" stroke="${n.color}" stroke-opacity="0.65" stroke-width="1.1" />
      <circle cx="${nx - 30}" cy="${ny}" r="3" fill="${n.color}" />
      <text x="${nx + 4}" y="${ny + 3.5}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="800" fill="${pal.ink}">${escapeXml(n.label)}</text>`;
    })
    .join('');

  const renderTileRow = (tools: typeof mergedTools, startY: number) =>
    tools
      .map((tool, idx) => {
        const tx = 360 + idx * 158;
        const tColor = sanitizeSvgColor(tool.color, pal.cyan);
        return `<g transform="translate(${tx}, ${startY})">
          <rect x="0" y="0" width="148" height="58" rx="8" fill="${pal.surface}" stroke="${pal.border}" stroke-width="1.1" />
          <rect x="0" y="0" width="148" height="2.5" rx="1.2" fill="${tColor}" opacity="0.85" />
          <rect x="12" y="13" width="32" height="32" rx="6" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="0.9" />
          ${renderStackToolIcon(tool.name, 16, 17, 24, pal.ink, tColor)}
          <text x="52" y="29" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${pal.ink}">${escapeXml(truncate(tool.name, 11))}</text>
          <text x="52" y="43" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${pal.inkMuted}">${escapeXml(tool.sub)}</text>
        </g>`;
      })
      .join('');

  let chipX = 360;
  const chipNodes = chipTools
    .map((tool) => {
      const label = truncate(tool.name, 14);
      const w = Math.min(116, Math.max(66, label.length * 6.5 + 22));
      if (chipX + w > 834) return '';
      const node = `<g transform="translate(${chipX}, 296)">
        <rect x="0" y="0" width="${w.toFixed(0)}" height="24" rx="5" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1" />
        <circle cx="11" cy="12" r="2.8" fill="${sanitizeSvgColor(tool.color, pal.cyan)}" />
        <text x="20" y="15.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkBody}">${escapeXml(label)}</text>
      </g>`;
      chipX += w + 8;
      return node;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech Stack and Engine Room">
  ${animCss}
  ${renderDossierBackdrop('dsStack', W, H, pal, 12)}

  <!-- Top Header -->
  <text x="26" y="30" font-family="${MONO_STACK}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">03 //</tspan> MY ENGINE ROOM</text>
  ${renderSignalBars(804, 21, pal)}

  <text x="26" y="64" font-family="${SANS_STACK}" font-size="29" font-weight="900" letter-spacing="-0.7" fill="${pal.ink}">TOOLS CHANGE. <tspan fill="${pal.cyan}">CURIOSITY DOESN&apos;T.</tspan></text>
  <text x="26" y="84" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="${pal.inkSubtle}">LANGUAGES  /  SYSTEMS  /  INTELLIGENCE</text>
  <text x="832" y="84" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.crimson}">#STACK-03</text>
  <line x1="26" y1="95" x2="834" y2="95" stroke="${pal.border}" stroke-width="1" />

  <!-- Left Panel: Orbital Constellation Diagram -->
  <rect x="26" y="108" width="310" height="228" rx="10" fill="${pal.surfaceAlt}" stroke="${pal.border}" stroke-width="1.1" />
  <circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="${pal.borderStrong}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
  <circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="${pal.cyan}" stroke-width="1" stroke-opacity="0.32" />
  ${orbitLinesAndNodes}

  <!-- Central Initials Node -->
  <polygon points="${cx},${cy - 26} ${cx + 23},${cy - 13} ${cx + 23},${cy + 13} ${cx},${cy + 26} ${cx - 23},${cy + 13} ${cx - 23},${cy - 13}" fill="${pal.pillBg}" stroke="${pal.cyan}" stroke-width="1.8" />
  <text x="${cx}" y="${cy + 5.5}" text-anchor="middle" font-family="${SANS_STACK}" font-size="14" font-weight="900" fill="${pal.ink}">${escapeXml(initials)}</text>

  <!-- Right Panel: Categorized Stack Grid -->
  <text x="360" y="122" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${pal.inkMuted}"><tspan fill="${pal.crimson}">01 //</tspan> LANGUAGES &amp; CORE</text>
  ${renderTileRow(row1Tools, 130)}

  <text x="360" y="210" font-family="${MONO_STACK}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${pal.inkMuted}"><tspan fill="${pal.cyan}">02 //</tspan> SYSTEMS, FRAMEWORKS &amp; DATA</text>
  ${renderTileRow(row2Tools, 218)}

  ${chipNodes}

  <!-- Bottom Footer Strip -->
  <line x1="26" y1="350" x2="834" y2="350" stroke="${pal.border}" stroke-width="1" />
  <text x="26" y="372" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${pal.inkSubtle}">CODE IS THE TOOL. IMPACT IS THE POINT.</text>
  <text x="834" y="372" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${pal.inkMuted}">CREATE <tspan fill="${pal.crimson}">//</tspan> BUILD <tspan fill="${pal.cyan}">//</tspan> TEACH <tspan fill="${pal.amber}">//</tspan> SHIP</text>
</svg>`;
}
