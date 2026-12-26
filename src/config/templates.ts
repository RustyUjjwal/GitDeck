import { ReadmeTemplateId } from '../types/studio';
import { COSMOS_TECH_TEMPLATES } from './templates/cosmosTech';
import { EDITORIAL_CRAFT_TEMPLATES } from './templates/editorialCraft';
import { GAMING_POP_TEMPLATES } from './templates/gamingPop';
import { RETRO_AUDIO_TEMPLATES } from './templates/retroAudio';
import type { TemplateDefinition } from './templates/types';

export type { TemplateDefinition } from './templates/types';

export const TEMPLATE_REGISTRY: Record<ReadmeTemplateId, TemplateDefinition> = {
  ...RETRO_AUDIO_TEMPLATES,
  ...COSMOS_TECH_TEMPLATES,
  ...GAMING_POP_TEMPLATES,
  ...EDITORIAL_CRAFT_TEMPLATES,
};

export const TEMPLATE_LIST: TemplateDefinition[] = [
  TEMPLATE_REGISTRY.mixtape,
  TEMPLATE_REGISTRY.holo,
  TEMPLATE_REGISTRY.metro,
  TEMPLATE_REGISTRY.solar,
  TEMPLATE_REGISTRY.galaxy,
  TEMPLATE_REGISTRY.pixel,
  TEMPLATE_REGISTRY.signal,
  TEMPLATE_REGISTRY.circuit,
  TEMPLATE_REGISTRY.anime,
  TEMPLATE_REGISTRY.valorant,
  TEMPLATE_REGISTRY.gtavi,
  TEMPLATE_REGISTRY.f1,
  TEMPLATE_REGISTRY.classicos,
  TEMPLATE_REGISTRY.vinyl,
  TEMPLATE_REGISTRY.grimoire,
  TEMPLATE_REGISTRY.broadsheet,
  TEMPLATE_REGISTRY.apollo,
  TEMPLATE_REGISTRY.chrono,
  TEMPLATE_REGISTRY.ukiyoe,
  TEMPLATE_REGISTRY.cad,
  TEMPLATE_REGISTRY.botanical,
  TEMPLATE_REGISTRY.cinema,
  TEMPLATE_REGISTRY.aviation,
  TEMPLATE_REGISTRY.bento,
  TEMPLATE_REGISTRY.dossier,
  TEMPLATE_REGISTRY.horizon,
  TEMPLATE_REGISTRY.matrix,
  TEMPLATE_REGISTRY.sketchbook,
  TEMPLATE_REGISTRY.squares,
  TEMPLATE_REGISTRY.terminal,
  TEMPLATE_REGISTRY.aurora,
  TEMPLATE_REGISTRY.commitcity,
];
