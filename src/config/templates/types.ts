import {
  MixtapeConfig,
  ReadmeTemplateId,
  TemplateSvgFileMeta,
  TemplateUiMeta,
} from '../../types/studio';

export interface TemplateDefinition {
  id: ReadmeTemplateId;
  label: string;
  setupTitle: string;
  folder: string;
  activeButtonClass: string;
  ui: TemplateUiMeta;
  svgMeta: Record<string, TemplateSvgFileMeta>;
  heroCaption?: (config: MixtapeConfig) => string;
  footerCaption?: (config: MixtapeConfig) => string;
}

export interface TemplateDefinitionInput {
  id: ReadmeTemplateId;
  label: string;
  setupTitle?: string;
  folder?: string;
  activeButtonClass: string;
  tabs: readonly [profile: string, tracks: string, genres: string, activity: string];
  ui: Omit<
    TemplateUiMeta,
    | 'tabs'
    | 'showTapeEdition'
    | 'showYearsActive'
    | 'showLocationRole'
    | 'showAvatar'
    | 'showWeeklyCurve'
    | 'showNowSpinning'
  > &
    Partial<
      Pick<
        TemplateUiMeta,
        | 'showTapeEdition'
        | 'showYearsActive'
        | 'showLocationRole'
        | 'showAvatar'
        | 'showWeeklyCurve'
        | 'showNowSpinning'
      >
    >;
  svgMeta: Record<string, TemplateSvgFileMeta>;
  heroCaption?: string | ((config: MixtapeConfig) => string);
  footerCaption?: string | ((config: MixtapeConfig) => string);
}

export function defineTemplate(input: TemplateDefinitionInput): TemplateDefinition {
  const [profileTab, tracksTab, genresTab, activityTab] = input.tabs;
  return {
    id: input.id,
    label: input.label,
    setupTitle: input.setupTitle ?? input.label.toUpperCase(),
    folder: input.folder ?? input.id,
    activeButtonClass: input.activeButtonClass,
    ui: {
      tabs: [
        { id: 'profile', label: profileTab },
        { id: 'tracks', label: tracksTab },
        { id: 'genres', label: genresTab },
        { id: 'activity', label: activityTab },
        { id: 'style', label: 'Style' },
      ],
      showTapeEdition: false,
      showYearsActive: true,
      showLocationRole: true,
      showAvatar: true,
      showWeeklyCurve: true,
      showNowSpinning: false,
      ...input.ui,
    },
    svgMeta: input.svgMeta,
    heroCaption:
      typeof input.heroCaption === 'string'
        ? () => input.heroCaption as string
        : input.heroCaption,
    footerCaption:
      typeof input.footerCaption === 'string'
        ? () => input.footerCaption as string
        : input.footerCaption,
  };
}
