import { GeneratedSvgMap, MixtapeConfig } from '../types/studio';
import { generateAllAnimeSvgs } from './anime/generator';
import { generateAllApolloSvgs } from './apollo/generator';
import { generateAllAviationSvgs } from './aviation/generator';
import { generateAllBotanicalSvgs } from './botanical/generator';
import { generateAllBroadsheetSvgs } from './broadsheet/generator';
import { generateAllCadSvgs } from './cad/generator';
import { generateAllChronoSvgs } from './chrono/generator';
import { generateAllCinemaSvgs } from './cinema/generator';
import { generateAllCircuitSvgs } from './circuit/generator';
import { generateAllClassicOsSvgs } from './classicos/generator';
import { generateAllF1Svgs } from './f1/generator';
import { generateAllGalaxySvgs } from './galaxy/generator';
import { generateAllGrimoireSvgs } from './grimoire/generator';
import { generateAllGtaViSvgs } from './gtavi/generator';
import { generateAllHoloSvgs } from './holo/generator';
import { generateAllMetroSvgs } from './metro/generator';
import { generateAllSvgs as generateAllMixtapeSvgs } from './mixtape/generator';
import { generateAllPixelSvgs } from './pixel/generator';
import { generateAllSignalSvgs } from './signal/generator';
import { generateAllSolarSvgs } from './solar/generator';
import { generateAllUkiyoeSvgs } from './ukiyoe/generator';
import { generateAllValorantSvgs } from './valorant/generator';
import { generateAllVinylSvgs } from './vinyl/generator';

import { applyCustomFontToSvg, resolveActiveCustomFont } from './shared/customFont';

export { generateThemeLinkButtons } from './shared/linkButtons';

function generateRawTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap {
  switch (config.templateId) {
    case 'aviation':
      return { ...generateAllAviationSvgs(config) };
    case 'cinema':
      return { ...generateAllCinemaSvgs(config) };
    case 'botanical':
      return { ...generateAllBotanicalSvgs(config) };
    case 'cad':
      return { ...generateAllCadSvgs(config) };
    case 'ukiyoe':
      return { ...generateAllUkiyoeSvgs(config) };
    case 'chrono':
      return { ...generateAllChronoSvgs(config) };
    case 'apollo':
      return { ...generateAllApolloSvgs(config) };
    case 'broadsheet':
      return { ...generateAllBroadsheetSvgs(config) };
    case 'grimoire':
      return { ...generateAllGrimoireSvgs(config) };
    case 'vinyl':
      return { ...generateAllVinylSvgs(config) };
    case 'classicos':
      return { ...generateAllClassicOsSvgs(config) };
    case 'f1':
      return { ...generateAllF1Svgs(config) };
    case 'gtavi':
      return { ...generateAllGtaViSvgs(config) };
    case 'valorant':
      return { ...generateAllValorantSvgs(config) };
    case 'anime':
      return { ...generateAllAnimeSvgs(config) };
    case 'circuit':
      return { ...generateAllCircuitSvgs(config) };
    case 'signal':
      return { ...generateAllSignalSvgs(config) };
    case 'pixel':
      return { ...generateAllPixelSvgs(config) };
    case 'galaxy':
      return { ...generateAllGalaxySvgs(config) };
    case 'solar':
      return { ...generateAllSolarSvgs(config) };
    case 'metro':
      return { ...generateAllMetroSvgs(config) };
    case 'holo':
      return { ...generateAllHoloSvgs(config) };
    case 'mixtape':
    default:
      return { ...generateAllMixtapeSvgs(config) };
  }
}

export function generateActiveTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap {
  const rawSvgs = generateRawTemplateSvgs(config);
  const resolved = resolveActiveCustomFont(config);
  if (!resolved) {
    return rawSvgs;
  }
  // Valorant natively handles 'display' and 'all' with bespoke placement;
  // for 'full' (All Text) and all other 22 themes, apply universal font injection.
  if (config.templateId === 'valorant' && resolved.font.scope !== 'full') {
    return rawSvgs;
  }
  return Object.fromEntries(
    Object.entries(rawSvgs).map(([filename, svg]) => [
      filename,
      applyCustomFontToSvg(svg, resolved.font),
    ])
  );
}

export function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
