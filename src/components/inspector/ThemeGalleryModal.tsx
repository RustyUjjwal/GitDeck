import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Shuffle, X } from 'lucide-react';
import { ADAPTIVE_THEME_PAIRS } from '../../config/adaptiveTheme';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import {
  ALL_CATALOG_THEME_IDS,
  THEME_CATEGORIES,
  ThemeCategoryId,
} from '../../config/themeCatalog';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';
import { GitDeckLogo } from '../layout/GitDeckLogo';
import { ThemeGalleryCard } from './ThemeGalleryCard';

interface ThemeGalleryModalProps {
  open: boolean;
  config: MixtapeConfig;
  onSelectTemplate: (templateId: ReadmeTemplateId) => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | ThemeCategoryId;
type ToneFilter = 'all' | 'dual' | 'dark';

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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const frame = window.requestAnimationFrame(() => searchRef.current?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
      window.cancelAnimationFrame(frame);
    };
  }, [open, onClose]);

  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catPool =
      category === 'all'
        ? ALL_CATALOG_THEME_IDS
        : THEME_CATEGORIES.find((c) => c.id === category)?.ids || ALL_CATALOG_THEME_IDS;

    return catPool.filter((id) => {
      const def = TEMPLATE_REGISTRY[id];
      const pair = ADAPTIVE_THEME_PAIRS[id];
      if (tone === 'dual' && !pair.isTrueDarkLight) return false;
      if (tone === 'dark' && pair.isTrueDarkLight) return false;
      if (!q) return true;
      const catLabel =
        THEME_CATEGORIES.find((c) => c.ids.includes(id))?.label.toLowerCase() || '';
      return (
        def.label.toLowerCase().includes(q) ||
        def.id.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        pair.darkLabel.toLowerCase().includes(q) ||
        pair.lightLabel.toLowerCase().includes(q)
      );
    });
  }, [category, query, tone]);

  const handleSelect = (id: ReadmeTemplateId) => {
    onSelectTemplate(id);
    onClose();
  };

  const handleSurpriseMe = () => {
    const pool = filteredIds.length > 0 ? filteredIds : ALL_CATALOG_THEME_IDS;
    const candidates = pool.filter((id) => id !== config.templateId);
    const pickPool = candidates.length > 0 ? candidates : pool;
    const randomId = pickPool[Math.floor(Math.random() * pickPool.length)];
    if (randomId) {
      handleSelect(randomId);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Browse README Theme Gallery"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 dark:bg-black/75 backdrop-blur-xs p-2 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[92vh] sm:max-h-[88vh] flex flex-col rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1017] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-200/90 dark:border-slate-800/90 shrink-0">
          <div className="flex items-center gap-2.5">
            <GitDeckLogo tight className="h-7 w-auto shrink-0" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Theme Gallery
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Live previews rendered with {config.displayName || config.username} ·{' '}
                <span className="font-mono tabular-nums">{filteredIds.length}</span> of{' '}
                <span className="font-mono tabular-nums">{ALL_CATALOG_THEME_IDS.length}</span>{' '}
                themes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60 sm:flex-none">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search themes or palettes..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-8 pr-7 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-[#080b10] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-500/70"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleSurpriseMe}
              title="Pick a random theme"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111620] dark:text-slate-200 dark:hover:text-white dark:hover:border-slate-700 dark:hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span className="hidden sm:inline">Surprise Me</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close theme gallery"
              className="rounded-lg border border-slate-300 bg-white p-2 text-slate-500 hover:text-slate-900 hover:border-slate-400 dark:border-slate-800 dark:bg-[#111620] dark:text-slate-400 dark:hover:text-slate-100 dark:hover:border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-5 py-3 border-b border-slate-200/80 bg-slate-50/90 dark:border-slate-800/80 dark:bg-[#0a0d14] shrink-0">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-0'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/40'
              }`}
            >
              All Themes
            </button>
            {THEME_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-0'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-[#0d1117] shrink-0">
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
                    ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Theme Grid (viewport-lazy previews) */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#f8fafc] dark:bg-[#0c1017]">
          {filteredIds.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No themes match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setTone('all');
                }}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#141923] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredIds.map((id) => (
                <ThemeGalleryCard
                  key={id}
                  id={id}
                  config={config}
                  selected={config.templateId === id}
                  scrollRootRef={scrollContainerRef}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
