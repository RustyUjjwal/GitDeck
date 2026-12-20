export const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

export const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const SERIF_STACK =
  "Georgia, 'Times New Roman', 'Palatino Linotype', serif";

const ILLEGAL_XML_CONTROL_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f]/g;

function stripXmlControlChars(str: string): string {
  return String(str ?? '').replace(ILLEGAL_XML_CONTROL_RE, '');
}

export function escapeXml(str: string): string {
  return stripXmlControlChars(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function truncate(str: string, max: number): string {
  if (!Number.isFinite(max) || max <= 0) return '';
  const s = stripXmlControlChars(str).trim();
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function wrapLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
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
      current = word.length > maxChars ? `${word.slice(0, Math.max(0, maxChars - 1))}…` : word;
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
  return lines.slice(0, maxLines);
}

export function wrapAllLines(text: string, maxChars: number): string[] {
  const words = stripXmlControlChars(text).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  if (!Number.isFinite(maxChars) || maxChars <= 0) return [words.join(' ')];

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (word.length > maxChars) {
      if (current) {
        lines.push(current);
        current = '';
      }
      for (let i = 0; i < word.length; i += maxChars) {
        lines.push(word.slice(i, i + maxChars));
      }
      continue;
    }
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface BioLineRenderOptions {
  x: number;
  startY: number;
  lineHeight: number;
  fontFamily: string;
  fontSize: number;
  fill: string;
  restFill?: string;
  fontWeight?: string | number;
}

export function renderBioLines(lines: string[], opts: BioLineRenderOptions): string {
  const weightAttr = opts.fontWeight !== undefined ? ` font-weight="${opts.fontWeight}"` : '';
  return lines
    .map((line, idx) => {
      const y = opts.startY + idx * opts.lineHeight;
      const fill = idx === 0 ? opts.fill : (opts.restFill ?? opts.fill);
      return `<text x="${opts.x}" y="${y}" font-family="${opts.fontFamily}" font-size="${opts.fontSize}"${weightAttr} fill="${fill}">${escapeXml(line)}</text>`;
    })
    .join('\n    ');
}

export function wrapTwoLines(str: string, maxCharsPerLine: number): [string, string] {
  const clean = String(str ?? '').trim();
  if (clean.length <= maxCharsPerLine) return [clean, ''];
  const splitIdx = clean.lastIndexOf(' ', maxCharsPerLine);
  if (splitIdx > Math.floor(maxCharsPerLine * 0.45)) {
    const line1 = clean.slice(0, splitIdx).trim();
    const rest = clean.slice(splitIdx + 1).trim();
    return [line1, truncate(rest, maxCharsPerLine)];
  }
  return [clean.slice(0, maxCharsPerLine), truncate(clean.slice(maxCharsPerLine), maxCharsPerLine)];
}

export function getInitials(name: string, username: string, fallback = 'GD'): string {
  const source = String(name ?? '').trim() || String(username ?? '').trim() || fallback;
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || fallback).slice(0, 2).toUpperCase();
}

export function formatCompactCount(n: number): string {
  const safe = Number.isFinite(n) ? Math.max(0, n) : 0;
  if (safe >= 1_000_000) return `${(safe / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (safe >= 1_000) return `${(safe / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return Math.round(safe).toLocaleString();
}

const LANG_SHORT_BADGES: Record<string, string> = {
  TypeScript: 'TS',
  JavaScript: 'JS',
  Python: 'PY',
  MATLAB: 'ML',
  CSS: 'CS',
  HTML: 'H5',
  Rust: 'RS',
  Go: 'GO',
  Java: 'JV',
  'C++': 'C+',
  C: 'C',
  'C#': 'C#',
  Vue: 'VU',
  Svelte: 'SV',
  Ruby: 'RB',
  PHP: 'PH',
  Swift: 'SW',
  Kotlin: 'KT',
  Shell: 'SH',
  Dart: 'DT',
  Markdown: 'MD',
};

export function getLangShortBadge(lang: string): string {
  return LANG_SHORT_BADGES[lang] || (lang || 'CO').slice(0, 2).toUpperCase();
}

export function cleanDomain(url: string): string {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return '';
  return trimmed.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

const HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const SAFE_IMAGE_DATA_URI_RE =
  /^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/i;

export function sanitizeSvgColor(color: string | undefined, fallback = '#38bdf8'): string {
  const trimmed = String(color ?? '').trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed : fallback;
}

export function sanitizeSvgAvatarDataUri(uri: string | undefined): string {
  const trimmed = String(uri ?? '').trim();
  return SAFE_IMAGE_DATA_URI_RE.test(trimmed) ? trimmed : '';
}

export function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
