import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, LayoutGrid, Search, X } from 'lucide-react';
import { TEMPLATE_LIST, TEMPLATE_REGISTRY } from '../../config/templates';
import { ReadmeTemplateId } from '../../types/studio';

interface TemplateSelectorProps {
  selectedId: ReadmeTemplateId;
  onSelect: (id: ReadmeTemplateId) => void;
  onOpenGallery: () => void;
}

interface TemplateCategory {
  label: string;
  ids: ReadmeTemplateId[];
}

const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    label: 'Retro & Media',
    ids: ['mixtape', 'vinyl', 'cinema', 'pixel', 'classicos'],
  },
  {
    label: 'Craft & Editorial',
    ids: ['broadsheet', 'ukiyoe', 'botanical', 'chrono', 'grimoire'],
  },
  {
    label: 'Engineering & Transit',
    ids: ['cad', 'aviation', 'metro', 'f1', 'circuit', 'signal'],
  },
  {
    label: 'Space & Gaming',
    ids: ['apollo', 'solar', 'galaxy', 'anime', 'valorant', 'gtavi', 'holo'],
  },
];

const TEMPLATE_SWATCH: Record<ReadmeTemplateId, string> = {
  mixtape: '#38bdf8',
  holo: '#d946ef',
  metro: '#3b82f6',
  solar: '#f59e0b',
  galaxy: '#6366f1',
  pixel: '#34d399',
  signal: '#60a5fa',
  circuit: '#2dd4bf',
  anime: '#f43f5e',
  valorant: '#ef4444',
  gtavi: '#c9648e',
  f1: '#dc2626',
  classicos: '#a1a1aa',
  vinyl: '#d97706',
  grimoire: '#b45309',
  broadsheet: '#d6d3d1',
  apollo: '#0ea5e9',
  chrono: '#c8685a',
  ukiyoe: '#b84735',
  cad: '#7ec4e8',
  botanical: '#6c9a76',
  cinema: '#d89b52',
  aviation: '#e09a4b',
};

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedId,
  onSelect,
  onOpenGallery,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedIndex = TEMPLATE_LIST.findIndex((t) => t.id === selectedId);
  const selectedTemplate = TEMPLATE_REGISTRY[selectedId];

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

  const filteredCategories = useMemo(() => {
    return TEMPLATE_CATEGORIES.map((category) => ({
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

  return (
    <div ref={containerRef} className="relative px-5 py-3.5 border-b border-slate-800/70">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-400">Theme</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenGallery();
            }}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
          >
            <LayoutGrid className="h-3 w-3" />
            Browse gallery
          </button>
          <span className="text-[11px] font-mono text-slate-500 tabular-nums">
            {selectedIndex + 1} / {TEMPLATE_LIST.length}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => setOpen((prev) => !prev)}
          className={`flex-1 flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
            open
              ? 'border-sky-500/70 bg-[#131926] text-slate-100'
              : 'border-slate-800 bg-[#111620] text-slate-100 hover:border-slate-700'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className="h-2.5 w-2.5 rounded-xs shrink-0 ring-1 ring-white/15"
              style={{ backgroundColor: TEMPLATE_SWATCH[selectedId] }}
            />
            <span className="text-sm font-medium truncate">{selectedTemplate.label}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-150 ${
              open ? 'rotate-180 text-slate-200' : ''
            }`}
          />
        </button>

        <div className="flex items-center rounded-lg border border-slate-800 bg-[#111620] p-0.5 shrink-0">
          <button
            type="button"
            aria-label="Previous theme"
            title="Previous theme"
            onClick={() => stepTemplate(-1)}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next theme"
            title="Next theme"
            onClick={() => stepTemplate(1)}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {open && (
        <div
          role="listbox"
          aria-label="Choose README theme"
          className="absolute left-5 right-5 top-[calc(100%-4px)] z-30 rounded-xl border border-slate-700/80 bg-[#10151f] shadow-2xl shadow-black/60 overflow-hidden"
        >
          <div className="p-2.5 border-b border-slate-800/80">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${TEMPLATE_LIST.length} themes...`}
                className="w-full rounded-md border border-slate-800 bg-[#0b0f17] pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear theme search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-[360px] overflow-y-auto p-3 space-y-4">
            {filteredCategories.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No themes match “{query}”.
              </p>
            ) : (
              filteredCategories.map((category) => (
                <div key={category.label}>
                  <div className="px-1 mb-1.5 text-[11px] font-medium text-slate-500">
                    {category.label}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {category.items.map((tpl) => {
                      const active = tpl.id === selectedId;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => handleSelect(tpl.id)}
                          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-slate-800/90 text-white font-semibold ring-1 ring-slate-600/80'
                              : 'text-slate-300 hover:bg-slate-800/50 hover:text-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span
                              className="h-2 w-2 rounded-xs shrink-0"
                              style={{ backgroundColor: TEMPLATE_SWATCH[tpl.id] }}
                            />
                            <span className="truncate">{tpl.label}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-sky-400 shrink-0" />}
                        </button>
                      );
                    })}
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
