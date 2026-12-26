import { MixtapeConfig } from '../../../types/studio';
import { generateDossierConnectSvg } from './cards/connectCard';
import { generateDossierFocusSvg } from './cards/focusCard';
import { generateDossierHeroSvg as renderDossierHero } from './cards/heroCard';
import { generateDossierImpactSvg } from './cards/impactCard';
import { generateDossierProjectsSvg } from './cards/projectsCard';
import { generateDossierRolesSvg } from './cards/rolesCard';
import { generateDossierStackSvg } from './cards/stackCard';
import { getDossierPalette } from './palette';

export interface DossierSvgBundle {
  'dossier-hero.svg': string;
  'dossier-focus.svg': string;
  'dossier-roles.svg': string;
  'dossier-stack.svg': string;
  'dossier-projects.svg': string;
  'dossier-impact.svg': string;
  'dossier-connect.svg': string;
}

export function generateDossierHeroSvg(config: MixtapeConfig): string {
  const pal = getDossierPalette(config);
  return renderDossierHero(config, pal);
}

export function generateAllDossierSvgs(config: MixtapeConfig): DossierSvgBundle {
  const pal = getDossierPalette(config);
  return {
    'dossier-hero.svg': renderDossierHero(config, pal),
    'dossier-focus.svg': generateDossierFocusSvg(config, pal),
    'dossier-roles.svg': generateDossierRolesSvg(config, pal),
    'dossier-stack.svg': generateDossierStackSvg(config, pal),
    'dossier-projects.svg': generateDossierProjectsSvg(config, pal),
    'dossier-impact.svg': generateDossierImpactSvg(config, pal),
    'dossier-connect.svg': generateDossierConnectSvg(config, pal),
  };
}
