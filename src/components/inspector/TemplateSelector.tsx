import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Search,
  Star,
  X,
} from 'lucide-react';
import { TEMPLATE_LIST, TEMPLATE_REGISTRY } from '../../config/templates';
import { THEME_CATEGORIES, THEME_SWATCHES } from '../../config/themeCatalog';
import { useAnimatedPresence } from '../../hooks/useAnimatedPresence';
import { ReadmeTemplateId } from '../../types/studio';
import { SEARCH_INPUT_CLASS } from './styles';

interface TemplateSelectorProps {
  selectedId: ReadmeTemplateId;
  favoriteIds: ReadmeTemplateId[];
  onToggleFavorite: (id: ReadmeTemplateId) => void;
  onSelect: (id: ReadmeTemplateId) => void;
  onOpenGallery: () => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedId,
  favoriteIds,
  onToggleFavorite,
  onSelect,
  onOpenGallery,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownPresence = useAnimatedPresence(open, 120);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedIndex = TEMPLATE_LIST.findIndex((t) => t.id === selectedId);
  const selectedTemplate = TEMPLATE_REGISTRY[selectedId];
  const selectedIsFav = favoriteIds.includes(selectedId);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    const frame = window.requestAnimationFrame(() => searchInputRef.current?.focus());
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  const stepTemplate = (delta: -1 | 1) => {
    const count = TEMPLATE_LIST.length;
    const nextIdx = (selectedIndex + delta + count) % count;
    onSelect(TEMPLATE_LIST[nextIdx].id);
  };

  const normalizedQuery = query.trim().toLowerCase();

  const favoriteItems = useMemo(() => {
    return favoriteIds
      .filter((id) => id in TEMPLATE_REGISTRY)
      .map((id) => TEMPLATE_REGISTRY[id])
      .filter((tpl) =>
        normalizedQuery ? tpl.label.toLowerCase().includes(normalizedQuery) : true
      );
  }, [favoriteIds, normalizedQuery]);

  const filteredCategories = useMemo(() => {
    return THEME_CATEGORIES.map((category) => ({
      ...category,
      items: category.ids
        .map((id) => TEMPLATE_REGISTRY[id])
        .filter((tpl) =>
          normalizedQuery
            ? tpl.label.toLowerCase().includes(normalizedQuery) ||
              category.label.toLowerCase().includes(normalizedQuery)
            : true
        ),
    })).filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const handleSelect = (id: ReadmeTemplateId) => {
    onSelect(id);
    setOpen(false);
    setQuery('');
  };

  const renderRow = (tpl: (typeof TEMPLATE_LIST)[number], keyPrefix = '') => {
    const active = tpl.id === selectedId;
    const fav = favoriteIds.includes(tpl.id);
    return (
      <div
        key={`${keyPrefix}${tpl.id}`}
        className={`group flex items-center gap-1 rounded-md px-1.5 py-1 transition-colors ${
          active
            ? 'bg-[#efefeb] text-[#171717] font-semibold dark:bg-[#2a2a25] dark:text-[#f0f0ec]'
            : 'text-[#40403d] hover:bg-[#f6f6f4] hover:text-[#171717] dark:text-[#b4b4ae] dark:hover:bg-[#22221f] dark:hover:text-[#f0f0ec]'
        }`}
      >
        <button
          type="button"
          role="option"
          aria-selected={active}
          onClick={() => handleSelect(tpl.id)}
          className="flex flex-1 min-w-0 items-center justify-between gap-1.5 px-1 py-1 text-left text-xs cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0">
            <span
              className="h-2 w-2 rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-0"
              style={{ backgroundColor: THEME_SWATCHES[tpl.id] }}
            />
            <span className="truncate">{tpl.label}</span>
          </span>
          {active && (
            <Check className="h-3 w-3 text-[#171717] dark:text-[#f0f0ec] shrink-0" />
          )}
        </button>
        <button
          type="button"
          aria-label={fav ? `Unfavorite ${tpl.label}` : `Favorite ${tpl.label}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(tpl.id);
          }}
          className={`p-1 rounded transition-colors cursor-pointer shrink-0 ${
            fav
              ? 'text-amber-500 hover:text-amber-600'
              : 'text-[#a3a39a] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#171717] dark:text-[#6f6f68] dark:hover:text-[#f0f0ec]'
          }`}
        >
          <Star className={`h-3 w-3 ${fav ? 'fill-current' : ''}`} />
        </button>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative px-4 sm:px-5 py-2.5 border-b border-[#e2e2dd] dark:border-[#2a2a26]"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] font-medium text-[#52524e] dark:text-[#a8a8a0]">Theme</span>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenGallery();
            }}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#171717] underline-offset-4 hover:underline dark:text-[#d6d6ce] dark:hover:text-white transition-colors cursor-pointer"
          >
            <LayoutGrid className="h-3 w-3 opacity-70" />
            Browse gallery
          </button>
          <span className="text-[11px] font-mono text-[#8c8c85] dark:text-[#6f6f68] tabular-nums">
            {selectedIndex + 1}/{TEMPLATE_LIST.length}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => setOpen((prev) => !prev)}
          className={`flex-1 min-w-0 flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${
            open
              ? 'border-[#171717] bg-white text-[#171717] dark:border-[#b4b4aa] dark:bg-[#1f1f1c] dark:text-[#f0f0ec]'
              : 'border-[#d6d6d0] bg-white text-[#171717] hover:border-[#b9b9b1] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:border-[#474740]'
          }`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <span
              className="h-2.5 w-2.5 rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: THEME_SWATCHES[selectedId] }}
            />
            <span className="text-sm font-medium truncate">{selectedTemplate.label}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#8c8c85] shrink-0 transition-transform duration-150 ${
              open ? 'rotate-180 text-[#171717] dark:text-[#f0f0ec]' : ''
            }`}
          />
        </button>

        <button
          type="button"
          aria-label={selectedIsFav ? 'Remove current theme from favorites' : 'Favorite current theme'}
          title={selectedIsFav ? 'Remove from favorites' : 'Add to favorites'}
          onClick={() => onToggleFavorite(selectedId)}
          className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border transition-colors shrink-0 cursor-pointer ${
            selectedIsFav
              ? 'border-amber-400/70 bg-amber-50 text-amber-600 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-400'
              : 'border-[#d6d6d0] bg-white text-[#8c8c85] hover:border-[#b9b9b1] hover:text-[#171717] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#6f6f68] dark:hover:border-[#474740] dark:hover:text-[#f0f0ec]'
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${selectedIsFav ? 'fill-current' : ''}`} />
        </button>

        <div className="flex items-center rounded-md border border-[#d6d6d0] bg-white p-0.5 dark:border-[#30302b] dark:bg-[#1c1c1a] shrink-0">
          <button
            type="button"
            aria-label="Previous theme"
            title="Previous theme"
            onClick={() => stepTemplate(-1)}
            className="p-1.5 rounded-[4px] text-[#6b6b66] hover:text-[#171717] hover:bg-[#efefeb] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] dark:hover:bg-[#2c2c27] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next theme"
            title="Next theme"
            onClick={() => stepTemplate(1)}
            className="p-1.5 rounded-[4px] text-[#6b6b66] hover:text-[#171717] hover:bg-[#efefeb] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] dark:hover:bg-[#2c2c27] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {dropdownPresence.rendered && (
        <div
          role="listbox"
          aria-label="Choose README theme"
          className={`absolute left-4 right-4 sm:left-5 sm:right-5 top-[calc(100%-2px)] z-30 rounded-lg border border-[#d6d6d0] bg-white shadow-lg shadow-black/8 dark:border-[#383832] dark:bg-[#171715] dark:shadow-2xl dark:shadow-black/50 overflow-hidden ${
            dropdownPresence.phase === 'exit' ? 'anim-popover-exit' : 'anim-popover-enter'
          }`}
        >
          <div className="p-2 border-b border-[#e2e2dd] dark:border-[#2a2a26]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8c8c85] dark:text-[#6f6f68]" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${TEMPLATE_LIST.length} themes...`}
                className={`${SEARCH_INPUT_CLASS} rounded-md`}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear theme search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8c8c85] hover:text-[#171717] dark:text-[#6f6f68] dark:hover:text-[#f0f0ec] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-[360px] overflow-y-auto p-2.5 space-y-3.5">
            {favoriteItems.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 px-1.5 mb-1 text-[11px] font-medium text-[#6b6b66] dark:text-[#8c8c85]">
                  <Star className="h-3 w-3 text-amber-500 fill-current" />
                  <span>Favorites</span>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {favoriteItems.map((tpl) => renderRow(tpl, 'fav-'))}
                </div>
              </div>
            )}

            {filteredCategories.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#6b6b66] dark:text-[#8c8c85]">
                No themes match “{query}”.
              </p>
            ) : (
              filteredCategories.map((category) => (
                <div key={category.label}>
                  <div className="px-1.5 mb-1 text-[11px] font-medium text-[#6b6b66] dark:text-[#8c8c85]">
                    {category.label}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {category.items.map((tpl) => renderRow(tpl))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
