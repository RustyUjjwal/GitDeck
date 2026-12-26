import { flushSync } from 'react-dom';

export interface WipeOrigin {
  x: number;
  y: number;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

const WIPE_DURATION_MS = 780;
const WIPE_EASING = 'cubic-bezier(0.26, 0.88, 0.34, 1)';
const VIEWBOX_SIZE = 200;
const VIEWBOX_CENTER = VIEWBOX_SIZE / 2;

let activeTransition: ViewTransitionLike | null = null;
let toggleSeed = 0;

interface Point {
  x: number;
  y: number;
}

function buildInkBlotMaskDataUri(phase: number): { dataUri: string; minRadius: number } {
  const samples = 48;
  const pts: Point[] = [];
  let minRadius = Infinity;
  const peaks: Array<{ angle: number; radius: number }> = [];

  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const radius =
      58 +
      10.5 * Math.sin(4 * theta + phase) +
      8.0 * Math.cos(7 * theta - phase * 0.72) +
      5.2 * Math.sin(10 * theta + phase * 1.35) +
      3.1 * Math.cos(14 * theta - phase * 0.45);

    if (radius < minRadius) minRadius = radius;
    pts.push({
      x: VIEWBOX_CENTER + radius * Math.cos(theta),
      y: VIEWBOX_CENTER + radius * Math.sin(theta),
    });

    peaks.push({ angle: theta, radius });
  }

  // Convert closed ring to smooth Catmull-Rom cubic Bezier segments
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < samples; i++) {
    const p0 = pts[(i - 1 + samples) % samples];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % samples];
    const p3 = pts[(i + 2) % samples];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  d += ' Z';

  // Pick local lobe peaks to scatter small wet ink droplets ahead of the blot
  const droplets: string[] = [];
  for (let i = 0; i < samples; i++) {
    const prev = peaks[(i - 1 + samples) % samples].radius;
    const curr = peaks[i];
    const next = peaks[(i + 1) % samples].radius;
    if (curr.radius > prev && curr.radius >= next && curr.radius > 62) {
      const dist = Math.min(91, curr.radius + 5.5 + ((i * 7) % 5));
      const dropR = 2.6 + ((i * 11) % 3) * 1.15;
      const dx = VIEWBOX_CENTER + dist * Math.cos(curr.angle);
      const dy = VIEWBOX_CENTER + dist * Math.sin(curr.angle);
      droplets.push(`<circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="${dropR.toFixed(2)}"/>`);
    }
  }

  // Add subtle secondary beadlets inside valleys for an organic splatter silhouette
  for (let j = 0; j < 6; j++) {
    const a = phase * 0.5 + (j / 6) * Math.PI * 2 + 0.28;
    const dist = 76 + (j % 3) * 5;
    const r = 1.9 + (j % 2) * 1.4;
    const dx = VIEWBOX_CENTER + dist * Math.cos(a);
    const dy = VIEWBOX_CENTER + dist * Math.sin(a);
    droplets.push(`<circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="${r.toFixed(2)}"/>`);
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}">` +
    `<g fill="#000">` +
    `<path d="${d}"/>` +
    droplets.join('') +
    `</g></svg>`;

  return {
    dataUri: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
    minRadius,
  };
}

export function getElementCenterOrigin(el?: Element | null): WipeOrigin | undefined {
  if (!el || typeof window === 'undefined') return undefined;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return undefined;
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function resolveFallbackOrigin(): WipeOrigin {
  if (typeof document !== 'undefined') {
    const toggleBtn = document.querySelector('[data-theme-toggle="true"]');
    const btnOrigin = getElementCenterOrigin(toggleBtn);
    if (btnOrigin) return btnOrigin;
  }
  return {
    x: Math.max(0, window.innerWidth - 180),
    y: 28,
  };
}

export function runThemeInkWipe(applyTheme: () => void, origin?: WipeOrigin): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    applyTheme();
    return;
  }

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithViewTransition;

  if (prefersReduced || typeof doc.startViewTransition !== 'function') {
    applyTheme();
    return;
  }

  if (activeTransition?.skipTransition) {
    try {
      activeTransition.skipTransition();
    } catch {
      // Ignore if the previous transition already settled
    }
    activeTransition = null;
  }

  const resolvedOrigin = origin ?? resolveFallbackOrigin();
  const x = Math.min(Math.max(0, resolvedOrigin.x), window.innerWidth);
  const y = Math.min(Math.max(0, resolvedOrigin.y), window.innerHeight);
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Rotate phase slightly on every toggle so each ink spread feels organic
  toggleSeed += 1;
  const phase = toggleSeed * 1.17;
  const { dataUri, minRadius } = buildInkBlotMaskDataUri(phase);

  // Ensure even the deepest valley between ink lobes clears the farthest corner
  const minFractionOfSize = minRadius / VIEWBOX_SIZE;
  const endSize = Math.ceil((endRadius / minFractionOfSize) * 1.08);
  const startSize = 24;
  const startPos = `${(x - startSize / 2).toFixed(1)}px ${(y - startSize / 2).toFixed(1)}px`;
  const endPos = `${(x - endSize / 2).toFixed(1)}px ${(y - endSize / 2).toFixed(1)}px`;

  const root = document.documentElement;
  root.style.setProperty('--theme-ink-mask', `url("${dataUri}")`);
  root.style.setProperty('--theme-ink-start-pos', startPos);
  root.classList.add('theme-wiping');

  const cleanup = () => {
    root.classList.remove('theme-wiping');
    root.style.removeProperty('--theme-ink-mask');
    root.style.removeProperty('--theme-ink-start-pos');
    if (activeTransition === transition) {
      activeTransition = null;
    }
  };

  let transition: ViewTransitionLike;
  try {
    transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyTheme();
      });
    });
  } catch {
    root.classList.remove('theme-wiping');
    root.style.removeProperty('--theme-ink-mask');
    root.style.removeProperty('--theme-ink-start-pos');
    applyTheme();
    return;
  }

  activeTransition = transition;

  transition.ready
    .then(() => {
      if (typeof root.animate !== 'function') return;
      root.animate(
        {
          maskSize: [`${startSize}px ${startSize}px`, `${endSize}px ${endSize}px`],
          maskPosition: [startPos, endPos],
        },
        {
          duration: WIPE_DURATION_MS,
          easing: WIPE_EASING,
          fill: 'forwards',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Transition may be skipped during rapid consecutive clicks
    });

  transition.finished.finally(cleanup);
}
