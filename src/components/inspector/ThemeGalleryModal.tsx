import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Shuffle, Star, X } from 'lucide-react';
import { ADAPTIVE_THEME_PAIRS } from '../../config/adaptiveTheme';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import {
  ALL_CATALOG_THEME_IDS,
  THEME_CATEGORIES,
  ThemeCategoryId,
} from '../../config/themeCatalog';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';
import { TransitionPhase } from '../../hooks/useAnimatedPresence';
import { SEARCH_INPUT_CLASS } from './styles';
import { ThemeGalleryCard } from './ThemeGalleryCard';

interface ThemeGalleryModalProps {
  open: boolean;
  phase?: TransitionPhase;
  config: MixtapeConfig;
  favoriteIds: ReadmeTemplateId[];
  onToggleFavorite: (id: ReadmeTemplateId) => void;
  onSelectTemplate: (templateId: ReadmeTemplateId) => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | 'favorites' | ThemeCategoryId;
type ToneFilter = 'all' | 'dual' | 'dark';

export const ThemeGalleryModal: React.FC<ThemeGalleryModalProps> = ({
  open,
  phase = 'enter',
  config,
  favoriteIds,
  onToggleFavorite,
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
        : category === 'favorites'
          ? favoriteIds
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
  }, [category, favoriteIds, query, tone]);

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

  if (!open && phase !== 'exit') return null;

  const isExiting = phase === 'exit';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Browse README Theme Gallery"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/55 dark:bg-black/75 p-2 sm:p-6 ${
        isExiting ? 'anim-backdrop-exit' : 'anim-backdrop-enter'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-6xl max-h-[92svh] sm:max-h-[88svh] flex flex-col rounded-xl border border-[#d6d6d0] bg-[#fafaf8] dark:border-[#30302b] dark:bg-[#151513] shadow-surface overflow-hidden ${
          isExiting ? 'anim-surface-exit' : 'anim-surface-enter'
        }`}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 border-b border-[#e2e2dd] dark:border-[#2a2a26] shrink-0">
          <div>
            <h2 className="font-display text-base font-semibold tracking-[-0.015em] text-[#171717] dark:text-[#f0f0ec]">
              Theme Gallery
            </h2>
            <p className="mt-0.5 text-xs text-[#6b6b66] dark:text-[#8c8c85]">
              Rendered with {config.displayName || config.username} ·{' '}
              <span className="font-mono tabular-nums">{filteredIds.length}</span> of{' '}
              <span className="font-mono tabular-nums">{ALL_CATALOG_THEME_IDS.length}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60 sm:flex-none">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8c8c85] dark:text-[#6f6f68]" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search themes or palettes..."
                className={`${SEARCH_INPUT_CLASS} rounded-md`}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8c8c85] hover:text-[#171717] dark:text-[#6f6f68] dark:hover:text-[#f0f0ec] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleSurpriseMe}
              title="Pick a random theme"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#40403d] hover:text-[#171717] hover:border-[#b9b9b1] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#c9c9c1] dark:hover:text-[#f0f0ec] dark:hover:border-[#474740] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5 opacity-75" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close theme gallery"
              className="rounded-md border border-[#d6d6d0] bg-white p-1.5 text-[#6b6b66] hover:text-[#171717] hover:border-[#b9b9b1] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] dark:hover:border-[#474740] transition-colors cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-6 py-2.5 border-b border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#111110] shrink-0">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-2.5 py-1 rounded-[4px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-[#171717] text-[#fafaf8] dark:bg-[#f0f0ec] dark:text-[#111110]'
                  : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
              }`}
            >
              All Themes
            </button>
            <button
              type="button"
              onClick={() => setCategory('favorites')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'favorites'
                  ? 'bg-[#171717] text-[#fafaf8] dark:bg-[#f0f0ec] dark:text-[#111110]'
                  : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
              }`}
            >
              <Star
                className={`h-3 w-3 ${
                  favoriteIds.length > 0 ? 'text-amber-500 fill-current' : 'opacity-65'
                }`}
              />
              <span>Favorites</span>
              {favoriteIds.length > 0 && (
                <span className="font-mono text-[10px] opacity-80 tabular-nums">
                  {favoriteIds.length}
                </span>
              )}
            </button>
            {THEME_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-2.5 py-1 rounded-[4px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#171717] text-[#fafaf8] dark:bg-[#f0f0ec] dark:text-[#111110]'
                    : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5 rounded-md border border-[#e2e2dd] bg-[#efefeb] p-0.5 dark:border-[#2a2a26] dark:bg-[#1a1a17] shrink-0">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'dual', label: 'Light & Dark' },
                { id: 'dark', label: 'Dark Only' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTone(opt.id)}
                className={`px-2.5 py-1 rounded-[4px] text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tone === opt.id
                    ? 'bg-white text-[#171717] dark:bg-[#2c2c27] dark:text-[#f0f0ec]'
                    : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Theme Grid (viewport-lazy previews) */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f6f6f4] dark:bg-[#111110]">
          {filteredIds.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-[#6b6b66] dark:text-[#8c8c85]">
                No themes match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setTone('all');
                }}
                className="rounded-md border border-[#d6d6d0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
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
                  favorite={favoriteIds.includes(id)}
                  onToggleFavorite={onToggleFavorite}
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
