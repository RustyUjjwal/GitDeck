import { GeneratedSvgMap, MixtapeConfig, ReadmeTemplateId } from '../types/studio';
import { postProcessSvg, sanitizeConfigForSvgRender } from './shared/postProcess';

export interface ThemeGeneratorEntry {
  generateAll: (config: MixtapeConfig) => GeneratedSvgMap;
  generateHero: (config: MixtapeConfig) => string;
}

const generatorCache = new Map<ReadmeTemplateId, ThemeGeneratorEntry>();
const inflightLoads = new Map<ReadmeTemplateId, Promise<ThemeGeneratorEntry>>();

async function importThemeGenerator(id: ReadmeTemplateId): Promise<ThemeGeneratorEntry> {
  switch (id) {
    case 'aviation': {
      const m = await import('./aviation/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllAviationSvgs(c) }),
        generateHero: m.generateAviationHeroSvg,
      };
    }
    case 'bento': {
      const m = await import('./bento/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllBentoSvgs(c) }),
        generateHero: m.generateBentoHeroSvg,
      };
    }
    case 'dossier': {
      const m = await import('./dossier/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllDossierSvgs(c) }),
        generateHero: m.generateDossierHeroSvg,
      };
    }
    case 'horizon': {
      const m = await import('./horizon/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllHorizonSvgs(c) }),
        generateHero: m.generateHorizonHeroSvg,
      };
    }
    case 'matrix': {
      const m = await import('./matrix/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllMatrixSvgs(c) }),
        generateHero: m.generateMatrixHeroSvg,
      };
    }
    case 'sketchbook': {
      const m = await import('./sketchbook/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllSketchSvgs(c) }),
        generateHero: m.generateSketchHeroSvg,
      };
    }
    case 'squares': {
      const m = await import('./squares/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllSquaresSvgs(c) }),
        generateHero: m.generateSquaresHeroSvg,
      };
    }
    case 'terminal': {
      const m = await import('./terminal/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllTerminalSvgs(c) }),
        generateHero: m.generateTerminalHeroSvg,
      };
    }
    case 'aurora': {
      const m = await import('./aurora/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllAuroraSvgs(c) }),
        generateHero: m.generateAuroraHeroSvg,
      };
    }
    case 'commitcity': {
      const m = await import('./commitcity/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllCommitCitySvgs(c) }),
        generateHero: m.generateCommitCityHeroSvg,
      };
    }
    case 'cinema': {
      const m = await import('./cinema/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllCinemaSvgs(c) }),
        generateHero: m.generateCinemaHeroSvg,
      };
    }
    case 'botanical': {
      const m = await import('./botanical/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllBotanicalSvgs(c) }),
        generateHero: m.generateBotanicalHeroSvg,
      };
    }
    case 'cad': {
      const m = await import('./cad/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllCadSvgs(c) }),
        generateHero: m.generateCadHeroSvg,
      };
    }
    case 'ukiyoe': {
      const m = await import('./ukiyoe/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllUkiyoeSvgs(c) }),
        generateHero: m.generateUkiyoeHeroSvg,
      };
    }
    case 'chrono': {
      const m = await import('./chrono/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllChronoSvgs(c) }),
        generateHero: m.generateChronoHeroSvg,
      };
    }
    case 'apollo': {
      const m = await import('./apollo/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllApolloSvgs(c) }),
        generateHero: m.generateApolloHeroSvg,
      };
    }
    case 'broadsheet': {
      const m = await import('./broadsheet/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllBroadsheetSvgs(c) }),
        generateHero: m.generateBroadsheetHeroSvg,
      };
    }
    case 'grimoire': {
      const m = await import('./grimoire/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllGrimoireSvgs(c) }),
        generateHero: m.generateGrimoireHeroSvg,
      };
    }
    case 'vinyl': {
      const m = await import('./vinyl/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllVinylSvgs(c) }),
        generateHero: m.generateVinylHeroSvg,
      };
    }
    case 'classicos': {
      const m = await import('./classicos/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllClassicOsSvgs(c) }),
        generateHero: m.generateClassicOsHeroSvg,
      };
    }
    case 'f1': {
      const m = await import('./f1/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllF1Svgs(c) }),
        generateHero: m.generateF1HeroSvg,
      };
    }
    case 'gtavi': {
      const m = await import('./gtavi/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllGtaViSvgs(c) }),
        generateHero: m.generateGtaViHeroSvg,
      };
    }
    case 'valorant': {
      const m = await import('./valorant/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllValorantSvgs(c) }),
        generateHero: m.generateValorantHeroSvg,
      };
    }
    case 'anime': {
      const m = await import('./anime/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllAnimeSvgs(c) }),
        generateHero: (c) => m.generateAllAnimeSvgs(c)['anime-hero.svg'],
      };
    }
    case 'circuit': {
      const m = await import('./circuit/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllCircuitSvgs(c) }),
        generateHero: (c) => m.generateAllCircuitSvgs(c)['circuit-hero.svg'],
      };
    }
    case 'signal': {
      const m = await import('./signal/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllSignalSvgs(c) }),
        generateHero: m.generateSignalHeroSvg,
      };
    }
    case 'pixel': {
      const m = await import('./pixel/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllPixelSvgs(c) }),
        generateHero: m.generatePixelHeroSvg,
      };
    }
    case 'galaxy': {
      const m = await import('./galaxy/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllGalaxySvgs(c) }),
        generateHero: m.generateGalaxyHeroSvg,
      };
    }
    case 'solar': {
      const m = await import('./solar/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllSolarSvgs(c) }),
        generateHero: m.generateSolarHeroSvg,
      };
    }
    case 'metro': {
      const m = await import('./metro/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllMetroSvgs(c) }),
        generateHero: m.generateMetroHeroSvg,
      };
    }
    case 'holo': {
      const m = await import('./holo/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllHoloSvgs(c) }),
        generateHero: m.generateHoloHeroSvg,
      };
    }
    case 'mixtape':
    default: {
      const m = await import('./mixtape/generator');
      return {
        generateAll: (c) => ({ ...m.generateAllSvgs(c) }),
        generateHero: m.generateCassetteHeroSvg,
      };
    }
  }
}

export function loadTemplateGenerator(id: ReadmeTemplateId): Promise<ThemeGeneratorEntry> {
  const cached = generatorCache.get(id);
  if (cached) {
    return Promise.resolve(cached);
  }
  const existing = inflightLoads.get(id);
  if (existing) {
    return existing;
  }

  const pending = importThemeGenerator(id)
    .then((entry) => {
      generatorCache.set(id, entry);
      inflightLoads.delete(id);
      return entry;
    })
    .catch((err) => {
      inflightLoads.delete(id);
      throw err;
    });

  inflightLoads.set(id, pending);
  return pending;
}

export function generateCachedTemplateSvgs(config: MixtapeConfig): GeneratedSvgMap | null {
  const entry = generatorCache.get(config.templateId);
  if (!entry) return null;
  const safeConfig = sanitizeConfigForSvgRender(config);
  const rawSvgs = entry.generateAll(safeConfig);
  return Object.fromEntries(
    Object.entries(rawSvgs).map(([filename, svg]) => [filename, postProcessSvg(svg, safeConfig)])
  );
}

export async function generateActiveTemplateSvgsAsync(
  config: MixtapeConfig
): Promise<GeneratedSvgMap> {
  const entry = await loadTemplateGenerator(config.templateId);
  const safeConfig = sanitizeConfigForSvgRender(config);
  const rawSvgs = entry.generateAll(safeConfig);
  return Object.fromEntries(
    Object.entries(rawSvgs).map(([filename, svg]) => [filename, postProcessSvg(svg, safeConfig)])
  );
}

export async function generateHeroPreviewSvgAsync(config: MixtapeConfig): Promise<string> {
  const entry = await loadTemplateGenerator(config.templateId);
  const staticConfig: MixtapeConfig = sanitizeConfigForSvgRender({
    ...config,
    animateReels: false,
    animateSpine: false,
  });
  return postProcessSvg(entry.generateHero(staticConfig), staticConfig);
}
