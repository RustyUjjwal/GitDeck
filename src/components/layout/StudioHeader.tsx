import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  FileText,
  GitBranch,
  Images,
  Loader2,
  Moon,
  Redo2,
  Search,
  Sun,
  Undo2,
} from 'lucide-react';
import { UiTheme } from '../../hooks/useUiTheme';
import { WorkspaceView } from '../../types/studio';
import { WipeOrigin, getElementCenterOrigin } from '../../utils/themeTransition';
import { GitDeckLogo } from './GitDeckLogo';

interface StudioHeaderProps {
  view: WorkspaceView;
  onChangeView: (view: WorkspaceView) => void;
  downloadingZip: boolean;
  onDownloadZip: () => void;
  uiTheme: UiTheme;
  onToggleUiTheme: (origin?: WipeOrigin) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: WorkspaceView;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'markdown', label: 'Markdown', icon: FileText },
  { id: 'svgs', label: 'SVG Files', icon: Images },
  { id: 'workflow', label: 'Auto-Update', icon: GitBranch },
];

interface IndicatorStyle {
  x: number;
  width: number;
  visible: boolean;
}

function useNavIndicator(view: WorkspaceView) {
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Partial<Record<WorkspaceView, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState<IndicatorStyle>({ x: 0, width: 0, visible: false });

  const measure = useCallback(() => {
    const el = itemRefs.current[view];
    const container = navRef.current;
    if (!el || !container || container.offsetParent === null) return;
    setIndicator({
      x: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  }, [view]);

  useLayoutEffect(() => {
    measure();
    const container = navRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return { navRef, itemRefs, indicator };
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  view,
  onChangeView,
  downloadingZip,
  onDownloadZip,
  uiTheme,
  onToggleUiTheme,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOpenCommandPalette,
}) => {
  const isDark = uiTheme === 'dark';
  const desktopNav = useNavIndicator(view);
  const mobileNav = useNavIndicator(view);

  return (
    <header className="sticky top-0 z-30 border-b border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#111110] transition-colors">
      <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2.5 sm:gap-4 px-3.5 sm:px-6 h-[54px] sm:h-[56px]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onChangeView('preview');
          }}
          className="inline-flex lg:justify-self-start items-center gap-2 whitespace-nowrap shrink-0 text-[#171717] dark:text-[#f0f0ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-sm"
        >
          <GitDeckLogo tight className="h-[22px] sm:h-[23px] w-auto shrink-0" />
          <span className="font-display text-[15px] sm:text-[16px] font-bold leading-none tracking-[-0.025em]">
            GitDeck
          </span>
        </a>

        <nav
          ref={desktopNav.navRef}
          aria-label="Primary workspace views"
          className="relative hidden md:flex lg:justify-self-center items-center gap-4 lg:gap-6 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  desktopNav.itemRefs.current[item.id] = node;
                }}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`relative py-[18px] text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-[#171717] dark:focus-visible:text-[#f0f0ec] ${
                  active
                    ? 'text-[#171717] dark:text-[#f0f0ec]'
                    : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            className="layout-glide pointer-events-none absolute left-0 bottom-[-1px] h-[1.5px] bg-[#171717] dark:bg-[#f0f0ec]"
            style={{
              width: desktopNav.indicator.width,
              transform: `translate3d(${desktopNav.indicator.x}px, 0, 0)`,
              opacity: desktopNav.indicator.visible ? 1 : 0,
            }}
          />
        </nav>

        <div className="flex lg:justify-self-end items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Jump to theme or command (Ctrl/⌘ + K)"
            className="inline-flex h-8 sm:h-[34px] items-center gap-2 rounded-md border border-[#d9d9d3] bg-white px-2 sm:px-2.5 text-xs text-[#6b6b66] hover:border-[#b9b9b1] hover:text-[#171717] dark:border-[#2e2e29] dark:bg-[#171715] dark:text-[#8c8c85] dark:hover:border-[#45453e] dark:hover:text-[#f0f0ec] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Jump...</span>
            <kbd className="hidden sm:inline font-mono text-[10px] text-[#8c8c85] dark:text-[#6f6f68]">
              ⌘K
            </kbd>
          </button>

          <div className="hidden sm:flex items-center rounded-md border border-[#d9d9d3] bg-white p-0.5 dark:border-[#2e2e29] dark:bg-[#171715] shrink-0">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              aria-label="Undo"
              title="Undo (Ctrl/⌘ + Z)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:bg-[#262622] dark:hover:text-[#f0f0ec] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              aria-label="Redo"
              title="Redo (Ctrl/⌘ + Shift + Z)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:bg-[#262622] dark:hover:text-[#f0f0ec] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            data-theme-toggle="true"
            onClick={(e) => onToggleUiTheme(getElementCenterOrigin(e.currentTarget))}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 sm:h-[34px] sm:w-[34px] items-center justify-center rounded-md border border-[#d9d9d3] bg-white text-[#52524e] hover:border-[#b9b9b1] hover:text-[#171717] dark:border-[#2e2e29] dark:bg-[#171715] dark:text-[#a8a8a0] dark:hover:border-[#45453e] dark:hover:text-[#f0f0ec] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
          >
            <span key={uiTheme} className="anim-theme-icon inline-flex">
              {isDark ? (
                <Sun className="h-[15px] w-[15px]" />
              ) : (
                <Moon className="h-[15px] w-[15px]" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={onDownloadZip}
            disabled={downloadingZip}
            aria-label="Download Bundle"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md bg-[#171717] px-3 sm:px-3.5 py-1.5 sm:py-2 text-xs font-medium text-[#fafaf8] hover:bg-[#2c2c2a] dark:bg-[#f0f0ec] dark:text-[#111110] dark:hover:bg-white disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f6f4] dark:focus-visible:ring-offset-[#111110]"
          >
            {downloadingZip ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span className="sm:hidden md:inline xl:hidden">Export</span>
            <span className="hidden sm:inline md:hidden xl:inline">Download Bundle</span>
          </button>
        </div>
      </div>

      {/* Mobile workspace navigation bar */}
      <nav
        ref={mobileNav.navRef}
        aria-label="Mobile workspace views"
        className="relative md:hidden flex items-stretch border-t border-[#e2e2dd] dark:border-[#2a2a26] overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const active = view === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              ref={(node) => {
                mobileNav.itemRefs.current[item.id] = node;
              }}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`relative flex-1 min-w-[72px] flex flex-col items-center justify-center gap-1.5 px-2 py-2.5 text-[11px] font-medium leading-none text-center transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#171717] dark:focus-visible:ring-[#f0f0ec] ${
                active
                  ? 'text-[#171717] dark:text-[#f0f0ec]'
                  : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />
              <span>{item.label}</span>
            </button>
          );
        })}
        <span
          aria-hidden="true"
          className="layout-glide pointer-events-none absolute left-0 bottom-0 h-[2px] bg-[#171717] dark:bg-[#f0f0ec]"
          style={{
            width: mobileNav.indicator.width,
            transform: `translate3d(${mobileNav.indicator.x}px, 0, 0)`,
            opacity: mobileNav.indicator.visible ? 1 : 0,
          }}
        />
      </nav>
    </header>
  );
};
