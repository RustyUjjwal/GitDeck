import React, { useEffect, useRef, useState } from 'react';
import { Check, Star } from 'lucide-react';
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
  favorite: boolean;
  onToggleFavorite: (id: ReadmeTemplateId) => void;
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (id: ReadmeTemplateId) => void;
}

export const ThemeGalleryCard: React.FC<ThemeGalleryCardProps> = ({
  id,
  config,
  selected,
  favorite,
  onToggleFavorite,
  scrollRootRef,
  onSelect,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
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
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(id);
        }
      }}
      className={`group flex flex-col text-left rounded-lg border transition-colors overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${
        selected
          ? 'border-[#171717] bg-white dark:border-[#f0f0ec] dark:bg-[#1b1b18]'
          : 'border-[#e2e2dd] bg-white hover:border-[#b9b9b1] dark:border-[#2a2a26] dark:bg-[#171715] dark:hover:border-[#474740]'
      }`}
    >
      <div className="relative w-full aspect-[16/8.2] bg-[#efefeb] dark:bg-[#0d0d0c] flex items-center justify-center p-2.5 overflow-hidden border-b border-[#e2e2dd] dark:border-[#2a2a26]">
        {previewUri ? (
          <img
            src={previewUri}
            alt={`${def.label} hero preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-150 group-hover:scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full rounded-[4px] bg-[#e6e6e1] dark:bg-[#1c1c1a] flex items-center justify-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-[2px] opacity-80"
              style={{ backgroundColor: THEME_SWATCHES[id] }}
            />
            <span className="text-[11px] font-mono text-[#6b6b66] dark:text-[#8c8c85]">{def.label}</span>
          </div>
        )}

        <button
          type="button"
          aria-label={favorite ? `Remove ${def.label} from favorites` : `Add ${def.label} to favorites`}
          title={favorite ? 'Remove from favorites' : 'Save to favorites'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(id);
          }}
          className={`absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer ${
            favorite
              ? 'border-amber-400/80 bg-white text-amber-500 dark:border-amber-500/50 dark:bg-[#1c1c1a] dark:text-amber-400'
              : 'border-[#d6d6d0] bg-white/95 text-[#8c8c85] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#171717] dark:border-[#34342e] dark:bg-[#1c1c1a]/95 dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${favorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="px-3.5 py-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#171717] dark:text-[#f0f0ec] truncate">
            {def.label}
          </span>
          {selected && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#171717] dark:text-[#f0f0ec] shrink-0">
              <Check className="h-3.5 w-3.5" />
              Active
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#6b6b66] dark:text-[#8c8c85] truncate">
          <span className="font-mono tabular-nums">{cardCount} cards</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{styleCount} styles</span>
          {pair.isTrueDarkLight && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#40403d] dark:text-[#c9c9c1]">Light &amp; Dark</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
