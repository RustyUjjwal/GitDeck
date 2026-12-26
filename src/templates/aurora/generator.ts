import { MixtapeConfig } from '../../types/studio';
import { generateAuroraConnectSvg } from './cardsConnect';
import {
  generateAuroraBuildSvg,
  generateAuroraHeroSvg as renderAuroraHero,
  generateAuroraLifeSvg,
} from './cardsHeroLife';
import { generateAuroraBadgeSvg, generateAuroraStackSvg } from './cardsStackBadge';
import { getAuroraPalette } from './palette';

export interface AuroraSvgBundle {
  'aurora-hero.svg': string;
  'aurora-build.svg': string;
  'aurora-life.svg': string;
  'aurora-stack.svg': string;
  'aurora-badge.svg': string;
  'aurora-connect.svg': string;
}

export function generateAuroraHeroSvg(config: MixtapeConfig): string {
  return renderAuroraHero(config, getAuroraPalette(config));
}

export function generateAllAuroraSvgs(config: MixtapeConfig): AuroraSvgBundle {
  const pal = getAuroraPalette(config);
  return {
    'aurora-hero.svg': renderAuroraHero(config, pal),
    'aurora-build.svg': generateAuroraBuildSvg(config, pal),
    'aurora-life.svg': generateAuroraLifeSvg(config, pal),
    'aurora-stack.svg': generateAuroraStackSvg(config, pal),
    'aurora-badge.svg': generateAuroraBadgeSvg(config, pal),
    'aurora-connect.svg': generateAuroraConnectSvg(config, pal),
  };
}
