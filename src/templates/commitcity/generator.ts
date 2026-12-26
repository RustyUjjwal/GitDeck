import { MixtapeConfig } from '../../types/studio';
import {
  generateCityConnectSvg,
  generateCityDistrictsSvg,
  generateCityHeroSvg,
  generateCityMetricsSvg,
  generateCityProjectsSvg,
} from './cards';
import { getCommitCityPalette } from './palette';

export interface CommitCitySvgBundle {
  'city-hero.svg': string;
  'city-projects.svg': string;
  'city-districts.svg': string;
  'city-metrics.svg': string;
  'city-connect.svg': string;
}

export function generateCommitCityHeroSvg(config: MixtapeConfig): string {
  return generateCityHeroSvg(config, getCommitCityPalette(config));
}

export function generateAllCommitCitySvgs(config: MixtapeConfig): CommitCitySvgBundle {
  const pal = getCommitCityPalette(config);
  return {
    'city-hero.svg': generateCityHeroSvg(config, pal),
    'city-projects.svg': generateCityProjectsSvg(config, pal),
    'city-districts.svg': generateCityDistrictsSvg(config, pal),
    'city-metrics.svg': generateCityMetricsSvg(config, pal),
    'city-connect.svg': generateCityConnectSvg(config, pal),
  };
}
