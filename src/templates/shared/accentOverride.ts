import { resolveValorantRank } from '../../config/presets';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';

export const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

export interface ResolvedAccentOverride {
  color: string;
  isShared: boolean;
}

export const CURATED_ACCENT_SWATCHES: ReadonlyArray<{ label: string; hex: string }> = [
  { label: 'Sky', hex: '#38bdf8' },
  { label: 'Emerald', hex: '#34d399' },
  { label: 'Crimson', hex: '#f43f5e' },
  { label: 'Amber', hex: '#f59e0b' },
  { label: 'Violet', hex: '#a78bfa' },
  { label: 'Coral', hex: '#fb7185' },
  { label: 'Teal', hex: '#2dd4bf' },
  { label: 'Gold', hex: '#eab308' },
];

export function resolveActiveAccentOverride(
  config: MixtapeConfig
): ResolvedAccentOverride | null {
  const themeColor = config.accentOverrides?.[config.templateId]?.trim();
  if (themeColor && HEX_COLOR_RE.test(themeColor)) {
    return { color: themeColor.toLowerCase(), isShared: false };
  }
  const globalColor = config.accentOverrides?.global?.trim();
  if (globalColor && HEX_COLOR_RE.test(globalColor)) {
    return { color: globalColor.toLowerCase(), isShared: true };
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function mixHex(hexA: string, hexB: string, ratioB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const ratioA = 1 - ratioB;
  return rgbToHex(r1 * ratioA + r2 * ratioB, g1 * ratioA + g2 * ratioB, b1 * ratioA + b2 * ratioB);
}

export function hexToHsl(hex: string): [number, number, number] {
  const [rRaw, gRaw, bRaw] = hexToRgb(hex);
  const r = rRaw / 255;
  const g = gRaw / 255;
  const b = bRaw / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}

export function hslToHex(h: number, s: number, l: number): string {
  const hNorm = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((hNorm / 60) % 2) - 1));
  const m = lNorm - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hNorm < 60) [r, g, b] = [c, x, 0];
  else if (hNorm < 120) [r, g, b] = [x, c, 0];
  else if (hNorm < 180) [r, g, b] = [0, c, x];
  else if (hNorm < 240) [r, g, b] = [0, x, c];
  else if (hNorm < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

interface ThemeAccentTokens {
  primary: string[];
  bright?: string[];
  dim?: string[];
}

function getThemeAccentTokens(config: MixtapeConfig): ThemeAccentTokens {
  const id: ReadmeTemplateId = config.templateId;
  switch (id) {
    case 'mixtape':
      switch (config.themeId) {
        case 'chrome':
          return { primary: ['#233b5d', '#3b82f6'], bright: ['#38bdf8', '#0ea5e9'], dim: ['#6366f1'] };
        case 'crimson':
          return { primary: ['#b83d32', '#d96b38', '#e0664a'], bright: ['#f59e0b', '#e5a93b'] };
        case 'studio-mono':
          return { primary: ['#2c3038'], bright: ['#cbd5e1', '#94a3b8'], dim: ['#646972'] };
        case 'daylight-deck':
          return { primary: ['#2f659c'], bright: ['#3d82c4', '#d48b28'], dim: ['#c4583b'] };
        default:
          return { primary: ['#4a7fb5', '#467ab0', '#4882bc'], bright: ['#5ea0e0', '#e5a93b'] };
      }
    case 'holo':
      return config.holoStyleId === 'pearl-foil'
        ? { primary: ['#0284c7', '#a855f7'], bright: ['#38bdf8', '#c084fc'] }
        : { primary: ['#38bdf8', '#c084fc', '#d946ef'], bright: ['#7dd3fc', '#e879f9'] };
    case 'metro':
      return config.metroStyleId === 'daylight-map'
        ? { primary: ['#2563eb', '#1d4ed8'], bright: ['#3b82f6'] }
        : { primary: ['#3b82f6', '#38bdf8'], bright: ['#60a5fa', '#7dd3fc'] };
    case 'solar':
      return config.solarStyleId === 'observatory-chart'
        ? {
            primary: ['#a8641c', '#b87324', '#c98532', '#c6832c'],
            bright: ['#d99a38', '#d9a04c'],
            dim: ['#9a5b18', '#9a5414', '#8c571b', '#8c5620', '#2e5c8a'],
          }
        : { primary: ['#fbbf24', '#f59e0b'], bright: ['#fde68a', '#38bdf8'], dim: ['#b45309'] };
    case 'galaxy':
      if (config.galaxyStyleId === 'celestial-ivory') {
        return { primary: ['#4f46e5', '#6366f1'], bright: ['#4338ca', '#818cf8', '#0284c7', '#0d9488'], dim: ['#3730a3'] };
      }
      return config.galaxyStyleId === 'solar-dust'
        ? { primary: ['#e0a458', '#c96f53'], bright: ['#f3c98b'], dim: ['#8c5f32'] }
        : { primary: ['#818cf8', '#6366f1'], bright: ['#a5b4fc', '#14b8a6', '#38bdf8'], dim: ['#4338ca'] };
    case 'pixel':
      if (config.pixelStyleId === 'sunlit-studio') {
        return { primary: ['#15803d', '#16a34a'], bright: ['#4ade80', '#0284c7'], dim: ['#166534'] };
      }
      return config.pixelStyleId === 'amber-crt'
        ? { primary: ['#e5a54b', '#f0b354', '#d97757'], bright: ['#fcd58d', '#f5c97a'], dim: ['#8c5e27'] }
        : { primary: ['#4ade80', '#34d399', '#22c55e'], bright: ['#86efac', '#f7d969', '#38bdf8'], dim: ['#166534'] };
    case 'signal':
      if (config.signalStyleId === 'daylight-telemetry') {
        return { primary: ['#2563eb', '#1d4ed8'], bright: ['#3b82f6', '#0284c7'], dim: ['#1e40af', '#6090e0'] };
      }
      return config.signalStyleId === 'radar-emerald'
        ? { primary: ['#34d399', '#2e9e79'], bright: ['#5eead4', '#6ee7b7'], dim: ['#296e59', '#2d7a62'] }
        : { primary: ['#4c82f7', '#3b5ea8'], bright: ['#60a5fa', '#93c5fd', '#7aa8ff', '#38bdf8'], dim: ['#2c4987', '#263f73'] };
    case 'circuit':
      if (config.circuitStyleId === 'ceramic-pcb') {
        return { primary: ['#0b8a87', '#0d6e8c'], bright: ['#14b8a6', '#54c2bd'], dim: ['#065f5d'] };
      }
      return config.circuitStyleId === 'obsidian'
        ? { primary: ['#42e8e0', '#2dd4bf'], bright: ['#7ff5ef'], dim: ['#1c3b4a'] }
        : { primary: ['#42e8e0', '#ff2e97'], bright: ['#7ff5ef', '#facc15'], dim: ['#227a78'] };
    case 'anime':
      return config.animeStyleId === 'manga-ink'
        ? { primary: ['#dc2626', '#b91c1c'], bright: ['#ef4444'] }
        : { primary: ['#f43f5e', '#fb7185'], bright: ['#f9a8d4', '#fda4af'], dim: ['#9f1239'] };
    case 'valorant':
      if (config.valorantStyleId === 'rank-edition') {
        const rank = resolveValorantRank(config);
        return {
          primary: [rank.primary],
          bright: [rank.secondary],
          dim: [rank.primaryDim],
        };
      }
      return config.valorantStyleId === 'radianite-light'
        ? { primary: ['#ff4655', '#df3646', '#e63946'], bright: ['#ff6b78'], dim: ['#1b7a6e', '#0f8b7d'] }
        : { primary: ['#ff4655', '#e63946'], bright: ['#2ee8c2', '#ff6b78'], dim: ['#b8323e'] };
    case 'gtavi':
      if (config.gtaViStyleId === 'ocean-drive-day') {
        return { primary: ['#d93d76', '#d65f3e', '#b87a14'], bright: ['#0d8a9c', '#e6789d'], dim: ['#9f1239'] };
      }
      return config.gtaViStyleId === 'leonida-night'
        ? { primary: ['#5cb3c4', '#c9648e'], bright: ['#88d4e3'] }
        : { primary: ['#cf8264', '#d47096', '#d9b16e'], bright: ['#f0c987', '#68b5c2'], dim: ['#7a425b'] };
    case 'f1':
      if (config.f1StyleId === 'paddock-white') {
        return { primary: ['#d62828', '#b45309'], bright: ['#7c3aed', '#15803d'], dim: ['#991b1b'] };
      }
      return config.f1StyleId === 'heritage-racing'
        ? { primary: ['#d4a853', '#c94a3c', '#d93838', '#c89b3c'], bright: ['#e0b765', '#ebd08d'], dim: ['#c49844', '#8c6d2f'] }
        : { primary: ['#d93838', '#dc2626', '#ef4444'], bright: ['#9d6de8', '#f87171', '#a855f7'], dim: ['#991b1b'] };
    case 'classicos':
      return config.classicOsStyleId === 'phosphor-crt'
        ? { primary: ['#6ee7b7', '#34d399'], bright: ['#a7f3d0', '#d9a45b'], dim: ['#5bb894'] }
        : { primary: ['#4f46e5', '#27272a', '#2563eb'], bright: ['#60a5fa'], dim: ['#4b5563'] };
    case 'vinyl':
      if (config.vinylStyleId === 'studio-ivory') {
        return { primary: ['#b5632f', '#8c4b22'], bright: ['#c98e5b'], dim: ['#7d3f19'] };
      }
      return config.vinylStyleId === 'midnight-pressing'
        ? { primary: ['#6da8c9', '#5694b8'], bright: ['#a7c6d9', '#9bc9e3'], dim: ['#3d6a85'] }
        : { primary: ['#c9854b', '#d97706'], bright: ['#dfb384', '#e3a974'], dim: ['#8a562a'] };
    case 'grimoire':
      return config.grimoireStyleId === 'parchment-ink'
        ? { primary: ['#9e3832', '#8c6525', '#8a2f2a'], bright: ['#c4544d'] }
        : { primary: ['#c8a45d', '#b84a4a', '#b84b47'], bright: ['#e3c481'], dim: ['#8a6e37'] };
    case 'broadsheet':
      return config.broadsheetStyleId === 'noir-edition'
        ? { primary: ['#c95649', '#b84337'], bright: ['#e37b6f'] }
        : { primary: ['#b83c2f', '#a63327'], bright: ['#d65c4f'] };
    case 'apollo':
      if (config.apolloStyleId === 'mission-manual') {
        return { primary: ['#c2591e', '#1d5b7a'], bright: ['#4b8eab', '#1f7a4c'], dim: ['#9a3412'] };
      }
      return config.apolloStyleId === 'blueprint'
        ? { primary: ['#e07a47', '#f08c59'], bright: ['#f5a67d', '#7ec4e8'] }
        : { primary: ['#e09f45', '#52b2bf'], bright: ['#f2be72', '#7dd3df'] };
    case 'chrono':
      return config.chronoStyleId === 'ivory-dial'
        ? { primary: ['#a34a3c', '#2b4d7d', '#9c6e3b'], bright: ['#4c74ad'], dim: ['#4a6482'] }
        : { primary: ['#c8685a', '#d4af70', '#c8a05b'], bright: ['#7ea2c6', '#ebd09d'], dim: ['#8f7240'] };
    case 'ukiyoe':
      return config.ukiyoeStyleId === 'sumi-indigo'
        ? { primary: ['#c9624c', '#c9654a', '#63a692'], bright: ['#e08970', '#7da6c2'] }
        : { primary: ['#b84735', '#b93b2f'], bright: ['#d65b4f'], dim: ['#31526d', '#2d4d6e'] };
    case 'cad':
      return config.cadStyleId === 'graphite-vellum'
        ? { primary: ['#30557a', '#2b5582', '#b3433a'], bright: ['#4c7eb0'], dim: ['#b46238'] }
        : { primary: ['#7ec4e8', '#72bde8', '#e2a656'], bright: ['#a6daf5', '#e09f45'] };
    case 'botanical':
      return config.botanicalStyleId === 'night-conservatory'
        ? { primary: ['#7aa885', '#6ea87e', '#d19854'], bright: ['#98cca6', '#c89b6e'] }
        : { primary: ['#4a6e54', '#497354', '#b37a3a'], bright: ['#6c9a76'], dim: ['#9c6644'] };
    case 'cinema':
      if (config.cinemaStyleId === 'daylight-contact') {
        return { primary: ['#b56e1e', '#8f3a2e'], bright: ['#c58c44'], dim: ['#7a4412'] };
      }
      return config.cinemaStyleId === 'warm-kodak'
        ? { primary: ['#d89b52', '#dfa44a', '#c25748'], bright: ['#f2c474'], dim: ['#c46c52'] }
        : { primary: ['#c2b59b', '#d89b4e', '#c98c3e'], bright: ['#edc082'], dim: ['#8d99ae'] };
    case 'aviation':
      return config.aviationStyleId === 'lounge-cream'
        ? { primary: ['#b85c38', '#b84239', '#a6362e'], bright: ['#d45f56'], dim: ['#2b557a'] }
        : { primary: ['#e09a4b', '#e2a848', '#4faea8'], bright: ['#f5c773', '#76d1cb', '#6ea8cf'] };
    case 'bento':
      return config.bentoStyleId === 'clean-light'
        ? { primary: ['#0969da', '#1a7f37'], bright: ['#2da44e', '#8250df'], dim: ['#bc4c00'] }
        : { primary: ['#58a6ff', '#3fb950'], bright: ['#a371f7', '#d29922'], dim: ['#26a641'] };
    case 'dossier':
      return config.dossierStyleId === 'daylight-blueprint'
        ? { primary: ['#0284c7', '#2563eb'], bright: ['#0ea5e9', '#4f46e5'], dim: ['#dc2626'] }
        : { primary: ['#22d3ee', '#3b82f6'], bright: ['#67e8f9', '#6366f1'], dim: ['#ef4444'] };
    case 'horizon':
      return config.horizonStyleId === 'alpine-sunrise'
        ? { primary: ['#2563eb', '#d97706'], bright: ['#60a5fa', '#f59e0b'], dim: ['#1e3a8a'] }
        : { primary: ['#60a5fa', '#f472b6'], bright: ['#93c5fd', '#fbbf24'], dim: ['#3b64b8'] };
    case 'matrix':
      return config.matrixStyleId === 'prism-blueprint'
        ? { primary: ['#2563eb', '#7c3aed'], bright: ['#60a5fa', '#ea580c'], dim: ['#059669'] }
        : { primary: ['#38bdf8', '#a855f7'], bright: ['#fb923c', '#34d399'], dim: ['#2563eb'] };
    case 'sketchbook':
      return config.sketchStyleId === 'chalkboard-dark'
        ? { primary: ['#fb923c', '#38bdf8'], bright: ['#facc15', '#fb7185'], dim: ['#0284c7'] }
        : { primary: ['#ea580c', '#0284c7'], bright: ['#f59e0b', '#e11d48'], dim: ['#38bdf8'] };
    case 'squares':
      return config.squaresStyleId === 'crimson-light'
        ? { primary: ['#e1141a', '#9a0b10'], bright: ['#be1015', '#f08a80'], dim: ['#7a5e5a'] }
        : { primary: ['#e1141a', '#ff5a5e'], bright: ['#ff7a7d'], dim: ['#9a1218'] };
    case 'terminal':
      return config.terminalStyleId === 'paper-tty'
        ? { primary: ['#15803d', '#1d4ed8'], bright: ['#16a34a', '#d97706'], dim: ['#14532d'] }
        : { primary: ['#34d399', '#38bdf8'], bright: ['#39d353', '#f59e0b'], dim: ['#006d32'] };
    case 'aurora':
      return config.auroraStyleId === 'pearl-glass'
        ? { primary: ['#0891b2', '#7c3aed'], bright: ['#db2777'], dim: ['#e0f2fe'] }
        : { primary: ['#22d3ee', '#a78bfa'], bright: ['#f472b6'], dim: ['#162738'] };
    case 'commitcity':
      return config.commitCityStyleId === 'daylight-skyline'
        ? { primary: ['#0284c7', '#6d28d9'], bright: ['#be185d', '#38bdf8'], dim: ['#cbd5e1'] }
        : { primary: ['#22d3ee', '#a78bfa'], bright: ['#f472b6', '#67e8f9'], dim: ['#1e2542'] };
    default:
      return { primary: ['#38bdf8'], bright: ['#7dd3fc'] };
  }
}

export function applyAccentOverrideToSvg(svg: string, config: MixtapeConfig): string {
  const resolved = resolveActiveAccentOverride(config);
  if (!resolved) return svg;

  const target = resolved.color;
  const targetBright = mixHex(target, '#ffffff', 0.28);
  const targetDim = mixHex(target, '#000000', 0.34);

  const tokens = getThemeAccentTokens(config);
  const replacements = new Map<string, string>();

  for (const hex of tokens.primary) {
    if (HEX_COLOR_RE.test(hex)) {
      replacements.set(hex.toLowerCase(), target);
    }
  }
  for (const hex of tokens.bright || []) {
    if (HEX_COLOR_RE.test(hex) && !replacements.has(hex.toLowerCase())) {
      replacements.set(hex.toLowerCase(), targetBright);
    }
  }
  for (const hex of tokens.dim || []) {
    if (HEX_COLOR_RE.test(hex) && !replacements.has(hex.toLowerCase())) {
      replacements.set(hex.toLowerCase(), targetDim);
    }
  }

  if (replacements.size === 0) return svg;

  return svg.replace(/#[0-9a-f]{6}\b/gi, (match) => {
    const mapped = replacements.get(match.toLowerCase());
    return mapped ?? match;
  });
}
