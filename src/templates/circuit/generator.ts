import { CircuitStyleId, MixtapeConfig } from '../../types/studio';
import circuitHeroArtworkRaw from '../../assets/circuitHeroArtwork.svg?raw';

export interface GeneratedCircuitBundle {
  'circuit-hero.svg': string;
  'circuit-core.svg': string;
  'circuit-modules.svg': string;
  'circuit-bus.svg': string;
  'circuit-pulse.svg': string;
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

interface CircuitVisualTheme {
  isCyberpunk: boolean;
  isLight: boolean;
  bgStart: string;
  bgEnd: string;
  surface: string;
  surfaceBorder: string;
  innerFrameStroke: string;
  gridDot: string;
  traceDim: string;
  primary: string;
  secondary: string;
  tertiary: string;
  highlight: string;
  muted: string;
  body: string;
  heading: string;
  pinFill: string;
  pinTip: string;
  endpointColors: [string, string, string, string, string, string];
  moduleColors: [string, string, string, string];
  heatmap: [string, string, string, string, string];
  heatmapBorderActive: string;
  heatmapBorderIdle: string;
}

function getCircuitTheme(styleId?: CircuitStyleId): CircuitVisualTheme {
  if (styleId === 'ceramic-pcb') {
    return {
      isCyberpunk: false,
      isLight: true,
      bgStart: '#f3f6fa',
      bgEnd: '#e8eef6',
      surface: '#ffffff',
      surfaceBorder: '#c5d2e0',
      innerFrameStroke: '#d4dfec',
      gridDot: '#c9d6e4',
      traceDim: '#bfd0e0',
      primary: '#0b8a87',
      secondary: '#0d6e8c',
      tertiary: '#2563eb',
      highlight: '#b45309',
      muted: '#5c6f82',
      body: '#334155',
      heading: '#0f172a',
      pinFill: '#b8c8d8',
      pinTip: '#0b8a87',
      endpointColors: ['#0b8a87', '#0b8a87', '#0b8a87', '#0b8a87', '#0b8a87', '#0b8a87'],
      moduleColors: ['#0b8a87', '#0b8a87', '#0b8a87', '#0b8a87'],
      heatmap: ['#e4ebf2', '#b3e3e0', '#54c2bd', '#0b8a87', '#065f5d'],
      heatmapBorderActive: '#79cfcb',
      heatmapBorderIdle: '#d1dce8',
    };
  }

  if ((styleId || 'cyberpunk') === 'cyberpunk') {
    return {
      isCyberpunk: true,
      isLight: false,
      bgStart: '#080614',
      bgEnd: '#0b081b',
      surface: '#0e0a22',
      surfaceBorder: '#352263',
      innerFrameStroke: '#281d4a',
      gridDot: '#261d47',
      traceDim: '#2b1e54',
      primary: '#42e8e0',
      secondary: '#ff2e97',
      tertiary: '#a855f7',
      highlight: '#facc15',
      muted: '#9b8ec4',
      body: '#d8d2f2',
      heading: '#f8fafc',
      pinFill: '#2c1c54',
      pinTip: '#ff2e97',
      endpointColors: ['#42e8e0', '#ff2e97', '#facc15', '#a855f7', '#38bdf8', '#4ade80'],
      moduleColors: ['#42e8e0', '#ff2e97', '#facc15', '#a855f7'],
      heatmap: ['#120e24', '#39195c', '#8b2fc9', '#ff2e97', '#42e8e0'],
      heatmapBorderActive: '#4d267a',
      heatmapBorderIdle: '#1a1433',
    };
  }

  return {
    isCyberpunk: false,
    isLight: false,
    bgStart: '#070b12',
    bgEnd: '#090e17',
    surface: '#0d1522',
    surfaceBorder: '#1b3a49',
    innerFrameStroke: '#152e3c',
    gridDot: '#18303e',
    traceDim: '#173847',
    primary: '#42e8e0',
    secondary: '#42e8e0',
    tertiary: '#2aa8b0',
    highlight: '#42e8e0',
    muted: '#6f8b9c',
    body: '#b7cbd7',
    heading: '#f4f5f9',
    pinFill: '#1e4250',
    pinTip: '#42e8e0',
    endpointColors: ['#42e8e0', '#42e8e0', '#42e8e0', '#42e8e0', '#42e8e0', '#42e8e0'],
    moduleColors: ['#42e8e0', '#42e8e0', '#42e8e0', '#42e8e0'],
    heatmap: ['#101b28', '#143c4a', '#1e7782', '#42e8e0', '#a8fff9'],
    heatmapBorderActive: '#1b4754',
    heatmapBorderIdle: '#132130',
  };
}

function esc(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncate(value: string, max: number): string {
  const s = String(value ?? '').trim();
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length >= maxLines) break;
      }
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines) {
    const joined = lines.join(' ');
    const original = words.join(' ');
    if (joined.length < original.length && !lines[maxLines - 1].endsWith('…')) {
      lines[maxLines - 1] = truncate(lines[maxLines - 1], maxChars);
    }
  }
  return lines;
}

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}K`;
  if (n >= 1_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return n.toLocaleString();
}

function prepareEmbeddedCircuitArtwork(
  animate: boolean,
  box: { x: number; y: number; width: number; height: number },
  isLight = false
): string {
  let raw = circuitHeroArtworkRaw.trim();
  raw = raw.replace(
    /^<svg\b[^>]*>/i,
    `<svg x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" viewBox="0 0 1303 816" preserveAspectRatio="xMidYMid meet" fill="none">`
  );

  // 1) Fix mask #i5 (Mid-Left EP-02): backdrop rect was white (always unmasked); black hides until animated white path sweeps in
  raw = raw.replace(
    '<mask id="i5"><rect fill="white" height="100%" width="100%" />',
    '<mask id="i5"><rect fill="black" height="100%" width="100%" />'
  );

  // 2) Fix group #i111 (Bottom-Left EP-03): wrap its trace path in opacity 0->1 animation matching node trigger (0.262806)
  raw = raw.replace(
    /(<g clip-path="url\(#i2\)" transform="matrix\(1,0,0,1,0,0\)" id="i111">)(<g id="i107" transform="matrix\(1,0,0,1,365\.072,544\.438\)"><path fill="#42e8e0" d="[^"]+" \/><\/g>)/,
    '$1<g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.261692; 0.262806; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" />$2</g>'
  );

  // 3) Fix #i4 / #i113 (Bottom-Center EP-06): originally triggered at 0.0055s (always lit); shift to 0.550 so it connects like all other nodes
  raw = raw
    .replace('keyTimes="0; 0.017817; 0.044543; 1"', 'keyTimes="0; 0.562; 0.605; 1"')
    .replace('keyTimes="0; 0.005568; 0.006682; 1"', 'keyTimes="0; 0.548; 0.550; 1"')
    .replace('keyTimes="0; 0.006682; 0.012249; 0.017817; 1"', 'keyTimes="0; 0.550; 0.556; 0.562; 1"')
    .replace('keyTimes="0; 0.017817; 0.020045; 1"', 'keyTimes="0; 0.561; 0.563; 1"');

  if (isLight) {
    raw = raw
      .replace(/#28283d/gi, '#cbd5e1')
      .replace(/#42e8e0/gi, '#0b8a87')
      .replace(/#f4f5f9/gi, '#dde5ee')
      .replace(/#e9ecf3/gi, '#c7d3e2');
  }

  if (!animate) {
    raw = raw
      .replace(/<animate(?:Transform)?\b[^>]*\/>/gi, '')
      .replace(/<animate(?:Transform)?\b[^>]*>[\s\S]*?<\/animate(?:Transform)?>/gi, '');
  }
  return raw;
}

function renderMountingHoles(width: number, height: number, t: CircuitVisualTheme): string {
  const inset = 16;
  const corners = [
    [inset, inset, t.primary],
    [width - inset, inset, t.secondary],
    [inset, height - inset, t.highlight],
    [width - inset, height - inset, t.primary],
  ] as const;
  return corners
    .map(
      ([cx, cy, color]) => `
    <circle cx="${cx}" cy="${cy}" r="4.2" fill="${t.bgStart}" stroke="${t.surfaceBorder}" stroke-width="1.2" />
    <circle cx="${cx}" cy="${cy}" r="1.5" fill="${color}" opacity="0.85" />`
    )
    .join('');
}

function chamferRectPath(x: number, y: number, w: number, h: number, c: number): string {
  return `M ${x + c} ${y} L ${x + w - c} ${y} L ${x + w} ${y + c} L ${x + w} ${y + h - c} L ${x + w - c} ${y + h} L ${x + c} ${y + h} L ${x} ${y + h - c} L ${x} ${y + c} Z`;
}

function generateCircuitHeroSvg(config: MixtapeConfig): string {
  const t = getCircuitTheme(config.circuitStyleId);
  const W = 860;
  const H = 540;
  const username = config.username.trim() || 'developer';
  const displayName = truncate(config.displayName.trim() || username, 24);
  const subMeta =
    [config.role.trim(), config.location.trim()].filter(Boolean).join(' · ') ||
    (t.isCyberpunk ? 'Cyberpunk Developer Node' : 'Developer Workstation');

  // Embedded artwork bounds (1303x816 aspect ratio preserved: 584/366 ≈ 1.5956)
  const artBox = { x: 138, y: 76, width: 584, height: 366 };
  const scale = artBox.width / 1303;
  const artwork = prepareEmbeddedCircuitArtwork(config.animateReels, artBox, t.isLight);

  // Perfectly symmetrical notched visor silhouette matching user's reference shape:
  // Symmetrical left <-> right (x <-> 860 - x) AND top <-> bottom (y <-> 540 - y)
  const outerFramePath =
    'M 27 3 L 216 3 L 250 29 L 610 29 L 644 3 L 833 3 L 857 27 L 857 513 L 833 537 L 644 537 L 610 511 L 250 511 L 216 537 L 27 537 L 3 513 L 3 27 Z';
  const innerFramePath =
    'M 31 10 L 213 10 L 247 36 L 613 36 L 647 10 L 829 10 L 850 31 L 850 509 L 829 530 L 647 530 L 613 504 L 247 504 L 213 530 L 31 530 L 10 509 L 10 31 Z';

  // All 6 exact animated/highlighted solder-pad endpoints from circuitHeroArtwork.svg (1303x816 space)
  const endpointSlots: Array<{
    padX: number;
    padY: number;
    chipX: number;
    chipY: number;
    side: 'left' | 'right';
    neon: string;
    code: string;
    triggerKey: number;
    dur: string;
  }> = [
    {
      padX: Math.round(artBox.x + 225.474 * scale),
      padY: Math.round(artBox.y + 134.686 * scale),
      chipX: 20,
      chipY: 109,
      side: 'left',
      neon: t.endpointColors[0],
      code: 'EP-01',
      triggerKey: 0.084,
      dur: '2.6s',
    },
    {
      padX: Math.round(artBox.x + 184.549 * scale),
      padY: Math.round(artBox.y + 450.318 * scale),
      chipX: 20,
      chipY: 248,
      side: 'left',
      neon: t.endpointColors[1],
      code: 'EP-02',
      triggerKey: 0.362,
      dur: '3.1s',
    },
    {
      padX: Math.round(artBox.x + 231.318 * scale),
      padY: Math.round(artBox.y + 640.372 * scale),
      chipX: 20,
      chipY: 342,
      side: 'left',
      neon: t.endpointColors[2],
      code: 'EP-03',
      triggerKey: 0.251,
      dur: '2.8s',
    },
    {
      padX: Math.round(artBox.x + 935.787 * scale),
      padY: Math.round(artBox.y + 217.766 * scale),
      chipX: 676,
      chipY: 147,
      side: 'right',
      neon: t.endpointColors[3],
      code: 'EP-04',
      triggerKey: 0.462,
      dur: '3.3s',
    },
    {
      padX: Math.round(artBox.x + 1152.886 * scale),
      padY: Math.round(artBox.y + 541.553 * scale),
      chipX: 676,
      chipY: 286,
      side: 'right',
      neon: t.endpointColors[4],
      code: 'EP-05',
      triggerKey: 0.145,
      dur: '2.4s',
    },
    {
      padX: Math.round(artBox.x + 605.286 * scale),
      padY: Math.round(artBox.y + 718.289 * scale),
      chipX: 676,
      chipY: 382,
      side: 'right',
      neon: t.endpointColors[5],
      code: 'EP-06',
      triggerKey: 0.55,
      dur: '3.0s',
    },
  ];

  const chipW = 164;
  const chipH = 54;
  const endpointProjects = config.tracks.slice(0, 6);

  const projectNodesMarkup = endpointProjects
    .map((repo, idx) => {
      const slot = endpointSlots[idx];
      if (!slot) return '';

      const anchorX = slot.side === 'left' ? slot.chipX + chipW : slot.chipX;
      const anchorY = slot.chipY + Math.round(chipH / 2);
      const chamfer = Math.max(10, Math.abs(anchorY - slot.padY));
      const elbowX =
        slot.side === 'left'
          ? Math.max(anchorX + 6, slot.padX - chamfer)
          : Math.min(anchorX - 6, slot.padX + chamfer);

      const tracePath = `M ${anchorX} ${anchorY} L ${elbowX} ${anchorY} L ${slot.padX} ${slot.padY}`;
      const pathId = `cb-ep-path-${idx}`;
      const pulseDelay = `${(idx * 0.42).toFixed(2)}s`;
      const leadStart = Math.max(0.01, slot.triggerKey - 0.018).toFixed(4);
      const leadOn = slot.triggerKey.toFixed(4);

      const polyPoints =
        slot.side === 'left'
          ? `0,8 8,0 ${chipW},0 ${chipW},${chipH - 8} ${chipW - 8},${chipH} 0,${chipH}`
          : `0,0 ${chipW - 8},0 ${chipW},8 ${chipW},${chipH} 8,${chipH} 0,${chipH - 8}`;

      const edgeBarX = slot.side === 'left' ? 0 : chipW - 3.5;
      const langColor = repo.languageColor || slot.neon;
      const chipStroke = t.isCyberpunk ? slot.neon : t.isLight ? t.surfaceBorder : '#1d4454';
      const starColor = t.isCyberpunk ? '#facc15' : t.isLight ? t.highlight : '#42e8e0';

      return `
      <!-- Project Endpoint ${slot.code}: ${esc(repo.name)} -->
      <g>
        <path id="${pathId}" d="${tracePath}" fill="none" stroke="${slot.neon}" stroke-width="1.5" stroke-opacity="${config.animateReels ? '0.24' : '0.82'}" stroke-linecap="round" stroke-linejoin="round" />

        ${
          config.animateReels
            ? `<g opacity="0">
          <animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; ${leadStart}; ${leadOn}; 1" />
          <path d="${tracePath}" fill="none" stroke="${slot.neon}" stroke-width="1.8" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round" />
          <path d="${tracePath}" fill="none" stroke="${t.isLight ? t.bgStart : '#ffffff'}" stroke-width="0.65" stroke-opacity="0.45" stroke-dasharray="3 4" />
          <circle r="2.8" fill="${slot.neon}">
            <animateMotion dur="${slot.dur}" begin="${pulseDelay}" repeatCount="indefinite">
              <mpath href="#${pathId}" xlink:href="#${pathId}" />
            </animateMotion>
          </circle>
        </g>`
            : `<path d="${tracePath}" fill="none" stroke="${t.isLight ? t.bgStart : '#ffffff'}" stroke-width="0.6" stroke-opacity="0.35" stroke-dasharray="3 4" />`
        }

        <!-- Pulsing target reticle directly over exact circuit solder-pad endpoint -->
        <circle class="cb-ring" style="animation-delay: ${pulseDelay}" cx="${slot.padX}" cy="${slot.padY}" r="7.5" fill="none" stroke="${slot.neon}" stroke-width="1.2" opacity="0.7" />
        <circle cx="${slot.padX}" cy="${slot.padY}" r="3.4" fill="${t.bgStart}" stroke="${slot.neon}" stroke-width="1.6" />
        <circle cx="${slot.padX}" cy="${slot.padY}" r="1.5" fill="${t.isLight ? slot.neon : '#ffffff'}" />

        <!-- Connector solder pin on chip edge -->
        <circle cx="${anchorX}" cy="${anchorY}" r="2.8" fill="${slot.neon}" />

        <!-- Symmetrical chamfered project chip -->
        <g transform="translate(${slot.chipX}, ${slot.chipY})">
          <polygon points="${polyPoints}" fill="${t.surface}" stroke="${chipStroke}" stroke-width="1.35" />
          <rect x="${edgeBarX}" y="9" width="3.5" height="${chipH - 18}" rx="1.2" fill="${slot.neon}" />
          <line x1="12" y1="1.5" x2="${chipW - 14}" y2="1.5" stroke="#ffffff" stroke-opacity="0.18" stroke-width="0.8" />

          <text x="11" y="15.5" font-family="${MONO_STACK}" font-size="8.2" font-weight="700" letter-spacing="1.2" fill="${slot.neon}">${slot.code}</text>
          <text x="${chipW - 10}" y="15.5" text-anchor="end" font-family="${MONO_STACK}" font-size="9" font-weight="700" fill="${starColor}">★ ${esc(formatCompact(repo.stars))}</text>

          <text x="11" y="32.5" font-family="${SANS_STACK}" font-size="12" font-weight="800" fill="${t.heading}">${esc(truncate(repo.name, 18))}</text>

          <circle cx="14.5" cy="44" r="3" fill="${esc(langColor)}" />
          <text x="22" y="47" font-family="${MONO_STACK}" font-size="8.8" font-weight="600" fill="${t.body}">${esc(truncate(repo.language || 'Code', 14))}</text>
          <text x="${chipW - 10}" y="47" text-anchor="end" font-family="${MONO_STACK}" font-size="7.5" letter-spacing="0.9" fill="${slot.neon}" opacity="0.85">LINK</text>
        </g>
      </g>`;
    })
    .join('');

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbStatusPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    @keyframes cbRingPulse {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.95; }
    }
    .cb-led { animation: cbStatusPulse 2.1s ease-in-out infinite; }
    .cb-ring { animation: cbRingPulse 2.6s ease-in-out infinite; }
  </style>`
    : '';

  const borderStroke = t.isCyberpunk ? 'url(#cb-hero-border)' : t.isLight ? t.surfaceBorder : '#1f4959';
  const handleStroke = t.isCyberpunk ? 'url(#cb-accent-grad)' : t.isLight ? t.surfaceBorder : '#1e4a58';
  const bracketTL = t.isCyberpunk ? '#42e8e0' : t.primary;
  const bracketTR = t.isCyberpunk ? '#ff2e97' : t.primary;
  const bracketBL = t.isCyberpunk ? '#facc15' : t.primary;
  const bracketBR = t.isCyberpunk ? '#42e8e0' : t.primary;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(displayName)} Cyber Circuit Card">
  <defs>
    <linearGradient id="cb-hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-hero-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="35%" stop-color="#a855f7" />
      <stop offset="70%" stop-color="#ff2e97" />
      <stop offset="100%" stop-color="#42e8e0" />
    </linearGradient>
    <linearGradient id="cb-accent-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ff2e97" />
      <stop offset="100%" stop-color="#42e8e0" />
    </linearGradient>
    <pattern id="cb-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="0.85" fill="${t.gridDot}" />
    </pattern>
    <clipPath id="cb-hero-clip">
      <path d="${outerFramePath}" />
    </clipPath>
  </defs>
  ${animCss}

  <g clip-path="url(#cb-hero-clip)">
    <!-- Crisp haze-free dark chassis backdrop -->
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#cb-hero-bg)" />
    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#cb-hero-grid)" />

    <!-- Symmetrical inner bevel mirroring the notched visor silhouette -->
    <path d="${innerFramePath}" fill="none" stroke="${t.innerFrameStroke}" stroke-width="1.15" />

    <!-- Symmetrical top & bottom center notch highlight bars -->
    <line x1="274" y1="36" x2="586" y2="36" stroke="${t.isCyberpunk ? 'url(#cb-accent-grad)' : t.primary}" stroke-width="2" opacity="0.85" />
    <line x1="274" y1="504" x2="586" y2="504" stroke="${t.isCyberpunk ? 'url(#cb-accent-grad)' : t.primary}" stroke-width="2" opacity="0.85" />

    <!-- Symmetrical top & bottom diagonal ticks flanking center notch -->
    <g transform="translate(274, 46)" opacity="0.9">
      <polygon points="0,9 5,0 9,0 4,9" fill="${t.primary}" />
      <polygon points="9,9 14,0 18,0 13,9" fill="${t.secondary}" />
      <polygon points="18,9 23,0 27,0 22,9" fill="${t.highlight}" />
    </g>
    <g transform="translate(559, 46)" opacity="0.9">
      <polygon points="0,9 5,0 9,0 4,9" fill="${t.highlight}" />
      <polygon points="9,9 14,0 18,0 13,9" fill="${t.secondary}" />
      <polygon points="18,9 23,0 27,0 22,9" fill="${t.primary}" />
    </g>

    <!-- User's exact animated isometric circuit board & laptop SVG -->
    ${artwork}

    <!-- Dynamic Project Nodes Wired Directly to All 6 Highlighted Circuit Endpoints -->
    ${projectNodesMarkup}

    <!-- Top-Left Shoulder Header -->
    <g transform="translate(28, 22)">
      <circle class="cb-led" cx="6" cy="8" r="3.6" fill="${t.secondary}" />
      <circle cx="6" cy="8" r="1.4" fill="#ffffff" />
      <text x="18" y="11" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.primary}">${t.isCyberpunk ? 'CYBERPUNK // PCB' : t.isLight ? 'CERAMIC // PCB' : 'OBSIDIAN // PCB'}</text>
      <text x="18" y="25" font-family="${MONO_STACK}" font-size="8.4" letter-spacing="0.9" fill="${t.muted}">${endpointProjects.length} ENDPOINTS · LIVE</text>
    </g>

    <!-- Top Center Recessed Bridge Status -->
    <text x="${W / 2}" y="54" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="700" letter-spacing="2.2" fill="${t.highlight}">${t.isCyberpunk ? 'NETRUN // ACTIVE' : t.isLight ? 'CERAMIC // LOCKED' : 'SIGNAL // LOCKED'}</text>

    <!-- Top-Right Shoulder Chamfered Handle Badge -->
    <g transform="translate(656, 18)">
      <polygon points="0,7 7,0 174,0 174,23 167,30 0,30" fill="${t.surface}" stroke="${handleStroke}" stroke-width="1.3" />
      <circle class="cb-led" cx="15" cy="15" r="3" fill="${t.primary}" />
      <text x="27" y="19" font-family="${MONO_STACK}" font-size="11" font-weight="700" fill="${t.heading}">@${esc(truncate(username, 17))}</text>
    </g>

    <!-- Bottom-Left Shoulder Identity -->
    <g transform="translate(28, 466)">
      <text x="0" y="18" font-family="${SANS_STACK}" font-size="20" font-weight="900" letter-spacing="-0.4" fill="${t.heading}">${esc(displayName)}</text>
      <text x="0" y="34" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" letter-spacing="0.5" fill="${t.muted}">${esc(truncate(subMeta, 30))}</text>
    </g>

    <!-- Bottom-Right Symmetrical Telemetry Deck (cleanly clear of bottom notch y=504) -->
    <g transform="translate(596, 462)">
      <polygon points="8,0 234,0 234,32 226,40 0,40 0,8" fill="${t.surface}" stroke="${handleStroke}" stroke-width="1.25" />
      <text x="14" y="15" font-family="${MONO_STACK}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.muted}">NODES</text>
      <text x="14" y="31" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${t.primary}">${esc(formatCompact(config.repoCount))}</text>

      <line x1="80" y1="8" x2="80" y2="32" stroke="${t.traceDim}" stroke-width="1.1" />
      <text x="92" y="15" font-family="${MONO_STACK}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.isCyberpunk ? '#f472b6' : t.muted}">STARS</text>
      <text x="92" y="31" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${t.highlight}">${esc(formatCompact(config.totalStars))}</text>

      <line x1="158" y1="8" x2="158" y2="32" stroke="${t.traceDim}" stroke-width="1.1" />
      <text x="170" y="15" font-family="${MONO_STACK}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.muted}">CYCLES</text>
      <text x="170" y="31" font-family="${MONO_STACK}" font-size="12.5" font-weight="800" fill="${t.heading}">${esc(formatCompact(config.totalContributions))}</text>
    </g>

    <!-- Symmetrical 4-Corner Tactical Brackets following outer chamfer -->
    <path d="M 7 47 L 7 29 L 29 7 L 47 7" fill="none" stroke="${bracketTL}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M ${W - 47} 7 L ${W - 29} 7 L ${W - 7} 29 L ${W - 7} 47" fill="none" stroke="${bracketTR}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M 7 ${H - 47} L 7 ${H - 29} L 29 ${H - 7} L 47 ${H - 7}" fill="none" stroke="${bracketBL}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M ${W - 47} ${H - 7} L ${W - 29} ${H - 7} L ${W - 7} ${H - 29} L ${W - 7} ${H - 47}" fill="none" stroke="${bracketBR}" stroke-width="2.6" stroke-linecap="square" />
  </g>

  <path d="${outerFramePath}" fill="none" stroke="${borderStroke}" stroke-width="1.8" />
</svg>`;
}

function generateCircuitCoreSvg(config: MixtapeConfig): string {
  const t = getCircuitTheme(config.circuitStyleId);
  const W = 860;
  const H = 196;
  const username = config.username.trim() || 'developer';
  const displayName = truncate(config.displayName.trim() || username, 34);
  const bioLines = wrapLines(config.bio || 'Building resilient software systems and open-source tools.', 64, 2);
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'CC';

  const leftPins = [44, 68, 92, 116, 140, 164]
    .map(
      (py, i) =>
        `<rect x="2" y="${py}" width="10" height="6" rx="1.5" fill="${t.pinFill}" /><rect x="2" y="${py + 1.5}" width="5" height="3" rx="1" fill="${t.isCyberpunk && i % 2 === 0 ? t.primary : t.pinTip}" opacity="0.85" />`
    )
    .join('');
  const rightPins = [44, 68, 92, 116, 140, 164]
    .map(
      (py, i) =>
        `<rect x="${W - 12}" y="${py}" width="10" height="6" rx="1.5" fill="${t.pinFill}" /><rect x="${W - 7}" y="${py + 1.5}" width="5" height="3" rx="1" fill="${t.isCyberpunk && i % 2 === 1 ? t.primary : t.pinTip}" opacity="0.85" />`
    )
    .join('');

  const dieX = 716;
  const dieY = 28;
  const dieSize = 104;

  const avatarMarkup = config.avatarDataUri
    ? `<image href="${esc(config.avatarDataUri)}" x="${dieX + 6}" y="${dieY + 6}" width="${dieSize - 12}" height="${dieSize - 12}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cb-core-avatar)" />`
    : `<rect x="${dieX + 6}" y="${dieY + 6}" width="${dieSize - 12}" height="${dieSize - 12}" rx="8" fill="${t.surface}" />
       <path d="M ${dieX + 18} ${dieY + 34} L ${dieX + 34} ${dieY + 34} M ${dieX + 70} ${dieY + 70} L ${dieX + 86} ${dieY + 70}" stroke="${t.primary}" stroke-width="1.4" opacity="0.55" />
       <text x="${dieX + dieSize / 2}" y="${dieY + dieSize / 2 + 10}" text-anchor="middle" font-family="${MONO_STACK}" font-size="28" font-weight="800" fill="${t.primary}">${esc(initials)}</text>`;

  const stats = [
    { label: 'REPOSITORIES', value: formatCompact(config.repoCount), accent: t.isCyberpunk ? t.primary : t.heading, dot: t.primary },
    { label: 'TOTAL STARS', value: formatCompact(config.totalStars), accent: t.highlight, dot: t.secondary },
    { label: 'CONTRIBUTIONS', value: formatCompact(config.totalContributions), accent: t.heading, dot: t.tertiary },
    { label: 'FOLLOWERS', value: formatCompact(config.followers), accent: t.heading, dot: t.primary },
  ];

  const statCells = stats
    .map((st, idx) => {
      const sx = 34 + idx * 164;
      const cellOutline = `<polygon points="6,0 152,0 152,36 146,42 0,42 0,6" fill="${t.surface}" stroke="${t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.1' : '1.05'}" />`;
      return `
      <g transform="translate(${sx}, 136)">
        ${cellOutline}
        <circle cx="11" cy="14" r="2.3" fill="${st.dot}" />
        <text x="20" y="17" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">${st.label}</text>
        <text x="12" y="34" font-family="${MONO_STACK}" font-size="14" font-weight="800" fill="${st.accent}">${esc(st.value)}</text>
      </g>`;
    })
    .join('');

  const outerShape = `<path d="${chamferRectPath(12, 2, W - 24, H - 4, 16)}" fill="url(#cb-core-bg)" stroke="${t.isCyberpunk ? 'url(#cb-core-border)' : t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.6' : '1.4'}" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Processor Core — ${esc(displayName)}">
  <defs>
    <linearGradient id="cb-core-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-core-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
    <clipPath id="cb-core-avatar">
      <rect x="${dieX + 6}" y="${dieY + 6}" width="${dieSize - 12}" height="${dieSize - 12}" rx="8" />
    </clipPath>
  </defs>

  ${outerShape}
  ${leftPins}
  ${rightPins}

  <!-- Trace connector lines between header and silicon die -->
  <path d="M 210 34 L 680 34 L 696 50 L 716 50" fill="none" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="696" cy="50" r="2.4" fill="${t.secondary}" opacity="0.85" />
  <path d="M 692 157 L 768 157 L 768 132" fill="none" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="768" cy="157" r="2.4" fill="${t.primary}" opacity="0.85" />

  <!-- Section Tag -->
  <text x="34" y="38" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk ? t.secondary : t.primary}">// PROCESSOR CORE</text>

  <!-- Identity Title & Bio -->
  ${
    t.isCyberpunk
      ? `<text x="32.8" y="72" font-family="${SANS_STACK}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="#ff2e97" opacity="0.65">${esc(displayName)}</text>
         <text x="35.2" y="72" font-family="${SANS_STACK}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="#42e8e0" opacity="0.65">${esc(displayName)}</text>`
      : ''
  }
  <text x="34" y="72" font-family="${SANS_STACK}" font-size="25" font-weight="800" letter-spacing="-0.4" fill="${t.heading}">${esc(displayName)}</text>
  <text x="34" y="96" font-family="${SANS_STACK}" font-size="13" fill="${t.body}">${esc(bioLines[0] || '')}</text>
  ${
    bioLines[1]
      ? `<text x="34" y="115" font-family="${SANS_STACK}" font-size="13" fill="${t.muted}">${esc(bioLines[1])}</text>`
      : `<text x="34" y="115" font-family="${MONO_STACK}" font-size="10.5" fill="${t.muted}">${esc(
          [config.role.trim(), config.location.trim(), `@${username}`].filter(Boolean).join(' · ')
        )}</text>`
  }

  <!-- Telemetry Register Strip -->
  ${statCells}

  <!-- Chamfered Silicon Die Avatar -->
  <rect x="${dieX}" y="${dieY}" width="${dieSize}" height="${dieSize}" rx="12" fill="${t.bgStart}" stroke="${t.isCyberpunk ? 'url(#cb-core-border)' : t.primary}" stroke-width="1.5" />
  ${avatarMarkup}
  <rect x="${dieX + 22}" y="${dieY + dieSize + 8}" width="60" height="16" rx="4" fill="${t.surface}" stroke="${t.surfaceBorder}" stroke-width="1" />
  <text x="${dieX + dieSize / 2}" y="${dieY + dieSize + 19}" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1" fill="${t.highlight}">DIE-01</text>
</svg>`;
}

function generateCircuitModulesSvg(config: MixtapeConfig): string {
  const t = getCircuitTheme(config.circuitStyleId);
  const W = 860;
  const H = 338;
  const featured = config.tracks.slice(0, 4);

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbBusPulseY {
      0% { transform: translateY(0px); opacity: 0; }
      15% { opacity: 1; }
      85% { opacity: 1; }
      100% { transform: translateY(232px); opacity: 0; }
    }
    .cb-bus-pkt { animation: cbBusPulseY 3.6s linear infinite; }
  </style>`
    : '';

  const cards = featured
    .map((repo, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = col === 0 ? 30 : 444;
      const cy = row === 0 ? 64 : 196;
      const cw = 386;
      const ch = 116;
      const descLines = wrapLines(repo.description || 'Active repository module.', 46, 2);
      const accent = t.moduleColors[idx % 4];
      const langColor = repo.languageColor || accent;
      const modId = `MOD-0${idx + 1}`;
      const busStub =
        col === 0
          ? `<line x1="${cx + cw}" y1="${cy + ch / 2}" x2="430" y2="${cy + ch / 2}" stroke="${accent}" stroke-width="1.5" opacity="0.7" /><circle cx="${cx + cw}" cy="${cy + ch / 2}" r="2.8" fill="${accent}" />`
          : `<line x1="430" y1="${cy + ch / 2}" x2="${cx}" y2="${cy + ch / 2}" stroke="${accent}" stroke-width="1.5" opacity="0.7" /><circle cx="${cx}" cy="${cy + ch / 2}" r="2.8" fill="${accent}" />`;

      const chipShell = `<polygon points="10,0 ${cw},0 ${cw},${ch - 10} ${cw - 10},${ch} 0,${ch} 0,10" fill="${t.surface}" stroke="${t.isCyberpunk ? accent : t.surfaceBorder}" stroke-width="1.25" stroke-opacity="${t.isCyberpunk ? '0.78' : '1'}" />`;

      return `
      ${busStub}
      <g transform="translate(${cx}, ${cy})">
        ${chipShell}
        <rect x="16" y="0" width="56" height="2.6" rx="1.2" fill="${accent}" />
        <circle cx="12" cy="14" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="${cw - 12}" cy="14" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="12" cy="${ch - 14}" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="${cw - 12}" cy="${ch - 14}" r="1.8" fill="${t.surfaceBorder}" />

        <text x="22" y="25" font-family="${MONO_STACK}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${accent}">${modId}</text>
        <text x="${cw - 22}" y="25" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${t.highlight}">★ ${esc(formatCompact(repo.stars))}</text>

        <text x="22" y="48" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${t.heading}">${esc(truncate(repo.name, 28))}</text>

        <text x="22" y="68" font-family="${SANS_STACK}" font-size="11.5" fill="${t.body}">${esc(descLines[0] || '')}</text>
        ${descLines[1] ? `<text x="22" y="84" font-family="${SANS_STACK}" font-size="11.5" fill="${t.muted}">${esc(descLines[1])}</text>` : ''}

        <circle cx="26" cy="${ch - 15}" r="3.6" fill="${esc(langColor)}" />
        <text x="36" y="${ch - 11.5}" font-family="${MONO_STACK}" font-size="10" font-weight="600" fill="${t.body}">${esc(truncate(repo.language || 'Code', 18))}</text>
        <text x="${cw - 22}" y="${ch - 11.5}" text-anchor="end" font-family="${MONO_STACK}" font-size="9" letter-spacing="0.8" fill="${t.muted}">MOUNTED</text>
      </g>`;
    })
    .join('');

  const outerShape = `<path d="${chamferRectPath(2, 2, W - 4, H - 4, 16)}" fill="url(#cb-mod-bg)" stroke="${t.isCyberpunk ? 'url(#cb-mod-border)' : t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.6' : '1.4'}" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mounted Modules — Featured Repositories">
  <defs>
    <linearGradient id="cb-mod-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-mod-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
  </defs>
  ${animCss}

  ${outerShape}
  ${renderMountingHoles(W, H, t)}

  <text x="30" y="38" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk ? t.secondary : t.primary}">// MOUNTED MODULES</text>
  <line x1="186" y1="34" x2="720" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="720" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="830" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" letter-spacing="1" fill="${t.muted}">${featured.length} ACTIVE CHIPS</text>

  <line x1="430" y1="68" x2="430" y2="306" stroke="${t.traceDim}" stroke-width="2" />
  <circle cx="430" cy="68" r="3" fill="${t.primary}" opacity="0.85" />
  <circle cx="430" cy="306" r="3" fill="${t.secondary}" opacity="0.85" />
  ${config.animateReels ? `<circle class="cb-bus-pkt" cx="430" cy="70" r="3.4" fill="${t.highlight}" />` : ''}

  ${cards}
</svg>`;
}

function generateCircuitBusSvg(config: MixtapeConfig): string {
  const t = getCircuitTheme(config.circuitStyleId);
  const genres = config.genres.slice(0, 6);
  const W = 860;
  const rowH = 30;
  const H = Math.max(194, 78 + genres.length * rowH + 18);
  const trackStart = 200;
  const trackMaxW = 556;

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbTraceGlow {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .cb-via-glow { animation: cbTraceGlow 2.8s ease-in-out infinite; }
  </style>`
    : '';

  const rows = genres
    .map((g, idx) => {
      const y = 78 + idx * rowH;
      const pct = Math.max(2, Math.min(100, g.percent));
      const fillW = Math.max(18, Math.round((pct / 100) * trackMaxW));
      const padX = trackStart + fillW;
      const delay = (idx * 0.35).toFixed(2);
      const viaRing = t.isCyberpunk ? t.endpointColors[idx % 6] : t.primary;

      return `
      <g>
        <rect x="30" y="${y - 9}" width="8" height="8" rx="1.5" fill="${esc(g.color || viaRing)}" />
        <text x="48" y="${y - 1}" font-family="${SANS_STACK}" font-size="12.5" font-weight="600" fill="${t.heading}">${esc(truncate(g.name, 17))}</text>

        <line x1="${trackStart}" y1="${y - 5}" x2="${trackStart + trackMaxW}" y2="${y - 5}" stroke="${t.isCyberpunk ? '#1b1436' : t.isLight ? '#dce5ef' : '#142636'}" stroke-width="6" stroke-linecap="round" />

        <line x1="${trackStart}" y1="${y - 5}" x2="${padX}" y2="${y - 5}" stroke="url(#cb-trace-grad)" stroke-width="6" stroke-linecap="round" />
        <line x1="${trackStart}" y1="${y - 5}" x2="${padX}" y2="${y - 5}" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.45" />

        <circle cx="${padX}" cy="${y - 5}" r="5.5" fill="${t.bgStart}" stroke="${viaRing}" stroke-width="1.6" />
        <circle class="cb-via-glow" style="animation-delay: ${delay}s" cx="${padX}" cy="${y - 5}" r="2.4" fill="${esc(g.color || viaRing)}" />

        <text x="826" y="${y - 1}" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${t.isCyberpunk ? t.highlight : t.primary}">${pct}%</text>
      </g>`;
    })
    .join('');

  const outerShape = `<path d="${chamferRectPath(2, 2, W - 4, H - 4, 16)}" fill="url(#cb-bus-bg)" stroke="${t.isCyberpunk ? 'url(#cb-bus-border)' : t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.6' : '1.4'}" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Signal Bus — Languages">
  <defs>
    <linearGradient id="cb-bus-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-bus-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
    <linearGradient id="cb-trace-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      ${
        t.isCyberpunk
          ? `<stop offset="0%" stop-color="#ff2e97" />
             <stop offset="55%" stop-color="#a855f7" />
             <stop offset="100%" stop-color="#42e8e0" />`
          : t.isLight
            ? `<stop offset="0%" stop-color="#0d6e8c" />
               <stop offset="65%" stop-color="#0b8a87" />
               <stop offset="100%" stop-color="#14b8a6" />`
            : `<stop offset="0%" stop-color="#196b78" />
               <stop offset="65%" stop-color="#42e8e0" />
               <stop offset="100%" stop-color="#8bf9f3" />`
      }
    </linearGradient>
  </defs>
  ${animCss}

  ${outerShape}
  ${renderMountingHoles(W, H, t)}

  <text x="30" y="38" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk ? t.secondary : t.primary}">// SIGNAL BUS — LANGUAGES</text>
  <line x1="230" y1="34" x2="720" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="720" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="826" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" letter-spacing="1" fill="${t.muted}">${genres.length} CHANNELS</text>

  ${rows}
</svg>`;
}

function generateCircuitPulseSvg(config: MixtapeConfig): string {
  const t = getCircuitTheme(config.circuitStyleId);
  const W = 860;
  const H = 248;
  const bars = config.weeklyBars.length >= 26 ? config.weeklyBars.slice(-26) : config.weeklyBars;
  const padded = Array.from({ length: 26 }, (_, i) => bars[i] ?? 0);
  const maxVal = Math.max(1, ...padded);

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbPeakCell {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .cb-peak { animation: cbPeakCell 2.6s ease-in-out infinite; }
  </style>`
    : '';

  const cellSize = 16;
  const gap = 5;
  const startX = 32;
  const startY = 74;

  const cells: string[] = [];
  for (let w = 0; w < 26; w++) {
    const weekTotal = padded[w];
    for (let d = 0; d < 7; d++) {
      const hash = ((w * 37 + d * 17 + 13) % 11) / 10;
      const ratio = weekTotal / maxVal;
      let level = 0;
      if (weekTotal > 0) {
        const score = ratio * 0.78 + hash * 0.32;
        if (score > 0.86) level = 4;
        else if (score > 0.62) level = 3;
        else if (score > 0.36) level = 2;
        else if (score > 0.14) level = 1;
      }
      const x = startX + w * (cellSize + gap);
      const y = startY + d * (cellSize + gap);
      const isPeak = level >= 3;
      const cls = isPeak && config.animateReels ? ' class="cb-peak"' : '';
      const delay = isPeak
        ? ` style="animation-delay: ${((w * 0.13 + d * 0.21) % 2.4).toFixed(2)}s"`
        : '';
      cells.push(
        `<rect${cls}${delay} x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="3.5" fill="${t.heatmap[level]}" stroke="${level > 0 ? t.heatmapBorderActive : t.heatmapBorderIdle}" stroke-width="0.8" />`
      );
    }
  }

  const outerShape = `<path d="${chamferRectPath(2, 2, W - 4, H - 4, 16)}" fill="url(#cb-pulse-bg)" stroke="${t.isCyberpunk ? 'url(#cb-pulse-border)' : t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.6' : '1.4'}" />`;

  const counterShell = (accent: string) =>
    `<polygon points="7,0 204,0 204,37 197,44 0,44 0,7" fill="${t.surface}" stroke="${t.isCyberpunk ? accent : t.surfaceBorder}" stroke-width="${t.isCyberpunk ? '1.15' : '1.1'}" stroke-opacity="${t.isCyberpunk ? '0.7' : '1'}" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Clock Signal — 26 Weeks Activity">
  <defs>
    <linearGradient id="cb-pulse-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-pulse-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
  </defs>
  ${animCss}

  ${outerShape}
  ${renderMountingHoles(W, H, t)}

  <text x="32" y="38" font-family="${MONO_STACK}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk ? t.secondary : t.primary}">// CLOCK SIGNAL — 26 WEEKS</text>
  <line x1="252" y1="34" x2="724" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="724" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="826" y="38" text-anchor="end" font-family="${MONO_STACK}" font-size="10" letter-spacing="1" fill="${t.muted}">VIA MATRIX</text>

  ${cells.join('\n  ')}

  <line x1="600" y1="68" x2="600" y2="218" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="600" cy="68" r="2.2" fill="${t.primary}" opacity="0.85" />
  <circle cx="600" cy="218" r="2.2" fill="${t.secondary}" opacity="0.85" />

  <g transform="translate(622, 72)">
    ${counterShell(t.primary)}
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">CURRENT STREAK</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.primary}">${config.currentStreak} ${config.currentStreak === 1 ? 'day' : 'days'}</text>
  </g>

  <g transform="translate(622, 124)">
    ${counterShell(t.secondary)}
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">PEAK STREAK</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.isCyberpunk ? t.highlight : t.heading}">${config.longestStreak} ${config.longestStreak === 1 ? 'day' : 'days'}</text>
  </g>

  <g transform="translate(622, 176)">
    ${counterShell(t.tertiary)}
    <text x="14" y="16" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">ANNUAL CYCLES</text>
    <text x="14" y="35" font-family="${MONO_STACK}" font-size="15.5" font-weight="800" fill="${t.heading}">${esc(config.totalContributions.toLocaleString())}</text>
  </g>
</svg>`;
}

export function generateAllCircuitSvgs(config: MixtapeConfig): GeneratedCircuitBundle {
  return {
    'circuit-hero.svg': generateCircuitHeroSvg(config),
    'circuit-core.svg': generateCircuitCoreSvg(config),
    'circuit-modules.svg': generateCircuitModulesSvg(config),
    'circuit-bus.svg': generateCircuitBusSvg(config),
    'circuit-pulse.svg': generateCircuitPulseSvg(config),
  };
}
