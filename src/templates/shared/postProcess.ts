import { MixtapeConfig } from '../../types/studio';
import { applyAccentOverrideToSvg } from './accentOverride';
import { applyCustomFontToSvg, resolveActiveCustomFont } from './customFont';
import { sanitizeSvgAvatarDataUri, sanitizeSvgColor } from './svgUtils';

export function sanitizeConfigForSvgRender(config: MixtapeConfig): MixtapeConfig {
  return {
    ...config,
    avatarDataUri: sanitizeSvgAvatarDataUri(config.avatarDataUri),
    tracks: config.tracks.map((track) => ({
      ...track,
      languageColor: sanitizeSvgColor(track.languageColor, '#38bdf8'),
    })),
    genres: config.genres.map((genre) => ({
      ...genre,
      color: sanitizeSvgColor(genre.color, '#38bdf8'),
    })),
  };
}

export function postProcessSvg(svg: string, config: MixtapeConfig): string {
  const tinted = applyAccentOverrideToSvg(svg, config);
  const resolved = resolveActiveCustomFont(config);
  if (!resolved) {
    return tinted;
  }
  // Valorant natively handles 'display' and 'all' with bespoke placement;
  // for 'full' (All Text) and all other 22 themes, apply universal font injection.
  if (config.templateId === 'valorant' && resolved.font.scope !== 'full') {
    return tinted;
  }
  return applyCustomFontToSvg(tinted, resolved.font);
}
