const ACCENT_HEX_MAP: Record<string, { fill: string; darkInk?: boolean }> = {
  'accent-sky-500': { fill: '#0ea5e9' },
  'accent-sky-400': { fill: '#38bdf8', darkInk: true },
  'accent-blue-500': { fill: '#3b82f6' },
  'accent-blue-400': { fill: '#60a5fa', darkInk: true },
  'accent-indigo-500': { fill: '#6366f1' },
  'accent-fuchsia-500': { fill: '#d946ef' },
  'accent-rose-500': { fill: '#f43f5e' },
  'accent-red-600': { fill: '#dc2626' },
  'accent-amber-500': { fill: '#f59e0b', darkInk: true },
  'accent-amber-400': { fill: '#fbbf24', darkInk: true },
  'accent-emerald-500': { fill: '#10b981', darkInk: true },
  'accent-emerald-400': { fill: '#34d399', darkInk: true },
  'accent-stone-300': { fill: '#d6d3d1', darkInk: true },
};

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

export interface ResolvedControlAccent {
  fill: string | null;
  inkClass: string;
}

export function resolveControlAccent(accentClass?: string): ResolvedControlAccent {
  if (!accentClass || accentClass === 'accent-sky-500') {
    return { fill: null, inkClass: 'text-[#fafaf8] dark:text-[#111110]' };
  }

  const preset = ACCENT_HEX_MAP[accentClass];
  if (preset) {
    return {
      fill: preset.fill,
      inkClass: preset.darkInk ? 'text-[#111110]' : 'text-white',
    };
  }

  const hexMatch = accentClass.match(/accent-\[(#[0-9a-fA-F]{6})\]/);
  if (hexMatch) {
    const hex = hexMatch[1];
    return {
      fill: hex,
      inkClass: isLightHex(hex) ? 'text-[#111110]' : 'text-white',
    };
  }

  return { fill: null, inkClass: 'text-[#fafaf8] dark:text-[#111110]' };
}
