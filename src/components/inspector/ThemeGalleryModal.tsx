import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { ADAPTIVE_THEME_PAIRS } from '../../config/adaptiveTheme';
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
  SIGNAL_STYLE_PRESETS,
  SOLAR_STYLE_PRESETS,
  THEME_PRESETS,
  UKIYOE_STYLE_PRESETS,
  VALORANT_STYLE_PRESETS,
  VINYL_STYLE_PRESETS,
} from '../../config/presets';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { generateHeroPreviewSvg, toSvgDataUri } from '../../templates';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';

interface ThemeGalleryModalProps {
  open: boolean;
  config: MixtapeConfig;
  onSelectTemplate: (templateId: ReadmeTemplateId) => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | 'retro' | 'editorial' | 'engineering' | 'space-gaming';
type ToneFilter = 'all' | 'dual' | 'dark';

interface GalleryCategoryDef {
  id: Exclude<CategoryFilter, 'all'>;
  label: string;
  ids: ReadmeTemplateId[];
}

const GALLERY_CATEGORIES: ReadonlyArray<GalleryCategoryDef> = [
  {
    id: 'retro',
    label: 'Retro & Media',
    ids: ['mixtape', 'vinyl', 'cinema', 'pixel', 'classicos'],
  },
  {
    id: 'editorial',
    label: 'Craft & Editorial',
    ids: ['broadsheet', 'ukiyoe', 'botanical', 'chrono', 'grimoire'],
  },
  {
    id: 'engineering',
    label: 'Engineering & Transit',
    ids: ['cad', 'aviation', 'metro', 'f1', 'circuit', 'signal'],
  },
  {
    id: 'space-gaming',
    label: 'Space & Gaming',
    ids: ['apollo', 'solar', 'galaxy', 'anime', 'valorant', 'gtavi', 'holo'],
  },
];

const ALL_IDS: ReadmeTemplateId[] = GALLERY_CATEGORIES.flatMap((c) => c.ids);

function getStyleCount(id: ReadmeTemplateId): number {
  switch (id) {
    case 'mixtape':
      return Object.keys(THEME_PRESETS).length;
    case 'valorant':
      return Object.keys(VALORANT_STYLE_PRESETS).length;
    case 'holo':
      return Object.keys(HOLO_STYLE_PRESETS).length;
    case 'metro':
      return Object.keys(METRO_STYLE_PRESETS).length;
    case 'solar':
      return Object.keys(SOLAR_STYLE_PRESETS).length;
    case 'galaxy':
      return Object.keys(GALAXY_STYLE_PRESETS).length;
    case 'pixel':
      return Object.keys(PIXEL_STYLE_PRESETS).length;
    case 'signal':
      return Object.keys(SIGNAL_STYLE_PRESETS).length;
    case 'circuit':
      return Object.keys(CIRCUIT_STYLE_PRESETS).length;
    case 'anime':
      return Object.keys(ANIME_STYLE_PRESETS).length;
    case 'gtavi':
      return Object.keys(GTAVI_STYLE_PRESETS).length;
    case 'f1':
      return Object.keys(F1_STYLE_PRESETS).length;
    case 'classicos':
      return Object.keys(CLASSICOS_STYLE_PRESETS).length;
    case 'vinyl':
      return Object.keys(VINYL_STYLE_PRESETS).length;
    case 'grimoire':
      return Object.keys(GRIMOIRE_STYLE_PRESETS).length;
    case 'broadsheet':
      return Object.keys(BROADSHEET_STYLE_PRESETS).length;
    case 'apollo':
      return Object.keys(APOLLO_STYLE_PRESETS).length;
    case 'chrono':
      return Object.keys(CHRONO_STYLE_PRESETS).length;
    case 'ukiyoe':
      return Object.keys(UKIYOE_STYLE_PRESETS).length;
    case 'cad':
      return Object.keys(CAD_STYLE_PRESETS).length;
    case 'botanical':
      return Object.keys(BOTANICAL_STYLE_PRESETS).length;
    case 'cinema':
      return Object.keys(CINEMA_STYLE_PRESETS).length;
    case 'aviation':
      return Object.keys(AVIATION_STYLE_PRESETS).length;
  }
}

export const ThemeGalleryModal: React.FC<ThemeGalleryModalProps> = ({
  open,
  config,
  onSelectTemplate,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [tone, setTone] = useState<ToneFilter>('all');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const frame = window.requestAnimationFrame(() => searchRef.current?.focus());
    return () => {
      document.removeEventListener('keydown', handleKey);
      window.cancelAnimationFrame(frame);
    };
  }, [open, onClose]);

  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catPool =
      category === 'all'
        ? ALL_IDS
        : GALLERY_CATEGORIES.find((c) => c.id === category)?.ids || ALL_IDS;

    return catPool.filter((id) => {
      const def = TEMPLATE_REGISTRY[id];
      const pair = ADAPTIVE_THEME_PAIRS[id];
      if (tone === 'dual' && !pair.isTrueDarkLight) return false;
      if (tone === 'dark' && pair.isTrueDarkLight) return false;
      if (!q) return true;
      const catLabel =
        GALLERY_CATEGORIES.find((c) => c.ids.includes(id))?.label.toLowerCase() || '';
      return (
        def.label.toLowerCase().includes(q) ||
        def.id.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        pair.darkLabel.toLowerCase().includes(q) ||
        pair.lightLabel.toLowerCase().includes(q)
      );
    });
  }, [category, query, tone]);

  const previewUris = useMemo(() => {
    if (!open) return {} as Record<ReadmeTemplateId, string>;
    const entries: Partial<Record<ReadmeTemplateId, string>> = {};
    for (const id of filteredIds) {
      const svg = generateHeroPreviewSvg({
        ...config,
        templateId: id,
      });
      entries[id] = toSvgDataUri(svg);
    }
    return entries as Record<ReadmeTemplateId, string>;
  }, [open, filteredIds, config]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Browse README Theme Gallery"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[88vh] flex flex-col rounded-xl border border-slate-800 bg-[#0c1017] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-slate-800/90 shrink-0">
          <div>
            <h2 className="font-display text-base font-bold text-slate-100">
              Theme Gallery
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Live previews rendered with {config.displayName || config.username} ·{' '}
              <span className="font-mono tabular-nums">{filteredIds.length}</span> of{' '}
              <span className="font-mono tabular-nums">{ALL_IDS.length}</span> themes
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-56 sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search themes or palettes..."
                className="w-full rounded-lg border border-slate-800 bg-[#080b10] pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close theme gallery"
              className="rounded-lg border border-slate-800 bg-[#111620] p-2 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-800/80 bg-[#0a0d14] shrink-0">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-slate-800 text-slate-100'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              All Themes
            </button>
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'bg-slate-800 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0d1117] p-0.5 shrink-0">
            {(
              [
                { id: 'all', label: 'All Tones' },
                { id: 'dual', label: 'Light & Dark Pair' },
                { id: 'dark', label: 'Dark Only' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTone(opt.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tone === opt.id
                    ? 'bg-slate-800 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Theme Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {filteredIds.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-slate-400">No themes match your current filters.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setTone('all');
                }}
                className="rounded-lg border border-slate-700 bg-[#141923] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredIds.map((id) => {
                const def = TEMPLATE_REGISTRY[id];
                const pair = ADAPTIVE_THEME_PAIRS[id];
                const cardCount = Object.keys(def.svgMeta).length;
                const styleCount = getStyleCount(id);
                const selected = config.templateId === id;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectTemplate(id);
                      onClose();
                    }}
                    className={`group flex flex-col text-left rounded-xl border transition-colors overflow-hidden cursor-pointer ${
                      selected
                        ? 'border-sky-500/80 bg-[#111827] ring-1 ring-sky-500/40'
                        : 'border-slate-800/90 bg-[#0e131b] hover:border-slate-600'
                    }`}
                  >
                    <div className="relative w-full aspect-[16/8.2] bg-[#080b10] flex items-center justify-center p-2.5 overflow-hidden border-b border-slate-800/70">
                      <img
                        src={previewUris[id]}
                        alt={`${def.label} hero preview`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                      />
                    </div>

                    <div className="px-3.5 py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100 truncate">
                          {def.label}
                        </span>
                        {selected && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 shrink-0">
                            <Check className="h-3.5 w-3.5" />
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
                        <span className="font-mono tabular-nums">{cardCount} cards</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{styleCount} styles</span>
                        {pair.isTrueDarkLight && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-300">Light &amp; Dark</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
