import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Columns2,
  Copy,
  CornerDownLeft,
  Download,
  Eye,
  FileCode2,
  LayoutGrid,
  Moon,
  Redo2,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Sun,
  Undo2,
  Workflow,
  X,
} from 'lucide-react';
import { ADAPTIVE_THEME_PAIRS } from '../../config/adaptiveTheme';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { THEME_CATEGORIES, THEME_SWATCHES } from '../../config/themeCatalog';
import { TransitionPhase } from '../../hooks/useAnimatedPresence';
import { UiTheme } from '../../hooks/useUiTheme';
import { EditorTab, ReadmeTemplateId, WorkspaceView } from '../../types/studio';

interface CommandPaletteProps {
  open: boolean;
  phase?: TransitionPhase;
  selectedTemplateId: ReadmeTemplateId;
  favoriteIds: ReadmeTemplateId[];
  onToggleFavorite: (id: ReadmeTemplateId) => void;
  onSelectTemplate: (id: ReadmeTemplateId) => void;
  onChangeView: (view: WorkspaceView) => void;
  onSelectTab: (tab: EditorTab) => void;
  onOpenGallery: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  splitPreview: boolean;
  onToggleSplitPreview: () => void;
  uiTheme: UiTheme;
  onToggleUiTheme: () => void;
  onCopyMarkdown: () => void;
  onDownloadZip: () => void;
  onResetDefault: () => void;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: 'Favorites' | 'Actions' | 'Views' | 'Themes';
  label: string;
  subtitle?: string;
  keywords: string;
  shortcut?: string;
  swatch?: string;
  templateId?: ReadmeTemplateId;
  disabled?: boolean;
  icon?: React.ReactNode;
  active?: boolean;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  phase = 'enter',
  selectedTemplateId,
  favoriteIds,
  onToggleFavorite,
  onSelectTemplate,
  onChangeView,
  onSelectTab,
  onOpenGallery,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  splitPreview,
  onToggleSplitPreview,
  uiTheme,
  onToggleUiTheme,
  onCopyMarkdown,
  onDownloadZip,
  onResetDefault,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const activeTabs = [
      ...TEMPLATE_REGISTRY[selectedTemplateId].ui.tabs,
      { id: 'presets' as EditorTab, label: 'Presets' },
    ];

    const actions: CommandItem[] = [
      {
        id: 'action-gallery',
        group: 'Actions',
        label: 'Open Theme Gallery',
        subtitle: 'Visual previews across all 32 themes',
        keywords: 'gallery browse all themes visual grid',
        icon: <LayoutGrid className="h-3.5 w-3.5" />,
        run: () => {
          onOpenGallery();
          onClose();
        },
      },
      {
        id: 'action-split',
        group: 'Actions',
        label: splitPreview ? 'Switch to Single Preview' : 'Compare Dark & Light Side-by-Side',
        subtitle: 'Preview both GitHub README backdrops at once',
        keywords: 'split compare side by side adaptive dark light preview',
        icon: <Columns2 className="h-3.5 w-3.5" />,
        run: () => {
          onChangeView('preview');
          onToggleSplitPreview();
          onClose();
        },
      },
      {
        id: 'action-undo',
        group: 'Actions',
        label: 'Undo Last Change',
        keywords: 'undo back history revert',
        shortcut: '⌘Z',
        disabled: !canUndo,
        icon: <Undo2 className="h-3.5 w-3.5" />,
        run: () => {
          if (canUndo) onUndo();
          onClose();
        },
      },
      {
        id: 'action-redo',
        group: 'Actions',
        label: 'Redo Change',
        keywords: 'redo forward history',
        shortcut: '⌘⇧Z',
        disabled: !canRedo,
        icon: <Redo2 className="h-3.5 w-3.5" />,
        run: () => {
          if (canRedo) onRedo();
          onClose();
        },
      },
      {
        id: 'action-copy-md',
        group: 'Actions',
        label: 'Copy README Markdown',
        keywords: 'copy markdown readme clipboard',
        icon: <Copy className="h-3.5 w-3.5" />,
        run: () => {
          onCopyMarkdown();
          onClose();
        },
      },
      {
        id: 'action-zip',
        group: 'Actions',
        label: 'Download ZIP Bundle',
        subtitle: 'README.md, SVGs, and GitHub Actions workflow',
        keywords: 'download export zip bundle github publish',
        icon: <Download className="h-3.5 w-3.5" />,
        run: () => {
          onDownloadZip();
          onClose();
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: uiTheme === 'dark' ? 'Switch Studio to Light Mode' : 'Switch Studio to Dark Mode',
        keywords: 'ui theme appearance light dark mode toggle',
        icon: uiTheme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />,
        run: () => {
          onToggleUiTheme();
          onClose();
        },
      },
      {
        id: 'action-reset',
        group: 'Actions',
        label: 'Reset Profile to Defaults',
        keywords: 'reset clear defaults restore',
        icon: <RotateCcw className="h-3.5 w-3.5" />,
        run: () => {
          onResetDefault();
          onClose();
        },
      },
    ];

    const views: CommandItem[] = [
      {
        id: 'view-preview',
        group: 'Views',
        label: 'Live Preview',
        keywords: 'view preview readme canvas',
        icon: <Eye className="h-3.5 w-3.5" />,
        run: () => {
          onChangeView('preview');
          onClose();
        },
      },
      {
        id: 'view-markdown',
        group: 'Views',
        label: 'Markdown & Publish',
        keywords: 'view markdown code readme publish github',
        icon: <FileCode2 className="h-3.5 w-3.5" />,
        run: () => {
          onChangeView('markdown');
          onClose();
        },
      },
      {
        id: 'view-svgs',
        group: 'Views',
        label: 'SVG Files',
        keywords: 'view svg files inspect download individual',
        icon: <Sparkles className="h-3.5 w-3.5" />,
        run: () => {
          onChangeView('svgs');
          onClose();
        },
      },
      {
        id: 'view-workflow',
        group: 'Views',
        label: 'Auto-Update Workflow',
        keywords: 'view workflow github actions cron schedule auto update',
        icon: <Workflow className="h-3.5 w-3.5" />,
        run: () => {
          onChangeView('workflow');
          onClose();
        },
      },
      ...activeTabs.map<CommandItem>((tab) => ({
        id: `tab-${tab.id}`,
        group: 'Views',
        label: `Edit · ${tab.label}`,
        subtitle: 'Open inspector section',
        keywords: `tab edit inspector ${tab.label} ${tab.id}`,
        run: () => {
          onSelectTab(tab.id);
          onClose();
        },
      })),
    ];

    const favSet = new Set(favoriteIds);
    const themeItems = (favoriteIds
      .filter((id) => id in TEMPLATE_REGISTRY)
      .map<CommandItem>((id) => {
        const def = TEMPLATE_REGISTRY[id];
        const pair = ADAPTIVE_THEME_PAIRS[id];
        const cat = THEME_CATEGORIES.find((c) => c.ids.includes(id))?.label || '';
        return {
          id: `fav-${id}`,
          group: 'Favorites',
          label: def.label,
          subtitle: pair.isTrueDarkLight ? `${cat} · Light & Dark` : cat,
          keywords: `theme favorite star ${def.label} ${def.id} ${cat} ${pair.darkLabel} ${pair.lightLabel}`,
          swatch: THEME_SWATCHES[id],
          templateId: id,
          active: selectedTemplateId === id,
          run: () => {
            onSelectTemplate(id);
            onClose();
          },
        };
      })
    );

    const restThemes: CommandItem[] = [];
    THEME_CATEGORIES.forEach((cat) => {
      cat.ids.forEach((id) => {
        if (favSet.has(id)) return;
        const def = TEMPLATE_REGISTRY[id];
        const pair = ADAPTIVE_THEME_PAIRS[id];
        restThemes.push({
          id: `theme-${id}`,
          group: 'Themes',
          label: def.label,
          subtitle: pair.isTrueDarkLight ? `${cat.label} · Light & Dark` : cat.label,
          keywords: `theme switch ${def.label} ${def.id} ${cat.label} ${pair.darkLabel} ${pair.lightLabel}`,
          swatch: THEME_SWATCHES[id],
          templateId: id,
          active: selectedTemplateId === id,
          run: () => {
            onSelectTemplate(id);
            onClose();
          },
        });
      });
    });

    return [...themeItems, ...actions, ...views, ...restThemes];
  }, [
    canRedo,
    canUndo,
    favoriteIds,
    onChangeView,
    onClose,
    onCopyMarkdown,
    onDownloadZip,
    onOpenGallery,
    onRedo,
    onResetDefault,
    onSelectTab,
    onSelectTemplate,
    onToggleSplitPreview,
    onToggleUiTheme,
    onUndo,
    selectedTemplateId,
    splitPreview,
    uiTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const terms = q.split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const hay = `${item.label} ${item.subtitle || ''} ${item.keywords} ${item.group}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    });
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (filtered.length === 0 ? 0 : (idx + 1) % filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) =>
          filtered.length === 0 ? 0 : (idx - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter') {
        const chosen = filtered[activeIndex];
        if (chosen && !chosen.disabled) {
          e.preventDefault();
          chosen.run();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered, onClose, open]);

  useEffect(() => {
    if (!listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-cmd-idx="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!open && phase !== 'exit') return null;

  const isExiting = phase === 'exit';
  const groups: CommandItem['group'][] = ['Favorites', 'Actions', 'Views', 'Themes'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-start justify-center bg-[#111110]/45 dark:bg-[#090908]/70 px-3 pt-[10svh] sm:pt-[12svh] ${
        isExiting ? 'anim-backdrop-exit' : 'anim-backdrop-enter'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl rounded-xl border border-[#d6d6d0] bg-[#fafaf8] shadow-surface dark:border-[#34342e] dark:bg-[#171715] overflow-hidden ${
          isExiting ? 'anim-surface-exit' : 'anim-surface-enter'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-[#e2e2dd] px-3.5 py-3 transition-colors focus-within:border-[#3f3f3a] dark:border-[#2a2a26] dark:focus-within:border-[#d4d4cc]">
          <Search className="h-4 w-4 text-[#8c8c85] dark:text-[#6f6f68] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a theme, view, editor tab, or action..."
            className="flex-1 bg-transparent text-sm text-[#171717] placeholder:text-[#96968e] focus-visible:outline-none dark:text-[#f0f0ec] dark:placeholder:text-[#6f6f68]"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear command search"
              onClick={() => setQuery('')}
              className="p-1 text-[#8c8c85] hover:text-[#171717] dark:text-[#6f6f68] dark:hover:text-[#f0f0ec] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[#d6d6d0] px-1.5 py-0.5 font-mono text-[10px] text-[#6b6b66] hover:text-[#171717] dark:border-[#34342e] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div ref={listRef} className="max-h-[60svh] overflow-y-auto px-3.5 py-2 space-y-2.5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#6b6b66] dark:text-[#8c8c85]">
              No commands or themes match “{query}”.
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered
                .map((item, flatIdx) => ({ item, flatIdx }))
                .filter(({ item }) => item.group === group);
              if (groupItems.length === 0) return null;

              return (
                <div key={group}>
                  <div className="pb-1 text-[11px] font-medium text-[#6b6b66] dark:text-[#8c8c85]">
                    {group}
                  </div>
                  <div className="space-y-0.5">
                    {groupItems.map(({ item, flatIdx }) => {
                      const focused = flatIdx === activeIndex;
                      const isFav = item.templateId ? favoriteIds.includes(item.templateId) : false;
                      return (
                        <div
                          key={item.id}
                          data-cmd-idx={flatIdx}
                          onMouseEnter={() => setActiveIndex(flatIdx)}
                          className={`pill-bleed flex items-center gap-2 rounded-md py-2 transition-colors ${
                            item.disabled
                              ? 'opacity-40 cursor-not-allowed'
                              : focused
                                ? 'bg-[#efefeb] text-[#171717] dark:bg-[#262622] dark:text-[#f0f0ec] cursor-pointer'
                                : 'text-[#40403d] dark:text-[#c9c9c1] cursor-pointer'
                          }`}
                        >
                          <button
                            type="button"
                            disabled={item.disabled}
                            onClick={() => !item.disabled && item.run()}
                            className="flex flex-1 min-w-0 items-center justify-between gap-3 text-left disabled:cursor-not-allowed cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {item.swatch ? (
                                <span
                                  className="h-2.5 w-2.5 rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-white/15"
                                  style={{ backgroundColor: item.swatch }}
                                />
                              ) : (
                                <span className="flex h-4 w-4 items-center justify-center text-[#6b6b66] dark:text-[#8c8c85] shrink-0">
                                  {item.icon}
                                </span>
                              )}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-medium truncate">{item.label}</span>
                                  {item.active && (
                                    <span className="text-[10px] font-mono text-[#6b6b66] dark:text-[#8c8c85] shrink-0">
                                      Active
                                    </span>
                                  )}
                                </div>
                                {item.subtitle && (
                                  <div className="text-[11px] text-[#6b6b66] dark:text-[#8c8c85] truncate">
                                    {item.subtitle}
                                  </div>
                                )}
                              </div>
                            </div>

                            {item.shortcut ? (
                              <span className="font-mono text-[10px] text-[#6b6b66] dark:text-[#8c8c85] shrink-0">
                                {item.shortcut}
                              </span>
                            ) : focused && !item.disabled ? (
                              <CornerDownLeft className="h-3 w-3 text-[#8c8c85] shrink-0" />
                            ) : null}
                          </button>

                          {item.templateId && (
                            <button
                              type="button"
                              aria-label={
                                isFav
                                  ? `Remove ${item.label} from favorites`
                                  : `Add ${item.label} to favorites`
                              }
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite(item.templateId!);
                              }}
                              className={`p-1 rounded transition-colors cursor-pointer shrink-0 ${
                                isFav
                                  ? 'text-amber-500 hover:text-amber-600'
                                  : 'text-[#96968e] hover:text-[#171717] dark:text-[#6f6f68] dark:hover:text-[#f0f0ec]'
                              }`}
                            >
                              <Star className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#e2e2dd] bg-[#f6f6f4] px-3.5 py-2 text-[11px] text-[#6b6b66] dark:border-[#2a2a26] dark:bg-[#111110] dark:text-[#8c8c85]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Run</span>
            <span>Esc Close</span>
          </div>
          <span className="font-mono tabular-nums">{filtered.length} items</span>
        </div>
      </div>
    </div>
  );
};
