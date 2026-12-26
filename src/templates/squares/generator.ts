import { MixtapeConfig } from '../../../types/studio';
import {
  generateSquaresAboutSvg,
  generateSquaresFooterSvg,
  generateSquaresHeroSvg,
  generateSquaresStackSvg,
} from './cardsProfile';
import {
  generateSquaresLanguagesSvg,
  generateSquaresProjectCardSvg,
  generateSquaresProjectsHeadingSvg,
  generateSquaresStatsSvg,
  generateSquaresStreakSvg,
} from './cardsStats';

export { generateSquaresHeroSvg };

export interface SquaresSvgBundle {
  'squares-hero.svg': string;
  'squares-about.svg': string;
  'squares-stack.svg': string;
  'squares-stats.svg': string;
  'squares-languages.svg': string;
  'squares-streak.svg': string;
  'squares-projects-heading.svg': string;
  'squares-project-1.svg': string;
  'squares-project-2.svg': string;
  'squares-project-3.svg': string;
  'squares-project-4.svg': string;
  'squares-footer.svg': string;
}

export function generateAllSquaresSvgs(config: MixtapeConfig): SquaresSvgBundle {
  return {
    'squares-hero.svg': generateSquaresHeroSvg(config),
    'squares-about.svg': generateSquaresAboutSvg(config),
    'squares-stack.svg': generateSquaresStackSvg(config),
    'squares-stats.svg': generateSquaresStatsSvg(config),
    'squares-languages.svg': generateSquaresLanguagesSvg(config),
    'squares-streak.svg': generateSquaresStreakSvg(config),
    'squares-projects-heading.svg': generateSquaresProjectsHeadingSvg(config),
    'squares-project-1.svg': generateSquaresProjectCardSvg(config, 0),
    'squares-project-2.svg': generateSquaresProjectCardSvg(config, 1),
    'squares-project-3.svg': generateSquaresProjectCardSvg(config, 2),
    'squares-project-4.svg': generateSquaresProjectCardSvg(config, 3),
    'squares-footer.svg': generateSquaresFooterSvg(config),
  };
}
