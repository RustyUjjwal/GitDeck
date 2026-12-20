import { CustomFontConfig, CustomFontScope, MixtapeConfig } from '../../types/studio';

export const CUSTOM_FONT_FAMILY = 'StudioCustomFont';

export interface ResolvedCustomFont {
  font: CustomFontConfig;
  isShared: boolean;
}

const DISPLAY_OR_SERIF_RE =
  /Barlow Condensed|DIN Condensed|DIN Alternate|Bahnschrift|Impact|Georgia|Cinzel|Palatino|Times New Roman/i;
const MONO_RE = /monospace|JetBrains Mono|SFMono|Consolas|Menlo|Monaco/i;

export function resolveActiveCustomFont(config: MixtapeConfig): ResolvedCustomFont | null {
  const themeEntry = config.customFonts?.[config.templateId];
  if (themeEntry?.dataUri?.trim()) {
    return {
      font: {
        dataUri: themeEntry.dataUri.trim(),
        name: themeEntry.name || 'Custom Font',
        scope: themeEntry.scope || 'display',
        skipLinkButtons: Boolean(themeEntry.skipLinkButtons),
      },
      isShared: false,
    };
  }

  if (config.templateId === 'valorant' && config.valorantFontDataUri?.trim()) {
    const scope: CustomFontScope =
      config.valorantFontScope === 'all' || config.valorantFontScope === 'full'
        ? config.valorantFontScope
        : 'display';
    return {
      font: {
        dataUri: config.valorantFontDataUri.trim(),
        name: config.valorantFontName || 'Custom Valorant Font',
        scope,
        skipLinkButtons: false,
      },
      isShared: false,
    };
  }

  const globalEntry = config.customFonts?.global;
  if (globalEntry?.dataUri?.trim()) {
    return {
      font: {
        dataUri: globalEntry.dataUri.trim(),
        name: globalEntry.name || 'Custom Font',
        scope: globalEntry.scope || 'display',
        skipLinkButtons: Boolean(globalEntry.skipLinkButtons),
      },
      isShared: true,
    };
  }

  return null;
}

export const FONT_DATA_URI_RE =
  /^data:(?:font\/[a-z0-9.+-]+|application\/(?:x-font-[a-z0-9.+-]+|font-[a-z0-9.+-]+|octet-stream));base64,[A-Za-z0-9+/=]+$/i;

export function buildCustomFontFaceCss(
  font: CustomFontConfig | null | undefined,
  familyName = CUSTOM_FONT_FAMILY
): string {
  const uri = font?.dataUri?.trim();
  if (!uri || !FONT_DATA_URI_RE.test(uri)) return '';
  const safeFamily = String(familyName || CUSTOM_FONT_FAMILY).replace(/['"\\<>{};\r\n]/g, '');
  if (!safeFamily) return '';
  const name = (font?.name || '').toLowerCase();
  let format = 'truetype';
  if (name.endsWith('.woff2') || uri.startsWith('data:font/woff2')) {
    format = 'woff2';
  } else if (name.endsWith('.woff') || uri.startsWith('data:font/woff')) {
    format = 'woff';
  } else if (
    name.endsWith('.otf') ||
    uri.startsWith('data:font/otf') ||
    uri.includes('opentype')
  ) {
    format = 'opentype';
  }
  return `
    @font-face {
      font-family: '${safeFamily}';
      src: url("${uri}") format("${format}");
      font-weight: 100 900;
      font-style: normal;
    }`;
}

function shouldApplyToTextTag(
  tag: string,
  scope: CustomFontScope,
  isLinkButton: boolean
): boolean {
  const sizeMatch = tag.match(/\bfont-size=["']([0-9.]+)["']/i);
  const fontSize = sizeMatch ? parseFloat(sizeMatch[1]) : 12;

  if (isLinkButton) {
    return scope === 'full' || fontSize >= 10.5;
  }

  if (scope === 'full') {
    return true;
  }

  const familyMatch = tag.match(/\bfont-family=(?:"([^"]*)"|'([^']*)')/i);
  const fontFamily = familyMatch ? (familyMatch[1] ?? familyMatch[2] ?? '') : '';
  const weightMatch = tag.match(/\bfont-weight=["']([^"']+)["']/i);
  const rawWeight = (weightMatch?.[1] || '').toLowerCase();
  const fontWeight =
    rawWeight === 'bold'
      ? 700
      : rawWeight === 'semibold'
        ? 600
        : parseInt(rawWeight, 10) || 400;

  const isDisplayOrSerif = DISPLAY_OR_SERIF_RE.test(fontFamily);
  const isMono = MONO_RE.test(fontFamily);
  const hasTracking = /\bletter-spacing=/i.test(tag);

  if (scope === 'all') {
    return isDisplayOrSerif || fontSize >= 14 || fontWeight >= 600 || hasTracking;
  }

  // scope === 'display' (Headings Only)
  return isDisplayOrSerif || fontSize >= 16 || (fontSize >= 14 && fontWeight >= 700 && !isMono);
}

function isTrackedHeadingTag(tag: string): boolean {
  const weightMatch = tag.match(/\bfont-weight=["']([^"']+)["']/i);
  const rawWeight = (weightMatch?.[1] || '').toLowerCase();
  const fontWeight =
    rawWeight === 'bold'
      ? 700
      : rawWeight === 'semibold'
        ? 600
        : parseInt(rawWeight, 10) || 400;
  return fontWeight >= 700 && /\bletter-spacing=/i.test(tag);
}

function rewriteMatchingTextTags(
  svg: string,
  predicate: (tag: string) => boolean
): { svg: string; didRewrite: boolean } {
  let didRewrite = false;
  const rewritten = svg.replace(/<text\b[^>]*>/gi, (tag) => {
    if (!predicate(tag)) {
      return tag;
    }

    const familyAttrRe = /\bfont-family=(?:"([^"]*)"|'([^']*)')/i;
    const familyMatch = tag.match(familyAttrRe);

    if (familyMatch) {
      const current = familyMatch[1] ?? familyMatch[2] ?? '';
      if (current.includes(CUSTOM_FONT_FAMILY)) {
        return tag;
      }
      didRewrite = true;
      const updated = `'${CUSTOM_FONT_FAMILY}', ${current}`;
      return tag.replace(familyAttrRe, `font-family="${updated}"`);
    }

    didRewrite = true;
    return tag.replace(/^<text\b/i, `<text font-family="'${CUSTOM_FONT_FAMILY}', sans-serif"`);
  });

  return { svg: rewritten, didRewrite };
}

export function applyCustomFontToSvg(
  svg: string,
  font: CustomFontConfig | null | undefined,
  options?: { isLinkButton?: boolean }
): string {
  const fontFaceCss = buildCustomFontFaceCss(font);
  if (!fontFaceCss || !font) return svg;

  const isLinkButton = Boolean(options?.isLinkButton);
  const scope: CustomFontScope = font.scope || 'display';

  let { svg: rewritten, didRewrite: didRewriteText } = rewriteMatchingTextTags(svg, (tag) =>
    shouldApplyToTextTag(tag, scope, isLinkButton)
  );

  // Some compact cards (e.g. solar-hero, section panels) only have tracked uppercase headers (<16px)
  if (!didRewriteText && !isLinkButton && scope === 'display') {
    const fallback = rewriteMatchingTextTags(svg, isTrackedHeadingTag);
    rewritten = fallback.svg;
    didRewriteText = fallback.didRewrite;
  }

  const hasFontFace = rewritten.includes(`font-family: '${CUSTOM_FONT_FAMILY}'`);
  if (hasFontFace) {
    return rewritten;
  }

  if (!didRewriteText) {
    return svg;
  }

  return rewritten.replace(
    /<svg\b[^>]*>/i,
    (openTag) => `${openTag}\n  <style>${fontFaceCss}\n  </style>`
  );
}
