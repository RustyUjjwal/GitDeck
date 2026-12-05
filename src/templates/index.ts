import { GeneratedSvgMap, MixtapeConfig } from '../types/studio';
import { generateAllCircuitSvgs } from './circuit/generator';
import { generateAllGalaxySvgs } from './galaxy/generator';
import { generateAllHoloSvgs } from './holo/generator';
import { generateAllMetroSvgs } from './metro/generator';
import { generateAllSvgs as generateAllMixtapeSvgs } from './mixtape/generator';
import { generateAllPixelSvgs } from './pixel/generator';
import { generateAllSignalSvgs } from './signal/generator';
import { generateAllSolarSvgs } from './solar/generator';

export { generateThemeLinkButtons } from './shared/linkButtons';

export function generateActiveTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap {
  switch (config.templateId) {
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

export function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
