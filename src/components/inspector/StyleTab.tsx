import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Contrast, Palette, RotateCcw, Type, Upload, X } from 'lucide-react';
import { getAdaptiveThemePair } from '../../config/adaptiveTheme';
import { getOrderedCardFilenames, isCardVisible } from '../../config/defaults';
import {
  ANIME_STYLE_PRESETS,
  APOLLO_STYLE_PRESETS,
  AVIATION_STYLE_PRESETS,
  BOTANICAL_STYLE_PRESETS,
  BROADSHEET_STYLE_PRESETS,
  CAD_STYLE_PRESETS,
  CHRONO_STYLE_PRESETS,
  CINEMA_STYLE_PRESETS,
  CIRCUIT_STYLE_PRESETS,
  CLASSICOS_STYLE_PRESETS,
  F1_STYLE_PRESETS,
  GALAXY_STYLE_PRESETS,
  GRIMOIRE_STYLE_PRESETS,
  GTAVI_STYLE_PRESETS,
  HOLO_STYLE_PRESETS,
  METRO_STYLE_PRESETS,
  PIXEL_STYLE_PRESETS,
  resolveValorantRank,
  SIGNAL_STYLE_PRESETS,
  SOLAR_STYLE_PRESETS,
  THEME_PRESETS,
  UKIYOE_STYLE_PRESETS,
  VALORANT_RANK_LIST,
  VALORANT_STYLE_PRESETS,
  VINYL_STYLE_PRESETS,
} from '../../config/presets';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import {
  CURATED_ACCENT_SWATCHES,
  HEX_COLOR_RE,
  resolveActiveAccentOverride,
} from '../../templates/shared/accentOverride';
import { resolveActiveCustomFont } from '../../templates/shared/customFont';
import {
  CustomFontConfig,
  CustomFontScope,
  DualStylePreset,
  MixtapeConfig,
  ReadmeTemplateId,
  TemplateUiMeta,
  ThemePresetId,
  ValorantRankId,
} from '../../types/studio';

interface StyleTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onResetDefault: () => void;
}

interface DualStylePanelSpec {
  heading: string;
  motionHeading: string;
  accentCheckboxClass: string;
  presets: Record<string, DualStylePreset<string>>;
  activeId: string;
  selectedClasses: string[];
  onSelect: (id: string) => void;
}

function getDualStyleSpec(
  templateId: ReadmeTemplateId,
  config: MixtapeConfig,
  onChange: StyleTabProps['onChange']
): DualStylePanelSpec | null {
  switch (templateId) {
    case 'chrono':
      return {
        heading: 'Watch Dial Finish',
        motionHeading: 'Chronograph Motion',
        accentCheckboxClass: 'accent-[#c8685a]',
        presets: CHRONO_STYLE_PRESETS,
        activeId: config.chronoStyleId || 'slate-steel',
        selectedClasses: [
          'border-[#c8685a] bg-[#c8685a]/10',
          'border-stone-300 bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            chronoStyleId: id as MixtapeConfig['chronoStyleId'],
          })),
      };
    case 'ukiyoe':
      return {
        heading: 'Woodblock Ink Palette',
        motionHeading: 'Wave & Drift Motion',
        accentCheckboxClass: 'accent-[#b84735]',
        presets: UKIYOE_STYLE_PRESETS,
        activeId: config.ukiyoeStyleId || 'washi-vermilion',
        selectedClasses: [
          'border-[#b84735] bg-[#b84735]/10',
          'border-sky-400 bg-sky-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            ukiyoeStyleId: id as MixtapeConfig['ukiyoeStyleId'],
          })),
      };
    case 'cad':
      return {
        heading: 'Drafting Sheet Stock',
        motionHeading: 'Drafting Motion',
        accentCheckboxClass: 'accent-sky-400',
        presets: CAD_STYLE_PRESETS,
        activeId: config.cadStyleId || 'prussian-blue',
        selectedClasses: [
          'border-sky-400 bg-sky-400/10',
          'border-stone-300 bg-stone-300/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, cadStyleId: id as MixtapeConfig['cadStyleId'] })),
      };
    case 'botanical':
      return {
        heading: 'Herbarium Plate Edition',
        motionHeading: 'Botanical Motion',
        accentCheckboxClass: 'accent-emerald-500',
        presets: BOTANICAL_STYLE_PRESETS,
        activeId: config.botanicalStyleId || 'archival-linen',
        selectedClasses: [
          'border-emerald-500 bg-emerald-500/10',
          'border-amber-500 bg-amber-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            botanicalStyleId: id as MixtapeConfig['botanicalStyleId'],
          })),
      };
    case 'cinema':
      return {
        heading: '35mm Film Stock',
        motionHeading: 'Reel & Gate Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: CINEMA_STYLE_PRESETS,
        activeId: config.cinemaStyleId || 'noir-silver',
        selectedClasses: [
          'border-stone-300 bg-stone-300/10',
          'border-amber-500 bg-amber-500/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            cinemaStyleId: id as MixtapeConfig['cinemaStyleId'],
          })),
      };
    case 'aviation':
      return {
        heading: 'Departure Lounge Theme',
        motionHeading: 'Flight Board Motion',
        accentCheckboxClass: 'accent-amber-400',
        presets: AVIATION_STYLE_PRESETS,
        activeId: config.aviationStyleId || 'terminal-dark',
        selectedClasses: [
          'border-amber-400 bg-amber-400/10',
          'border-sky-400 bg-sky-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            aviationStyleId: id as MixtapeConfig['aviationStyleId'],
          })),
      };
    case 'holo':
      return {
        heading: 'Collector Foil Finish',
        motionHeading: 'Foil & Card Motion',
        accentCheckboxClass: 'accent-fuchsia-500',
        presets: HOLO_STYLE_PRESETS,
        activeId: config.holoStyleId || 'prismatic-dark',
        selectedClasses: ['border-fuchsia-500 bg-fuchsia-500/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, holoStyleId: id as MixtapeConfig['holoStyleId'] })),
      };
    case 'metro':
      return {
        heading: 'Transit Map Edition',
        motionHeading: 'Transit Motion',
        accentCheckboxClass: 'accent-blue-500',
        presets: METRO_STYLE_PRESETS,
        activeId: config.metroStyleId || 'night-transit',
        selectedClasses: ['border-blue-500 bg-blue-500/10', 'border-stone-300 bg-stone-300/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, metroStyleId: id as MixtapeConfig['metroStyleId'] })),
      };
    case 'solar':
      return {
        heading: 'Orrery Chart Style',
        motionHeading: 'Orbital Motion',
        accentCheckboxClass: 'accent-amber-400',
        presets: SOLAR_STYLE_PRESETS,
        activeId: config.solarStyleId || 'deep-space',
        selectedClasses: ['border-amber-400 bg-amber-400/10', 'border-orange-400 bg-orange-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, solarStyleId: id as MixtapeConfig['solarStyleId'] })),
      };
    case 'galaxy':
      return {
        heading: 'Nebula Palette',
        motionHeading: 'Galaxy Motion',
        accentCheckboxClass: 'accent-indigo-500',
        presets: GALAXY_STYLE_PRESETS,
        activeId: config.galaxyStyleId || 'nebula-aurora',
        selectedClasses: ['border-indigo-500 bg-indigo-500/10', 'border-amber-500 bg-amber-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, galaxyStyleId: id as MixtapeConfig['galaxyStyleId'] })),
      };
    case 'pixel':
      return {
        heading: 'Pixel Studio Atmosphere',
        motionHeading: 'Room & CRT Motion',
        accentCheckboxClass: 'accent-emerald-500',
        presets: PIXEL_STYLE_PRESETS,
        activeId: config.pixelStyleId || 'midnight-room',
        selectedClasses: ['border-emerald-500 bg-emerald-500/10', 'border-amber-500 bg-amber-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, pixelStyleId: id as MixtapeConfig['pixelStyleId'] })),
      };
    case 'signal':
      return {
        heading: 'Telemetry Console Theme',
        motionHeading: 'Scanner & Signal Motion',
        accentCheckboxClass: 'accent-blue-400',
        presets: SIGNAL_STYLE_PRESETS,
        activeId: config.signalStyleId || 'midnight-blueprint',
        selectedClasses: ['border-blue-400 bg-blue-400/10', 'border-emerald-400 bg-emerald-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, signalStyleId: id as MixtapeConfig['signalStyleId'] })),
      };
    case 'f1':
      return {
        heading: 'Pit Wall Livery',
        motionHeading: 'Telemetry Motion',
        accentCheckboxClass: 'accent-red-600',
        presets: F1_STYLE_PRESETS,
        activeId: config.f1StyleId || 'carbon-telemetry',
        selectedClasses: ['border-red-500 bg-red-500/10', 'border-amber-500 bg-amber-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, f1StyleId: id as MixtapeConfig['f1StyleId'] })),
      };
    case 'classicos':
      return {
        heading: 'Desktop System Theme',
        motionHeading: 'System Motion',
        accentCheckboxClass: 'accent-emerald-400',
        presets: CLASSICOS_STYLE_PRESETS,
        activeId: config.classicOsStyleId || 'mac-classic',
        selectedClasses: ['border-zinc-300 bg-zinc-300/10', 'border-emerald-400 bg-emerald-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            classicOsStyleId: id as MixtapeConfig['classicOsStyleId'],
          })),
      };
    case 'vinyl':
      return {
        heading: 'Turntable Finish',
        motionHeading: 'Platter Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: VINYL_STYLE_PRESETS,
        activeId: config.vinylStyleId || 'warm-walnut',
        selectedClasses: ['border-amber-500 bg-amber-500/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, vinylStyleId: id as MixtapeConfig['vinylStyleId'] })),
      };
    case 'grimoire':
      return {
        heading: 'Codex Binding',
        motionHeading: 'Arcane Motion',
        accentCheckboxClass: 'accent-amber-500',
        presets: GRIMOIRE_STYLE_PRESETS,
        activeId: config.grimoireStyleId || 'obsidian-slate',
        selectedClasses: ['border-amber-500 bg-amber-500/10', 'border-orange-400 bg-orange-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            grimoireStyleId: id as MixtapeConfig['grimoireStyleId'],
          })),
      };
    case 'broadsheet':
      return {
        heading: 'Print Edition',
        motionHeading: 'Press Indicator',
        accentCheckboxClass: 'accent-stone-300',
        presets: BROADSHEET_STYLE_PRESETS,
        activeId: config.broadsheetStyleId || 'archival-newsprint',
        selectedClasses: ['border-stone-300 bg-stone-300/10', 'border-red-400 bg-red-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            broadsheetStyleId: id as MixtapeConfig['broadsheetStyleId'],
          })),
      };
    case 'apollo':
      return {
        heading: 'Mission Console Mode',
        motionHeading: 'Orbital Motion',
        accentCheckboxClass: 'accent-sky-400',
        presets: APOLLO_STYLE_PRESETS,
        activeId: config.apolloStyleId || 'flight-deck',
        selectedClasses: ['border-amber-400 bg-amber-400/10', 'border-sky-400 bg-sky-400/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, apolloStyleId: id as MixtapeConfig['apolloStyleId'] })),
      };
    case 'gtavi':
      return {
        heading: 'Vice City Atmosphere',
        motionHeading: 'Vice City Motion',
        accentCheckboxClass: 'accent-[#c9648e]',
        presets: GTAVI_STYLE_PRESETS,
        activeId: config.gtaViStyleId || 'vice-sunset',
        selectedClasses: [
          'border-[#c9648e] bg-[#c9648e]/10',
          'border-[#5cb3c4] bg-[#5cb3c4]/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, gtaViStyleId: id as MixtapeConfig['gtaViStyleId'] })),
      };
    case 'valorant': {
      const activeRank = resolveValorantRank(config);
      const dynamicPresets = {
        ...VALORANT_STYLE_PRESETS,
        'rank-edition': {
          ...VALORANT_STYLE_PRESETS['rank-edition'],
          swatches: [
            activeRank.bg,
            activeRank.surface,
            activeRank.primary,
            activeRank.secondary,
          ] as [string, string, string, string],
        },
      };
      return {
        heading: 'Valorant HUD Theme',
        motionHeading: 'HUD Telemetry Motion',
        accentCheckboxClass: 'accent-[#ff4655]',
        presets: dynamicPresets,
        activeId: config.valorantStyleId || 'protocol-crimson',
        selectedClasses: [
          'border-[#ff4655] bg-[#ff4655]/10',
          'border-teal-400 bg-teal-400/10',
          'border-amber-400 bg-amber-400/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            valorantStyleId: id as MixtapeConfig['valorantStyleId'],
          })),
      };
    }
    case 'anime':
      return {
        heading: 'Anime Art Direction',
        motionHeading: 'Scene Animation',
        accentCheckboxClass: 'accent-rose-500',
        presets: ANIME_STYLE_PRESETS,
        activeId: config.animeStyleId || 'sakura-night',
        selectedClasses: ['border-rose-500 bg-rose-500/10', 'border-red-500 bg-red-500/10'],
        onSelect: (id) =>
          onChange((prev) => ({ ...prev, animeStyleId: id as MixtapeConfig['animeStyleId'] })),
      };
    case 'circuit':
      return {
        heading: 'Cyber Circuit Card Style',
        motionHeading: 'Circuit Motion',
        accentCheckboxClass: 'accent-[#42e8e0]',
        presets: CIRCUIT_STYLE_PRESETS,
        activeId: config.circuitStyleId || 'cyberpunk',
        selectedClasses: [
          'border-fuchsia-500 bg-fuchsia-500/10',
          'border-[#42e8e0] bg-[#42e8e0]/10',
        ],
        onSelect: (id) =>
          onChange((prev) => ({
            ...prev,
            circuitStyleId: id as MixtapeConfig['circuitStyleId'],
          })),
      };
    default:
      return null;
  }
}

export const StyleTab: React.FC<StyleTabProps> = ({
  config,
  uiMeta,
  onChange,
  onResetDefault,
}) => {
  const [fontError, setFontError] = useState<string | null>(null);
  const fontInputRef = useRef<HTMLInputElement>(null);

  const dualSpec = getDualStyleSpec(config.templateId, config, onChange);
  const templateDef = TEMPLATE_REGISTRY[config.templateId];
  const adaptivePair = getAdaptiveThemePair(config.templateId);
  const defaultCardKeys = Object.keys(templateDef.svgMeta);
  const orderedCardKeys = getOrderedCardFilenames(config, defaultCardKeys);
  const hasHiddenCards = defaultCardKeys.some((filename) => !isCardVisible(config, filename));
  const hasCustomOrder = orderedCardKeys.some((filename, i) => filename !== defaultCardKeys[i]);
  const checkboxAccent = dualSpec?.accentCheckboxClass || 'accent-sky-500';

  const resolvedFont = resolveActiveCustomFont(config);
  const resolvedAccent = resolveActiveAccentOverride(config);
  const [accentHexInput, setAccentHexInput] = useState<string>(resolvedAccent?.color || '');
  const isValorant = config.templateId === 'valorant';

  useEffect(() => {
    setAccentHexInput(resolvedAccent?.color || '');
  }, [resolvedAccent?.color, config.templateId]);

  const handleSetAccentColor = (hex: string, forceGlobal?: boolean) => {
    const normalized = hex.trim().toLowerCase();
    if (!HEX_COLOR_RE.test(normalized)) return;
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      const useGlobal = forceGlobal ?? Boolean(current?.isShared);
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (useGlobal) {
        nextOverrides.global = normalized;
        delete nextOverrides[prev.templateId];
      } else {
        nextOverrides[prev.templateId] = normalized;
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  const handleClearAccentColor = () => {
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (current?.isShared) {
        delete nextOverrides.global;
      } else {
        delete nextOverrides[prev.templateId];
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  const handleToggleAccentGlobal = (applyAll: boolean) => {
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      if (!current) return prev;
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (applyAll) {
        nextOverrides.global = current.color;
        delete nextOverrides[prev.templateId];
      } else {
        nextOverrides[prev.templateId] = current.color;
        delete nextOverrides.global;
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  const handleUploadCustomFont = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFontError(null);

    const lower = file.name.toLowerCase();
    const isSupportedExt =
      lower.endsWith('.ttf') ||
      lower.endsWith('.otf') ||
      lower.endsWith('.woff') ||
      lower.endsWith('.woff2');

    if (!isSupportedExt) {
      setFontError('Please upload a .ttf, .otf, .woff, or .woff2 font file.');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFontError('Font file must be under 2 MB so GitHub renders the SVGs cleanly.');
      e.target.value = '';
      return;
    }

    const mime = lower.endsWith('.woff2')
      ? 'font/woff2'
      : lower.endsWith('.woff')
        ? 'font/woff'
        : lower.endsWith('.otf')
          ? 'font/otf'
          : 'font/ttf';

    const reader = new FileReader();
    reader.onload = () => {
      const rawResult = String(reader.result || '');
      const commaIdx = rawResult.indexOf(',');
      if (commaIdx === -1) {
        setFontError('Could not read the selected font file.');
        return;
      }
      const base64 = rawResult.slice(commaIdx + 1);
      const normalizedUri = `data:${mime};base64,${base64}`;
      onChange((prev) => {
        const current = resolveActiveCustomFont(prev);
        const targetKey: ReadmeTemplateId | 'global' = current?.isShared
          ? 'global'
          : prev.templateId;
        const nextEntry: CustomFontConfig = {
          dataUri: normalizedUri,
          name: file.name,
          scope: current?.font.scope ?? 'display',
        };
        const nextCustomFonts = {
          ...(prev.customFonts || {}),
          [targetKey]: nextEntry,
        };
        return {
          ...prev,
          customFonts: nextCustomFonts,
          ...(targetKey === 'valorant'
            ? {
                valorantFontDataUri: normalizedUri,
                valorantFontName: file.name,
                valorantFontScope: nextEntry.scope,
              }
            : {}),
        };
      });
    };
    reader.onerror = () => {
      setFontError('Could not read the selected font file.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClearCustomFont = () => {
    setFontError(null);
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      const nextCustomFonts = { ...(prev.customFonts || {}) };
      if (current?.isShared) {
        delete nextCustomFonts.global;
      } else {
        delete nextCustomFonts[prev.templateId];
      }
      return {
        ...prev,
        customFonts: nextCustomFonts,
        ...(!current?.isShared && prev.templateId === 'valorant'
          ? { valorantFontDataUri: '', valorantFontName: '' }
          : {}),
      };
    });
  };

  const handleChangeFontScope = (scope: CustomFontScope) => {
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      if (!current) return prev;
      const targetKey: ReadmeTemplateId | 'global' = current.isShared
        ? 'global'
        : prev.templateId;
      const nextEntry: CustomFontConfig = {
        ...current.font,
        scope,
      };
      return {
        ...prev,
        customFonts: {
          ...(prev.customFonts || {}),
          [targetKey]: nextEntry,
        },
        ...(targetKey === 'valorant' ? { valorantFontScope: scope } : {}),
      };
    });
  };

  const handleToggleApplyAllThemes = (applyAll: boolean) => {
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      if (!current) return prev;
      const nextCustomFonts = { ...(prev.customFonts || {}) };
      if (applyAll) {
        nextCustomFonts.global = { ...current.font };
        delete nextCustomFonts[prev.templateId];
        return {
          ...prev,
          customFonts: nextCustomFonts,
          ...(prev.templateId === 'valorant'
            ? { valorantFontDataUri: '', valorantFontName: '' }
            : {}),
        };
      }
      nextCustomFonts[prev.templateId] = { ...current.font };
      delete nextCustomFonts.global;
      return {
        ...prev,
        customFonts: nextCustomFonts,
        ...(prev.templateId === 'valorant'
          ? {
              valorantFontDataUri: current.font.dataUri,
              valorantFontName: current.font.name,
              valorantFontScope: current.font.scope,
            }
          : {}),
      };
    });
  };

  const handleToggleCard = (filename: string, visible: boolean) => {
    onChange((prev) => {
      const nextHidden = { ...(prev.hiddenCards || {}) };
      if (visible) {
        delete nextHidden[filename];
      } else {
        nextHidden[filename] = true;
      }
      return {
        ...prev,
        hiddenCards: nextHidden,
        ...(prev.templateId === 'mixtape' && filename === 'spine.svg'
          ? { showSpine: visible }
          : {}),
      };
    });
  };

  const handleShowAllCards = () => {
    onChange((prev) => {
      const nextHidden = { ...(prev.hiddenCards || {}) };
      defaultCardKeys.forEach((filename) => {
        delete nextHidden[filename];
      });
      return {
        ...prev,
        hiddenCards: nextHidden,
        ...(prev.templateId === 'mixtape' ? { showSpine: true } : {}),
      };
    });
  };

  const handleMoveCard = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= orderedCardKeys.length) return;
    const nextOrder = [...orderedCardKeys];
    const [moved] = nextOrder.splice(index, 1);
    nextOrder.splice(target, 0, moved);
    onChange((prev) => ({
      ...prev,
      cardOrder: {
        ...(prev.cardOrder || {}),
        [prev.templateId]: nextOrder,
      },
    }));
  };

  const handleResetCardOrder = () => {
    onChange((prev) => {
      const nextCardOrder = { ...(prev.cardOrder || {}) };
      delete nextCardOrder[prev.templateId];
      return {
        ...prev,
        cardOrder: nextCardOrder,
      };
    });
  };

  const visibleCardsSection = (
    <div className="pt-3 border-t border-slate-800/80 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-400">Card Order &amp; Visibility</span>
        <div className="flex items-center gap-2.5">
          {hasCustomOrder && (
            <button
              type="button"
              onClick={handleResetCardOrder}
              className="text-[11px] font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              Reset order
            </button>
          )}
          {hasHiddenCards && (
            <button
              type="button"
              onClick={handleShowAllCards}
              className="text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>
      </div>
      <div className="space-y-1">
        {orderedCardKeys.map((filename, index) => {
          const meta = templateDef.svgMeta[filename];
          if (!meta) return null;
          const checked = isCardVisible(config, filename);
          return (
            <div
              key={filename}
              className="flex items-center justify-between gap-2 py-1 rounded-md"
            >
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMoveCard(index, -1)}
                  disabled={index === 0}
                  title="Move card up"
                  aria-label={`Move ${meta.title} up`}
                  className="p-0.5 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveCard(index, 1)}
                  disabled={index === orderedCardKeys.length - 1}
                  title="Move card down"
                  aria-label={`Move ${meta.title} down`}
                  className="p-0.5 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <label className="flex flex-1 min-w-0 items-center justify-between gap-2.5 cursor-pointer">
                <span
                  className={`text-xs truncate ${
                    checked ? 'text-slate-300' : 'text-slate-500 line-through'
                  }`}
                >
                  {meta.title}
                </span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => handleToggleCard(filename, e.target.checked)}
                  className={`h-4 w-4 shrink-0 ${checkboxAccent} rounded cursor-pointer`}
                />
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );

  const valorantRankSection =
    config.templateId === 'valorant' ? (() => {
      const resolvedRank = resolveValorantRank(config);
      const currentRankId: ValorantRankId = config.valorantRankId || 'auto';
      const selectRank = (rankId: ValorantRankId) =>
        onChange((prev) => ({ ...prev, valorantRankId: rankId }));

      return (
        <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Competitive Rank</span>
            <span
              className="text-[11px] font-mono font-semibold"
              style={{ color: resolvedRank.primary }}
            >
              {resolvedRank.title}
            </span>
          </div>

          <button
            type="button"
            onClick={() => selectRank('auto')}
            className={`w-full flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
              currentRankId === 'auto'
                ? 'border-sky-500/70 bg-sky-500/10 text-slate-100 font-semibold'
                : 'border-slate-800 bg-[#11151d]/70 text-slate-300 hover:border-slate-700'
            }`}
          >
            <span>Auto (by contributions)</span>
            <span className="font-mono text-[11px] text-slate-400">
              {currentRankId === 'auto' ? resolvedRank.label : 'Dynamic'}
            </span>
          </button>

          <div className="grid grid-cols-3 gap-1.5">
            {VALORANT_RANK_LIST.map((rank) => {
              const selected = currentRankId === rank.id;
              return (
                <button
                  key={rank.id}
                  type="button"
                  onClick={() => selectRank(rank.id)}
                  className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-left text-[11px] transition-colors cursor-pointer ${
                    selected
                      ? 'bg-slate-800/90 text-white font-semibold'
                      : 'border-slate-800 bg-[#11151d]/70 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                  }`}
                  style={
                    selected
                      ? { borderColor: rank.primary, backgroundColor: `${rank.primary}1a` }
                      : undefined
                  }
                >
                  <span
                    className="h-2.5 w-2.5 rounded-xs shrink-0 ring-1 ring-white/15"
                    style={{ backgroundColor: rank.primary }}
                  />
                  <span className="truncate">{rank.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    })() : null;

  const customFontSection = (() => {
    const hasFont = Boolean(resolvedFont?.font.dataUri);
    const fontSizeKb = hasFont
      ? Math.max(1, Math.round(((resolvedFont?.font.dataUri.length || 0) * 3) / 4 / 1024))
      : 0;
    const scope: CustomFontScope = resolvedFont?.font.scope ?? 'display';
    const isShared = Boolean(resolvedFont?.isShared);
    const iconColorClass = isValorant ? 'text-[#ff4655]' : 'text-sky-400';
    const activeScopeClass = isValorant
      ? 'border-[#ff4655] bg-[#ff4655]/15 text-white'
      : 'border-sky-500 bg-sky-500/15 text-white';
    const uploadHoverClass = isValorant
      ? 'hover:border-[#ff4655]/70'
      : 'hover:border-sky-500/70';

    return (
      <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Type className={`h-3.5 w-3.5 ${iconColorClass}`} />
            Custom Font (.ttf)
          </span>
          {hasFont && (
            <span className="font-mono text-[10px] text-slate-400">{fontSizeKb} KB embedded</span>
          )}
        </div>

        <input
          ref={fontInputRef}
          type="file"
          accept=".ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2"
          onChange={handleUploadCustomFont}
          className="hidden"
        />

        {hasFont ? (
          <div className="rounded-lg border border-slate-700/80 bg-[#141923] p-2.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-100 truncate">
                  {resolvedFont?.font.name || `Custom ${templateDef.label} Font`}
                </span>
                {isShared && (
                  <span className="block text-[10px] text-sky-400/90">Shared across all themes</span>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => fontInputRef.current?.click()}
                  className="rounded px-2 py-1 text-[11px] font-medium text-sky-300 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleClearCustomFont}
                  title="Remove custom font"
                  aria-label="Remove custom font"
                  className="rounded p-1 text-slate-400 hover:text-rose-300 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleChangeFontScope('display')}
                className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  scope === 'display'
                    ? activeScopeClass
                    : 'border-slate-800 bg-[#0d1117] text-slate-400 hover:text-slate-200'
                }`}
              >
                Headings
              </button>
              <button
                type="button"
                onClick={() => handleChangeFontScope('all')}
                className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  scope === 'all'
                    ? activeScopeClass
                    : 'border-slate-800 bg-[#0d1117] text-slate-400 hover:text-slate-200'
                }`}
              >
                Labels
              </button>
              <button
                type="button"
                onClick={() => handleChangeFontScope('full')}
                className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  scope === 'full'
                    ? activeScopeClass
                    : 'border-slate-800 bg-[#0d1117] text-slate-400 hover:text-slate-200'
                }`}
              >
                All Text
              </button>
            </div>

            <label className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80 cursor-pointer">
              <span className="text-[11px] text-slate-300">Apply to all themes</span>
              <input
                type="checkbox"
                checked={isShared}
                onChange={(e) => handleToggleApplyAllThemes(e.target.checked)}
                className={`h-3.5 w-3.5 ${checkboxAccent} rounded cursor-pointer`}
              />
            </label>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fontInputRef.current?.click()}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-700 bg-[#11151d]/80 px-3 py-2.5 text-xs font-medium text-slate-200 ${uploadHoverClass} hover:bg-[#161c27] transition-colors cursor-pointer`}
          >
            <Upload className={`h-3.5 w-3.5 ${iconColorClass}`} />
            Upload .ttf / .otf / .woff2 Font
          </button>
        )}

        <p className="text-[11px] text-slate-400 leading-relaxed">
          Embeds directly inside your {templateDef.label} SVGs &amp; GitHub Actions config so it
          renders on GitHub with no external hosting.
        </p>

        {fontError && <p className="text-[11px] text-rose-400">{fontError}</p>}
      </div>
    );
  })();

  const adaptiveSchemeSection = (
    <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <Contrast className="h-3.5 w-3.5 text-sky-400" />
          Adaptive Light &amp; Dark
        </span>
        <span className="font-mono text-[10px] text-slate-500">
          {config.adaptiveColorScheme ? '<picture> ON' : 'Single palette'}
        </span>
      </div>

      <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
        <span className="text-xs text-slate-200">Auto-switch for GitHub Dark &amp; Light</span>
        <input
          type="checkbox"
          checked={Boolean(config.adaptiveColorScheme)}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, adaptiveColorScheme: e.target.checked }))
          }
          className={`h-4 w-4 ${checkboxAccent} rounded cursor-pointer`}
        />
      </label>

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-800 bg-[#11151d]/70 p-2 text-[11px]">
        <div className="min-w-0">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Dark GitHub
          </span>
          <span className="block truncate font-medium text-slate-200">
            {adaptivePair.darkLabel}
          </span>
        </div>
        <div className="min-w-0 border-l border-slate-800/80 pl-2">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Light GitHub
          </span>
          <span className="block truncate font-medium text-slate-200">
            {adaptivePair.lightLabel}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        {config.adaptiveColorScheme
          ? 'Exports both dark/ and light/ SVG bundles using prefers-color-scheme tags. Switch Dark/Light above the canvas to preview each pair.'
          : 'Enable to automatically match each visitor’s GitHub appearance in Markdown, ZIP bundles, and GitHub Actions.'}
      </p>
    </div>
  );

  const accentOverrideSection = (() => {
    const activeColor = resolvedAccent?.color || null;
    const isShared = Boolean(resolvedAccent?.isShared);

    return (
      <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Palette className="h-3.5 w-3.5 text-sky-400" />
            Accent Color Override
          </span>
          {activeColor && (
            <button
              type="button"
              onClick={handleClearAccentColor}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        <div className="grid grid-cols-8 gap-1.5">
          {CURATED_ACCENT_SWATCHES.map((swatch) => {
            const selected = activeColor === swatch.hex.toLowerCase();
            return (
              <button
                key={swatch.hex}
                type="button"
                title={`${swatch.label} (${swatch.hex})`}
                aria-label={`Set accent color to ${swatch.label}`}
                onClick={() => {
                  setAccentHexInput(swatch.hex);
                  handleSetAccentColor(swatch.hex);
                }}
                className={`h-6 w-full rounded-md border transition-transform cursor-pointer ${
                  selected
                    ? 'border-white ring-2 ring-sky-400/60 scale-105'
                    : 'border-white/15 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label className="relative h-8 w-10 shrink-0 rounded-md border border-slate-700 bg-[#141923] overflow-hidden cursor-pointer">
            <input
              type="color"
              aria-label="Pick custom accent color"
              value={activeColor || (HEX_COLOR_RE.test(accentHexInput) ? accentHexInput : '#38bdf8')}
              onChange={(e) => {
                setAccentHexInput(e.target.value);
                handleSetAccentColor(e.target.value);
              }}
              className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
            />
            <span
              className="block h-full w-full"
              style={{
                backgroundColor:
                  activeColor || (HEX_COLOR_RE.test(accentHexInput) ? accentHexInput : '#38bdf8'),
              }}
            />
          </label>
          <input
            type="text"
            value={accentHexInput}
            placeholder="Theme default (e.g. #38bdf8)"
            maxLength={7}
            spellCheck={false}
            onChange={(e) => {
              const raw = e.target.value.trim();
              setAccentHexInput(raw);
              if (!raw) {
                handleClearAccentColor();
                return;
              }
              const withHash = raw.startsWith('#') ? raw : `#${raw}`;
              if (HEX_COLOR_RE.test(withHash)) {
                handleSetAccentColor(withHash);
              }
            }}
            className="flex-1 min-w-0 rounded-md border border-slate-700/80 bg-[#11151d] px-2.5 py-1.5 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        {activeColor && (
          <label className="flex items-center justify-between gap-2 pt-1 cursor-pointer">
            <span className="text-[11px] text-slate-300">Apply accent to all themes</span>
            <input
              type="checkbox"
              checked={isShared}
              onChange={(e) => handleToggleAccentGlobal(e.target.checked)}
              className={`h-3.5 w-3.5 ${checkboxAccent} rounded cursor-pointer`}
            />
          </label>
        )}
      </div>
    );
  })();

  if (dualSpec) {
    const keys = Object.keys(dualSpec.presets);
    return (
      <div className="space-y-4">
        <div>
          <span className="block text-xs font-medium text-slate-400 mb-2">
            {dualSpec.heading}
          </span>
          <div className="space-y-2">
            {keys.map((id, idx) => {
              const preset = dualSpec.presets[id];
              const selected = dualSpec.activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => dualSpec.onSelect(id)}
                  className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                    selected
                      ? dualSpec.selectedClasses[idx % dualSpec.selectedClasses.length]
                      : 'border-slate-800 bg-[#11151d]/70 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-100">{preset.label}</span>
                    <div className="flex items-center gap-1">
                      {preset.swatches.map((swatch, i) => (
                        <span
                          key={`${id}-${i}`}
                          className="h-3 w-3 rounded-xs border border-white/15"
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {valorantRankSection}
        {adaptiveSchemeSection}
        {accentOverrideSection}
        {customFontSection}

        <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
          <span className="block text-xs font-medium text-slate-400">
            {dualSpec.motionHeading}
          </span>

          <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
            <span className="text-xs text-slate-300">{uiMeta.motionLabel}</span>
            <input
              type="checkbox"
              checked={config.animateReels}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
              }
              className={`h-4 w-4 ${dualSpec.accentCheckboxClass} rounded cursor-pointer`}
            />
          </label>
        </div>

        {visibleCardsSection}

        <div className="pt-3 border-t border-slate-800/80">
          <button
            type="button"
            onClick={onResetDefault}
            className="w-full rounded-md border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            Reset to Default Template
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <span className="block text-xs font-medium text-slate-400 mb-2">
          Cassette Stock &amp; Palette
        </span>
        <div className="space-y-2">
          {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((id) => {
            const preset = THEME_PRESETS[id];
            const selected = config.themeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, themeId: id }))}
                className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                  selected
                    ? 'border-sky-500 bg-sky-500/10'
                    : 'border-slate-800 bg-[#11151d]/70 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-100">{preset.label}</span>
                  <div className="flex items-center gap-1">
                    {[preset.cardPaper, preset.headerBand, preset.barFill, preset.stripe1].map(
                      (swatch, i) => (
                        <span
                          key={`${id}-${i}`}
                          className="h-3 w-3 rounded-xs border border-black/30"
                          style={{ backgroundColor: swatch }}
                        />
                      )
                    )}
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {adaptiveSchemeSection}
      {accentOverrideSection}
      {customFontSection}

      <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
        <span className="block text-xs font-medium text-slate-400">SVG Motion</span>

        <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span className="text-xs text-slate-300">Animate spinning cassette reels</span>
          <input
            type="checkbox"
            checked={config.animateReels}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
            }
            className="h-4 w-4 accent-sky-500 rounded cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span className="text-xs text-slate-300">Animate scrolling spine ticker</span>
          <input
            type="checkbox"
            disabled={!isCardVisible(config, 'spine.svg')}
            checked={config.animateSpine}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, animateSpine: e.target.checked }))
            }
            className="h-4 w-4 accent-sky-500 rounded cursor-pointer disabled:opacity-40"
          />
        </label>
      </div>

      {visibleCardsSection}

      <div className="pt-3 border-t border-slate-800/80">
        <button
          type="button"
          onClick={onResetDefault}
          className="w-full rounded-md border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          Reset to Original Reference Template
        </button>
      </div>
    </div>
  );
};
