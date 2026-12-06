import React from 'react';
import { Download, Loader2, Moon, Sun } from 'lucide-react';
import { UiTheme } from '../../hooks/useUiTheme';
import { WorkspaceView } from '../../types/studio';
import { GitDeckLogo } from './GitDeckLogo';

interface StudioHeaderProps {
  view: WorkspaceView;
  onChangeView: (view: WorkspaceView) => void;
  downloadingZip: boolean;
  onDownloadZip: () => void;
  uiTheme: UiTheme;
  onToggleUiTheme: () => void;
}

const NAV_ITEMS: ReadonlyArray<{ id: WorkspaceView; label: string }> = [
  { id: 'preview', label: 'Preview' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'svgs', label: 'SVG Files' },
  { id: 'workflow', label: 'Auto-Update' },
];

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  view,
  onChangeView,
  downloadingZip,
  onDownloadZip,
  uiTheme,
  onToggleUiTheme,
}) => {
  const isDark = uiTheme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 dark:border-slate-800/90 dark:bg-[#0d1117]/95 backdrop-blur-xs transition-colors">
      <div className="flex items-center justify-between gap-3 sm:gap-6 px-3.5 sm:px-6 h-[54px] sm:h-[57px]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onChangeView('preview');
          }}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 group"
        >
          <GitDeckLogo
            tight
            className="h-[24px] sm:h-[26px] w-auto shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="font-display text-[16px] sm:text-[17px] font-bold leading-none tracking-[-0.02em] text-slate-900 group-hover:text-slate-950 dark:text-slate-50 dark:group-hover:text-white transition-colors">
            GitDeck
          </span>
        </a>

        <nav
          aria-label="Primary workspace views"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`relative py-4 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-slate-900 dark:text-slate-100'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-600 dark:bg-sky-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleUiTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 sm:h-[34px] sm:w-[34px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadZip}
            disabled={downloadingZip}
            aria-label="Download Bundle"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-slate-900 px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {downloadingZip ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span className="sm:hidden">Export</span>
            <span className="hidden sm:inline">Download Bundle</span>
          </button>
        </div>
      </div>

      {/* Mobile workspace navigation bar */}
      <nav
        aria-label="Mobile workspace views"
        className="md:hidden flex items-center gap-1 px-2 border-t border-slate-200/80 dark:border-slate-800/80 overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`relative flex-1 min-w-fit px-3 py-2.5 text-xs font-medium text-center transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'text-slate-900 dark:text-slate-100'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-2 bottom-0 h-[2px] bg-sky-600 dark:bg-sky-400 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
