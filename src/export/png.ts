import { triggerBlobDownload } from './download';

export type PngBackground = 'transparent' | 'dark' | 'light';

const BACKGROUND_FILL: Record<PngBackground, string | null> = {
  transparent: null,
  dark: '#0d1117',
  light: '#ffffff',
};

const MAX_CANVAS_SIDE = 4096;

function parseSvgDimensions(svgContent: string): { width: number; height: number } {
  const viewBoxMatch = svgContent.match(/viewBox\s*=\s*["']([^"']+)["']/i);
  if (viewBoxMatch) {
    const parts = viewBoxMatch[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && Number.isFinite(parts[2]) && Number.isFinite(parts[3]) && parts[2] > 0 && parts[3] > 0) {
      return { width: parts[2], height: parts[3] };
    }
  }

  const widthMatch = svgContent.match(/\bwidth\s*=\s*["'](\d+(?:\.\d+)?)(?:px)?["']/i);
  const heightMatch = svgContent.match(/\bheight\s*=\s*["'](\d+(?:\.\d+)?)(?:px)?["']/i);
  const width = widthMatch ? Number(widthMatch[1]) : 900;
  const height = heightMatch ? Number(heightMatch[1]) : 300;
  return {
    width: Number.isFinite(width) && width > 0 ? width : 900,
    height: Number.isFinite(height) && height > 0 ? height : 300,
  };
}

function ensureSvgXmlns(svgContent: string, width: number, height: number): string {
  let normalized = svgContent.trim();
  if (!/\bxmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/i.test(normalized)) {
    normalized = normalized.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const hasWidth = /<svg[^>]*\bwidth\s*=/i.test(normalized);
  const hasHeight = /<svg[^>]*\bheight\s*=/i.test(normalized);
  if (!hasWidth || !hasHeight) {
    normalized = normalized.replace(
      /<svg\b/i,
      `<svg${hasWidth ? '' : ` width="${width}"`}${hasHeight ? '' : ` height="${height}"`}`
    );
  }
  return normalized;
}

export async function renderSvgToPngBlob(
  svgContent: string,
  options?: { scale?: number; background?: PngBackground }
): Promise<Blob> {
  const { width, height } = parseSvgDimensions(svgContent);
  const requestedScale = options?.scale ?? 2;
  const maxSafeScale = Math.min(
    requestedScale,
    MAX_CANVAS_SIDE / Math.max(1, width),
    MAX_CANVAS_SIDE / Math.max(1, height)
  );
  const scale = Math.max(1, maxSafeScale);
  const canvasWidth = Math.max(1, Math.round(width * scale));
  const canvasHeight = Math.max(1, Math.round(height * scale));
  const fill = BACKGROUND_FILL[options?.background ?? 'transparent'];

  const preparedSvg = ensureSvgXmlns(svgContent, width, height);
  const svgBlob = new Blob([preparedSvg], { type: 'image/svg+xml;charset=utf-8' });
  const objectUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.decoding = 'async';
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode SVG for PNG export.'));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable.');
    }

    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode PNG image.'));
      }, 'image/png');
    });

    return pngBlob;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function downloadSvgAsPng(
  filename: string,
  svgContent: string,
  background: PngBackground = 'transparent',
  scale = 2
): Promise<void> {
  const blob = await renderSvgToPngBlob(svgContent, { scale, background });
  const baseName = filename.replace(/\.svg$/i, '');
  const suffix = background === 'transparent' ? '' : `-${background}`;
  triggerBlobDownload(blob, `${baseName}${suffix}.png`);
}
