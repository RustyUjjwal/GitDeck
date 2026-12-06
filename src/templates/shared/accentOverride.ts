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

function mixHex(hexA: string, hexB: string, ratioB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const ratioA = 1 - ratioB;
  return rgbToHex(r1 * ratioA + r2 * ratioB, g1 * ratioA + g2 * ratioB, b1 * ratioA + b2 * ratioB);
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
        ? { primary: ['#b87324', '#c98532'], bright: ['#d9a04c'], dim: ['#8c571b'] }
        : { primary: ['#fbbf24', '#f59e0b'], bright: ['#fde68a', '#38bdf8'], dim: ['#b45309'] };
    case 'galaxy':
      return config.galaxyStyleId === 'solar-dust'
        ? { primary: ['#e0a458', '#c96f53'], bright: ['#f3c98b'], dim: ['#8c5f32'] }
        : { primary: ['#818cf8', '#6366f1'], bright: ['#a5b4fc', '#14b8a6'], dim: ['#4338ca'] };
    case 'pixel':
      return config.pixelStyleId === 'amber-crt'
        ? { primary: ['#e5a54b', '#d97757'], bright: ['#f5c97a'], dim: ['#8c5e27'] }
        : { primary: ['#4ade80', '#34d399', '#22c55e'], bright: ['#86efac', '#f7d969'], dim: ['#166534'] };
    case 'signal':
      return config.signalStyleId === 'radar-emerald'
        ? { primary: ['#34d399', '#2e9e79'], bright: ['#5eead4', '#6ee7b7'], dim: ['#296e59', '#2d7a62'] }
        : { primary: ['#4c82f7', '#3b5ea8'], bright: ['#60a5fa', '#93c5fd', '#7aa8ff'], dim: ['#2c4987', '#263f73'] };
    case 'circuit':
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
        ? { primary: ['#ff4655', '#e63946'], bright: ['#ff6b78'], dim: ['#1b7a6e'] }
        : { primary: ['#ff4655', '#e63946'], bright: ['#2ee8c2', '#ff6b78'], dim: ['#b8323e'] };
    case 'gtavi':
      return config.gtaViStyleId === 'leonida-night'
        ? { primary: ['#5cb3c4', '#c9648e'], bright: ['#88d4e3'] }
        : { primary: ['#cf8264', '#d9b16e'], bright: ['#f0c987'], dim: ['#7a425b'] };
    case 'f1':
      return config.f1StyleId === 'heritage-racing'
        ? { primary: ['#d4a853', '#c89b3c'], bright: ['#ebd08d'], dim: ['#8c6d2f'] }
        : { primary: ['#dc2626', '#ef4444'], bright: ['#f87171', '#a855f7'], dim: ['#991b1b'] };
    case 'classicos':
      return config.classicOsStyleId === 'phosphor-crt'
        ? { primary: ['#6ee7b7', '#34d399'], bright: ['#a7f3d0', '#d9a45b'] }
        : { primary: ['#2563eb', '#4b5563'], bright: ['#60a5fa'] };
    case 'vinyl':
      return config.vinylStyleId === 'midnight-pressing'
        ? { primary: ['#6da8c9', '#5694b8'], bright: ['#9bc9e3'], dim: ['#3d6a85'] }
        : { primary: ['#c9854b', '#d97706'], bright: ['#e3a974'], dim: ['#8a562a'] };
    case 'grimoire':
      return config.grimoireStyleId === 'parchment-ink'
        ? { primary: ['#9e3832', '#8a2f2a'], bright: ['#c4544d'] }
        : { primary: ['#c8a45d', '#b84a4a'], bright: ['#e3c481'], dim: ['#8a6e37'] };
    case 'broadsheet':
      return config.broadsheetStyleId === 'noir-edition'
        ? { primary: ['#c95649', '#b84337'], bright: ['#e37b6f'] }
        : { primary: ['#b83c2f', '#a63327'], bright: ['#d65c4f'] };
    case 'apollo':
      return config.apolloStyleId === 'blueprint'
        ? { primary: ['#e07a47', '#f08c59'], bright: ['#f5a67d'] }
        : { primary: ['#e09f45', '#52b2bf'], bright: ['#f2be72', '#7dd3df'] };
    case 'chrono':
      return config.chronoStyleId === 'ivory-dial'
        ? { primary: ['#2b4d7d', '#9c6e3b'], bright: ['#4c74ad'] }
        : { primary: ['#d4af70', '#c8a05b'], bright: ['#ebd09d'], dim: ['#8f7240'] };
    case 'ukiyoe':
      return config.ukiyoeStyleId === 'sumi-indigo'
        ? { primary: ['#c9654a', '#63a692'], bright: ['#e08970'] }
        : { primary: ['#b93b2f', '#b84735'], bright: ['#d65b4f'], dim: ['#31526d'] };
    case 'cad':
      return config.cadStyleId === 'graphite-vellum'
        ? { primary: ['#2b5582', '#b3433a'], bright: ['#4c7eb0'] }
        : { primary: ['#72bde8', '#e2a656'], bright: ['#a6daf5'] };
    case 'botanical':
      return config.botanicalStyleId === 'night-conservatory'
        ? { primary: ['#6ea87e', '#d19854'], bright: ['#98cca6'] }
        : { primary: ['#497354', '#b37a3a'], bright: ['#6c9a76'] };
    case 'cinema':
      return config.cinemaStyleId === 'warm-kodak'
        ? { primary: ['#dfa44a', '#c25748'], bright: ['#f2c474'] }
        : { primary: ['#d89b4e', '#c98c3e'], bright: ['#edc082'] };
    case 'aviation':
      return config.aviationStyleId === 'lounge-cream'
        ? { primary: ['#b84239', '#a6362e'], bright: ['#d45f56'] }
        : { primary: ['#e2a848', '#4faea8'], bright: ['#f5c773', '#76d1cb'] };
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
