import { escapeXml, hashSeed } from '../../shared/svgUtils';
import { hexToNormalizedRgb, SquaresPalette } from './palette';

/**
 * Clean minimal inline geometric/line icons for common dev tools & languages,
 * with a clean </> code fallback for custom tools.
 */
export function renderStackToolIcon(
  toolName: string,
  x: number,
  y: number,
  size: number,
  color: string,
  accent: string
): string {
  const key = toolName.trim().toLowerCase();
  const s = size / 24;
  const wrap = (inner: string) =>
    `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${s.toFixed(3)})" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;

  if (key.includes('typescript') || key === 'ts') {
    return wrap(
      `<rect x="3" y="3" width="18" height="18" rx="3" stroke="${accent}" />
       <path d="M7 10h6M10 10v7" />
       <path d="M17 11.2c-.5-.6-1.3-.9-2-.7-.8.2-1.2.8-1.1 1.5.1.8.8 1.1 1.7 1.4 1 .3 1.6.7 1.6 1.7 0 1-.8 1.7-2 1.7-.9 0-1.6-.3-2.1-.9" />`
    );
  }
  if (key.includes('javascript') || key === 'js') {
    return wrap(
      `<rect x="3" y="3" width="18" height="18" rx="3" stroke="${accent}" />
       <path d="M10.5 10v5.5a1.8 1.8 0 0 1-3.3 1" />
       <path d="M17.2 11.2c-.5-.6-1.3-.9-2-.7-.8.2-1.2.8-1.1 1.5.1.8.8 1.1 1.7 1.4 1 .3 1.6.7 1.6 1.7 0 1-.8 1.7-2 1.7-.9 0-1.6-.3-2.1-.9" />`
    );
  }
  if (key.includes('python') || key === 'py') {
    return wrap(
      `<path d="M12 4c-3.2 0-3.5 1.4-3.5 3v2h5.5v1H7.5C5.2 10 4 11.4 4 13.8c0 2.4 1.1 3.7 3.2 3.7H9v-2.2c0-1.6 1.1-2.8 2.8-2.8h4.2c1.2 0 2-.9 2-2.1V7c0-1.7-1.2-3-6-3z" />
       <path d="M12 20c3.2 0 3.5-1.4 3.5-3v-2H10v-1h6.5c2.3 0 3.5-1.4 3.5-3.8 0-2.4-1.1-3.7-3.2-3.7H15v2.2c0 1.6-1.1 2.8-2.8 2.8H8c-1.2 0-2 .9-2 2.1V17c0 1.7 1.2 3 6 3z" stroke="${accent}" />`
    );
  }
  if (key.includes('react') || key.includes('next')) {
    return wrap(
      `<circle cx="12" cy="12" r="2" fill="${accent}" stroke="none" />
       <ellipse cx="12" cy="12" rx="9" ry="3.8" />
       <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
       <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />`
    );
  }
  if (key.includes('node')) {
    return wrap(
      `<polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="${accent}" />
       <path d="M9.5 14.5v-5l5 5v-5" />`
    );
  }
  if (key.includes('rust')) {
    return wrap(
      `<circle cx="12" cy="12" r="6.5" stroke="${accent}" />
       <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
       <path d="M9.5 15V9h3.4a1.8 1.8 0 0 1 0 3.6H9.5M12.5 12.6L15 15" />`
    );
  }
  if (key === 'go' || key.includes('golang')) {
    return wrap(
      `<path d="M11 8.5a4.5 4.5 0 1 0 0 7h3.5v-3H11.5" stroke="${accent}" />
       <circle cx="17.5" cy="12" r="3" />`
    );
  }
  if (key.includes('css') || key.includes('tailwind')) {
    return wrap(
      `<path d="M5 9.5c1-2.5 3.5-3.5 6-2 1.8 1.1 2.8 1.5 4.2.8 1-.5 1.8-1.3 2.3-2.3-.9 2.5-3.2 3.5-5.7 2.1-1.9-1.1-3-1.4-4.3-.7-.9.5-1.8 1.2-2.5 2.1z" stroke="${accent}" />
       <path d="M6.5 15.5c1-2.5 3.5-3.5 6-2 1.8 1.1 2.8 1.5 4.2.8 1-.5 1.8-1.3 2.3-2.3-.9 2.5-3.2 3.5-5.7 2.1-1.9-1.1-3-1.4-4.3-.7-.9.5-1.8 1.2-2.5 2.1z" />`
    );
  }
  if (key.includes('html') || key.includes('vue') || key.includes('svelte')) {
    return wrap(
      `<polygon points="4,4 20,4 18.5,17.5 12,20.5 5.5,17.5" stroke="${accent}" />
       <path d="M8.5 8.5h7l-.3 3h-6.4l.4 3.5 2.8 1 2.8-1 .3-1.8" />`
    );
  }
  if (key.includes('docker')) {
    return wrap(
      `<path d="M3 13.5h15.5c1.5 0 2.5-.8 2.5-2.2 0-1-.7-1.7-1.4-2-.4 1-.3 2 .2 2.7" stroke="${accent}" />
       <path d="M4 13.5c0 3.8 2.8 6.5 7.5 6.5 4.2 0 6.8-2.4 7.3-6.5" />
       <rect x="6" y="9" width="3" height="2.5" />
       <rect x="10" y="9" width="3" height="2.5" />
       <rect x="14" y="9" width="3" height="2.5" />
       <rect x="10" y="5.5" width="3" height="2.5" />`
    );
  }
  if (key.includes('git')) {
    return wrap(
      `<circle cx="7" cy="6.5" r="2.2" stroke="${accent}" />
       <circle cx="7" cy="17.5" r="2.2" />
       <circle cx="17" cy="10" r="2.2" stroke="${accent}" />
       <path d="M7 8.7v6.6M9 17.5c4.5 0 8-2.2 8-5.3" />`
    );
  }
  if (key.includes('matlab') || key.includes('octave') || key.includes('math')) {
    return wrap(
      `<path d="M3 14.5l4-3.5 3.5 2.5 5-8.5 5.5 9.5-5.5 2.5-4.5-3.5-4 3.5z" stroke="${accent}" />`
    );
  }
  if (key.includes('shell') || key.includes('bash') || key.includes('linux')) {
    return wrap(
      `<rect x="3" y="4.5" width="18" height="15" rx="2.5" />
       <path d="M7.5 9.5l3 2.5-3 2.5" stroke="${accent}" />
       <path d="M12.5 14.5h4" />`
    );
  }
  if (key.includes('sql') || key.includes('postgres') || key.includes('mongo') || key.includes('redis')) {
    return wrap(
      `<ellipse cx="12" cy="6.5" rx="7" ry="2.5" stroke="${accent}" />
       <path d="M5 6.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11" />
       <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />`
    );
  }

  // Crisp default developer bracket glyph
  return wrap(
    `<path d="M8.5 7.5L4 12l4.5 4.5" stroke="${accent}" />
     <path d="M15.5 7.5L20 12l-4.5 4.5" stroke="${accent}" />
     <path d="M13.5 6.5l-3 11" />`
  );
}

/**
 * Renders the 40x40 rounded-square mosaic portrait in 7 shades of the accent.
 * When avatarDataUri is set, uses SVG grayscale + discrete 7-shade ramp filter
 * masked by a 40x40 grid of rounded squares; background pixels stay empty squares.
 * When avatarDataUri is empty, draws a crisp 40x40 geometric portrait fallback.
 */
export function renderSquareGridPortrait(opts: {
  x: number;
  y: number;
  size: number;
  avatarDataUri: string;
  username: string;
  pal: SquaresPalette;
  animate: boolean;
}): string {
  const { x, y, size, avatarDataUri, username, pal, animate } = opts;
  const grid = 40;
  const pitch = size / grid;
  const sqSize = Math.max(2, pitch - 1.1);
  const rx = Math.max(0.8, sqSize * 0.24).toFixed(2);

  if (avatarDataUri) {
    const rStops: string[] = [];
    const gStops: string[] = [];
    const bStops: string[] = [];
    for (const hex of pal.portraitLuminanceRamp) {
      const [r, g, b] = hexToNormalizedRgb(hex);
      rStops.push(r.toFixed(3));
      gStops.push(g.toFixed(3));
      bStops.push(b.toFixed(3));
    }

    const maskRects: string[] = [];
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        const nx = (c + 0.5 - grid / 2) / (grid / 2);
        const ny = (r + 0.5 - grid / 2) / (grid / 2);
        const edgeDist = Math.max(Math.abs(nx), Math.abs(ny));
        const radialDist = Math.hypot(nx * 0.94, ny * 0.94);
        // Feather outer edge subtly into background empty squares
        const visible = radialDist <= 1.06 && edgeDist <= 0.98;
        if (!visible) continue;
        const opacity = radialDist > 0.9 ? '0.45' : '1';
        maskRects.push(
          `<rect x="${(x + c * pitch).toFixed(1)}" y="${(y + r * pitch).toFixed(1)}" width="${sqSize.toFixed(1)}" height="${sqSize.toFixed(1)}" rx="${rx}" fill="#ffffff" fill-opacity="${opacity}" />`
        );
      }
    }

    return `<defs>
      <filter id="sqPortraitRamp" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="${rStops.join(' ')}" />
          <feFuncG type="discrete" tableValues="${gStops.join(' ')}" />
          <feFuncB type="discrete" tableValues="${bStops.join(' ')}" />
        </feComponentTransfer>
      </filter>
      <mask id="sqPortraitGridMask">
        ${maskRects.join('\n        ')}
      </mask>
    </defs>
    <g>
      <rect x="${x - 6}" y="${y - 6}" width="${size + 12}" height="${size + 12}" rx="12" fill="${pal.cardInnerBg}" stroke="${pal.border}" stroke-width="1.4" />
      <image href="${escapeXml(avatarDataUri)}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" filter="url(#sqPortraitRamp)" mask="url(#sqPortraitGridMask)" />
    </g>`;
  }

  // Geometric 40x40 fallback portrait made strictly of rounded squares in the 7 accent shades
  const seed = hashSeed(username || 'gitdeck');
  const cells: string[] = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const nx = (c + 0.5 - grid / 2) / (grid / 2);
      const ny = (r + 0.5 - grid / 2) / (grid / 2);

      // Head + shoulders + subtle hair & facial feature shading in 7 shades
      const head = Math.hypot(nx / 0.42, (ny + 0.14) / 0.48);
      const shoulders = Math.hypot(nx / 0.88, (ny - 0.92) / 0.56);
      const isLeftEye = Math.hypot((nx + 0.14) / 0.08, (ny + 0.16) / 0.06) < 1;
      const isRightEye = Math.hypot((nx - 0.14) / 0.08, (ny + 0.16) / 0.06) < 1;
      const isSmile = Math.abs(nx) < 0.14 && ny > 0.08 && ny < 0.17;
      const isHair = head < 1.02 && ny < -0.26;

      let level = 0;
      if (head < 0.96) {
        if (isLeftEye || isRightEye || isSmile) {
          level = 6;
        } else if (isHair) {
          level = 5;
        } else {
          const highlight = Math.hypot(nx - 0.1, ny + 0.04);
          level = highlight < 0.25 ? 4 : highlight < 0.48 ? 3 : 2;
        }
      } else if (shoulders < 0.96) {
        level = Math.abs(nx) < 0.24 && ny < 0.62 ? 4 : 3;
      } else {
        const bgDot = hashSeed(`${seed}:${r}:${c}`) % 18;
        level = bgDot === 0 ? 1 : 0;
      }

      const cx = (x + c * pitch).toFixed(1);
      const cy = (y + r * pitch).toFixed(1);
      const isFeature = level >= 3;
      const delay = ((c + r) * 0.008).toFixed(3);
      const clsAttr =
        animate && isFeature && (c + r) % 3 === 0
          ? ` class="sq-cell" style="animation-delay:${delay}s"`
          : '';
      cells.push(
        `<rect${clsAttr} x="${cx}" y="${cy}" width="${sqSize.toFixed(1)}" height="${sqSize.toFixed(1)}" rx="${rx}" fill="${pal.portraitShades[level]}" />`
      );
    }
  }

  return `<g>
    <rect x="${x - 6}" y="${y - 6}" width="${size + 12}" height="${size + 12}" rx="12" fill="${pal.cardInnerBg}" stroke="${pal.border}" stroke-width="1.4" />
    ${cells.join('\n    ')}
  </g>`;
}
