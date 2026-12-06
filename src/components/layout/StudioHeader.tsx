import React from 'react';
import { Download, Loader2 } from 'lucide-react';
import { WorkspaceView } from '../../types/studio';
import { GitDeckLogo } from './GitDeckLogo';

interface StudioHeaderProps {
  view: WorkspaceView;
  onChangeView: (view: WorkspaceView) => void;
  downloadingZip: boolean;
  onDownloadZip: () => void;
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
}) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 h-[57px] border-b border-slate-800/90 bg-[#0d1117]/95 backdrop-blur-xs">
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
          className="h-[26px] w-auto shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <span className="font-display text-[17px] font-bold leading-none tracking-[-0.02em] text-slate-50 group-hover:text-white transition-colors">
          GitDeck
        </span>
      </a>

      <nav className="flex items-center gap-6 text-sm font-medium">
        {NAV_ITEMS.map((item) => {
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`relative py-4 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'text-slate-100' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-400 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onDownloadZip}
          disabled={downloadingZip}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {downloadingZip ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          Download Bundle
        </button>
      </div>
    </header>
  );
};
