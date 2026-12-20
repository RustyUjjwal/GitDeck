import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, Image as ImageIcon, Loader2 } from 'lucide-react';
import { PngBackground } from '../../export/png';
import { useAnimatedPresence } from '../../hooks/useAnimatedPresence';

interface CardExportMenuProps {
  filename: string;
  compact?: boolean;
  onDownloadSvg: () => void;
  onDownloadPng: (background: PngBackground) => Promise<void> | void;
  onOpenChange?: (open: boolean) => void;
}

export const CardExportMenu: React.FC<CardExportMenuProps> = ({
  filename,
  compact = false,
  onDownloadSvg,
  onDownloadPng,
  onOpenChange,
}) => {
  const [open, setOpen] = useState(false);
  const [exporting, setExporting] = useState<PngBackground | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuPresence = useAnimatedPresence(open, 120);

  useEffect(() => {
    onOpenChange?.(open);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handlePng = async (bg: PngBackground) => {
    if (exporting) return;
    setExporting(bg);
    try {
      await onDownloadPng(bg);
      setOpen(false);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Export ${filename}`}
        title={`Export ${filename} as SVG or PNG`}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className={
          compact
            ? 'pointer-events-auto inline-flex items-center gap-0.5 rounded-[4px] p-1 text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:bg-[#2a2a25] dark:hover:text-[#f0f0ec] transition-colors cursor-pointer'
            : 'inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#383832] dark:bg-[#242420] dark:text-[#f0f0ec] dark:hover:bg-[#2e2e29] transition-colors cursor-pointer'
        }
      >
        {exporting ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Download className="h-3.5 w-3.5" />
        )}
        {!compact && <span>Export</span>}
        <ChevronDown className={compact ? 'h-2.5 w-2.5 opacity-75' : 'h-3 w-3 opacity-75'} />
      </button>

      {menuPresence.rendered && (
        <div
          role="menu"
          aria-label={`Export options for ${filename}`}
          onClick={(e) => e.stopPropagation()}
          className={`absolute right-0 top-[calc(100%+4px)] z-30 w-48 rounded-lg border border-[#d6d6d0] bg-white p-1 shadow-lg shadow-black/10 dark:border-[#383832] dark:bg-[#171715] dark:shadow-2xl dark:shadow-black/50 ${
            menuPresence.phase === 'exit' ? 'anim-popover-exit' : 'anim-popover-enter'
          }`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onDownloadSvg();
              setOpen(false);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[#171717] hover:bg-[#efefeb] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Download className="h-3.5 w-3.5 opacity-70" />
              <span>Vector SVG</span>
            </span>
            <span className="font-mono text-[10px] text-[#8c8c85]">.svg</span>
          </button>

          <div className="my-1 border-t border-[#e2e2dd] dark:border-[#2a2a26]" />

          {(
            [
              { id: 'dark', label: 'PNG · Dark bg', swatch: '#0d1117' },
              { id: 'light', label: 'PNG · Light bg', swatch: '#ffffff' },
              { id: 'transparent', label: 'PNG · Transparent', swatch: null },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="menuitem"
              disabled={exporting !== null}
              onClick={() => void handlePng(opt.id)}
              className="flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[#40403d] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#c9c9c1] dark:hover:bg-[#262622] dark:hover:text-[#f0f0ec] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                {opt.swatch ? (
                  <span
                    className="h-3 w-3 rounded-[2px] border border-black/20 dark:border-white/25 shrink-0"
                    style={{ backgroundColor: opt.swatch }}
                  />
                ) : (
                  <ImageIcon className="h-3.5 w-3.5 opacity-70 shrink-0" />
                )}
                <span className="truncate">{opt.label}</span>
              </span>
              <span className="font-mono text-[10px] text-[#8c8c85] shrink-0">
                {exporting === opt.id ? '...' : '2×'}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
