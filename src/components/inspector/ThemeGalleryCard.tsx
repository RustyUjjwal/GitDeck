import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { ADAPTIVE_THEME_PAIRS } from '../../config/adaptiveTheme';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { getThemeStyleCount, THEME_SWATCHES } from '../../config/themeCatalog';
import { generateHeroPreviewSvgAsync } from '../../templates/asyncLoader';
import { toSvgDataUri } from '../../templates/shared/svgUtils';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';

interface ThemeGalleryCardProps {
  id: ReadmeTemplateId;
  config: MixtapeConfig;
  selected: boolean;
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (id: ReadmeTemplateId) => void;
}

export const ThemeGalleryCard: React.FC<ThemeGalleryCardProps> = ({
  id,
  config,
  selected,
  scrollRootRef,
  onSelect,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const def = TEMPLATE_REGISTRY[id];
  const pair = ADAPTIVE_THEME_PAIRS[id];
  const cardCount = Object.keys(def.svgMeta).length;
  const styleCount = getThemeStyleCount(id);

  useEffect(() => {
    if (hasEnteredView) return;
    const node = cardRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      {
        root: scrollRootRef.current,
        rootMargin: '160px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEnteredView, scrollRootRef]);

  const [previewUri, setPreviewUri] = useState<string | null>(null);

  useEffect(() => {
    if (!hasEnteredView) return;
    let cancelled = false;
    void generateHeroPreviewSvgAsync({
      ...config,
      templateId: id,
    })
      .then((svg) => {
        if (!cancelled) {
          setPreviewUri(toSvgDataUri(svg));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPreviewUri(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [config, hasEnteredView, id]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(id)}
      className={`group flex flex-col text-left rounded-xl border transition-colors overflow-hidden cursor-pointer ${
        selected
          ? 'border-sky-500 bg-sky-50/40 ring-1 ring-sky-500/40 dark:border-sky-500/80 dark:bg-[#111827]'
          : 'border-slate-200 bg-white hover:border-slate-300 shadow-2xs dark:shadow-none dark:border-slate-800/90 dark:bg-[#0e131b] dark:hover:border-slate-600'
      }`}
    >
      <div className="relative w-full aspect-[16/8.2] bg-slate-100/90 dark:bg-[#080b10] flex items-center justify-center p-2.5 overflow-hidden border-b border-slate-200/80 dark:border-slate-800/70">
        {previewUri ? (
          <img
            src={previewUri}
            alt={`${def.label} hero preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.015]"
          />
        ) : (
          <div className="w-full h-full rounded-md bg-slate-200/60 border border-slate-200 dark:bg-slate-900/80 dark:border-slate-800/70 flex items-center justify-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-xs opacity-80"
              style={{ backgroundColor: THEME_SWATCHES[id] }}
            />
            <span className="text-[11px] font-mono text-slate-500">{def.label}</span>
          </div>
        )}
      </div>

      <div className="px-3.5 py-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
            {def.label}
          </span>
          {selected && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-600 dark:text-sky-400 shrink-0">
              <Check className="h-3.5 w-3.5" />
              Active
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
          <span className="font-mono tabular-nums">{cardCount} cards</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{styleCount} styles</span>
          {pair.isTrueDarkLight && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-slate-700 dark:text-slate-300">Light &amp; Dark</span>
            </>
          )}
        </div>
      </div>
    </button>
  );
};
