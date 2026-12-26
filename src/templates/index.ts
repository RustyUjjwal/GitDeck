import { GeneratedSvgMap, MixtapeConfig } from '../types/studio';
import { generateAllAnimeSvgs } from './anime/generator';
import { generateAllApolloSvgs, generateApolloHeroSvg } from './apollo/generator';
import { generateAllAuroraSvgs, generateAuroraHeroSvg } from './aurora/generator';
import { generateAllAviationSvgs, generateAviationHeroSvg } from './aviation/generator';
import { generateAllBentoSvgs, generateBentoHeroSvg } from './bento/generator';
import { generateAllBotanicalSvgs, generateBotanicalHeroSvg } from './botanical/generator';
import { generateAllBroadsheetSvgs, generateBroadsheetHeroSvg } from './broadsheet/generator';
import { generateAllCadSvgs, generateCadHeroSvg } from './cad/generator';
import { generateAllChronoSvgs, generateChronoHeroSvg } from './chrono/generator';
import { generateAllCinemaSvgs, generateCinemaHeroSvg } from './cinema/generator';
import { generateAllCircuitSvgs } from './circuit/generator';
import { generateAllClassicOsSvgs, generateClassicOsHeroSvg } from './classicos/generator';
import { generateAllCommitCitySvgs, generateCommitCityHeroSvg } from './commitcity/generator';
import { generateAllDossierSvgs, generateDossierHeroSvg } from './dossier/generator';
import { generateAllF1Svgs, generateF1HeroSvg } from './f1/generator';
import { generateAllGalaxySvgs, generateGalaxyHeroSvg } from './galaxy/generator';
import { generateAllGrimoireSvgs, generateGrimoireHeroSvg } from './grimoire/generator';
import { generateAllGtaViSvgs, generateGtaViHeroSvg } from './gtavi/generator';
import { generateAllHoloSvgs, generateHoloHeroSvg } from './holo/generator';
import { generateAllHorizonSvgs, generateHorizonHeroSvg } from './horizon/generator';
import { generateAllMatrixSvgs, generateMatrixHeroSvg } from './matrix/generator';
import { generateAllMetroSvgs, generateMetroHeroSvg } from './metro/generator';
import {
  generateAllSvgs as generateAllMixtapeSvgs,
  generateCassetteHeroSvg,
} from './mixtape/generator';
import { generateAllPixelSvgs, generatePixelHeroSvg } from './pixel/generator';
import { generateAllSignalSvgs, generateSignalHeroSvg } from './signal/generator';
import { generateAllSketchSvgs, generateSketchHeroSvg } from './sketchbook/generator';
import { generateAllSolarSvgs, generateSolarHeroSvg } from './solar/generator';
import { generateAllSquaresSvgs, generateSquaresHeroSvg } from './squares/generator';
import { generateAllTerminalSvgs, generateTerminalHeroSvg } from './terminal/generator';
import { generateAllUkiyoeSvgs, generateUkiyoeHeroSvg } from './ukiyoe/generator';
import { generateAllValorantSvgs, generateValorantHeroSvg } from './valorant/generator';
import { generateAllVinylSvgs, generateVinylHeroSvg } from './vinyl/generator';

import { postProcessSvg, sanitizeConfigForSvgRender } from './shared/postProcess';
import { toSvgDataUri } from './shared/svgUtils';

export { generateThemeLinkButtons, getLinkButtonDimensions } from './shared/linkButtons';
export { toSvgDataUri };

function generateRawTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap {
  switch (config.templateId) {
    case 'aviation':
      return { ...generateAllAviationSvgs(config) };
    case 'bento':
      return { ...generateAllBentoSvgs(config) };
    case 'dossier':
      return { ...generateAllDossierSvgs(config) };
    case 'horizon':
      return { ...generateAllHorizonSvgs(config) };
    case 'matrix':
      return { ...generateAllMatrixSvgs(config) };
    case 'sketchbook':
      return { ...generateAllSketchSvgs(config) };
    case 'squares':
      return { ...generateAllSquaresSvgs(config) };
    case 'terminal':
      return { ...generateAllTerminalSvgs(config) };
    case 'aurora':
      return { ...generateAllAuroraSvgs(config) };
    case 'commitcity':
      return { ...generateAllCommitCitySvgs(config) };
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

function generateRawHeroSvg(config: MixtapeConfig): string {
  switch (config.templateId) {
    case 'aviation':
      return generateAviationHeroSvg(config);
    case 'bento':
      return generateBentoHeroSvg(config);
    case 'dossier':
      return generateDossierHeroSvg(config);
    case 'horizon':
      return generateHorizonHeroSvg(config);
    case 'matrix':
      return generateMatrixHeroSvg(config);
    case 'sketchbook':
      return generateSketchHeroSvg(config);
    case 'squares':
      return generateSquaresHeroSvg(config);
    case 'terminal':
      return generateTerminalHeroSvg(config);
    case 'aurora':
      return generateAuroraHeroSvg(config);
    case 'commitcity':
      return generateCommitCityHeroSvg(config);
    case 'cinema':
      return generateCinemaHeroSvg(config);
    case 'botanical':
      return generateBotanicalHeroSvg(config);
    case 'cad':
      return generateCadHeroSvg(config);
    case 'ukiyoe':
      return generateUkiyoeHeroSvg(config);
    case 'chrono':
      return generateChronoHeroSvg(config);
    case 'apollo':
      return generateApolloHeroSvg(config);
    case 'broadsheet':
      return generateBroadsheetHeroSvg(config);
    case 'grimoire':
      return generateGrimoireHeroSvg(config);
    case 'vinyl':
      return generateVinylHeroSvg(config);
    case 'classicos':
      return generateClassicOsHeroSvg(config);
    case 'f1':
      return generateF1HeroSvg(config);
    case 'gtavi':
      return generateGtaViHeroSvg(config);
    case 'valorant':
      return generateValorantHeroSvg(config);
    case 'anime':
      return generateAllAnimeSvgs(config)['anime-hero.svg'];
    case 'circuit':
      return generateAllCircuitSvgs(config)['circuit-hero.svg'];
    case 'signal':
      return generateSignalHeroSvg(config);
    case 'pixel':
      return generatePixelHeroSvg(config);
    case 'galaxy':
      return generateGalaxyHeroSvg(config);
    case 'solar':
      return generateSolarHeroSvg(config);
    case 'metro':
      return generateMetroHeroSvg(config);
    case 'holo':
      return generateHoloHeroSvg(config);
    case 'mixtape':
    default:
      return generateCassetteHeroSvg(config);
  }
}

export function generateActiveTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap {
  const safeConfig = sanitizeConfigForSvgRender(config);
  const rawSvgs = generateRawTemplateSvgs(safeConfig);
  return Object.fromEntries(
    Object.entries(rawSvgs).map(([filename, svg]) => [filename, postProcessSvg(svg, safeConfig)])
  );
}

export function generateHeroPreviewSvg(config: MixtapeConfig): string {
  const staticConfig: MixtapeConfig = sanitizeConfigForSvgRender({
    ...config,
    animateReels: false,
    animateSpine: false,
  });
  return postProcessSvg(generateRawHeroSvg(staticConfig), staticConfig);
}
