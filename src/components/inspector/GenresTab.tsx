import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { LANGUAGE_COLOR_MAP } from '../../config/defaults';
import { MixtapeConfig, TemplateUiMeta } from '../../types/studio';
import { StudioColorSwatch } from '../ui/StudioColorSwatch';
import { INPUT_CLASS } from './styles';

interface GenresTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const GenresTab: React.FC<GenresTabProps> = ({ config, uiMeta, onChange }) => {
  const normalizeGenres = () => {
    onChange((prev) => {
      const total = prev.genres.reduce((s, g) => s + Math.max(0, g.percent), 0);
      if (total <= 0) return prev;
      const scaled = prev.genres.map((g) => ({
        ...g,
        percent: Math.max(1, Math.round((Math.max(0, g.percent) / total) * 100)),
      }));
      const sum = scaled.reduce((s, g) => s + g.percent, 0);
      const diff = 100 - sum;
      if (diff !== 0 && scaled.length > 0) {
        let maxIdx = 0;
        for (let i = 1; i < scaled.length; i++) {
          if (scaled[i].percent > scaled[maxIdx].percent) maxIdx = i;
        }
        scaled[maxIdx] = {
          ...scaled[maxIdx],
          percent: Math.max(1, scaled[maxIdx].percent + diff),
        };
      }
      return { ...prev, genres: scaled };
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={normalizeGenres}
          className="text-xs font-medium text-[#171717] underline-offset-4 hover:underline dark:text-[#d6d6ce] dark:hover:text-white transition-colors cursor-pointer"
        >
          Normalize to 100%
        </button>
        <button
          type="button"
          onClick={() =>
            onChange((prev) => ({
              ...prev,
              genres: [...prev.genres, { name: 'Python', percent: 10, color: '#3572a5' }],
            }))
          }
          className="inline-flex items-center gap-1 rounded-md border border-[#d6d6d0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          {uiMeta.addGenreLabel}
        </button>
      </div>

      {config.genres.map((genre, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2 rounded-md border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#1a1a17] p-2.5"
        >
          <StudioColorSwatch
            size="sm"
            ariaLabel={`${genre.name} color`}
            value={genre.color}
            onChange={(color) => {
              onChange((prev) => ({
                ...prev,
                genres: prev.genres.map((g, i) => (i === idx ? { ...g, color } : g)),
              }));
            }}
          />
          <input
            type="text"
            value={genre.name}
            onChange={(e) => {
              const name = e.target.value;
              onChange((prev) => ({
                ...prev,
                genres: prev.genres.map((g, i) =>
                  i === idx
                    ? { ...g, name, color: LANGUAGE_COLOR_MAP[name] || g.color }
                    : g
                ),
              }));
            }}
            className={`${INPUT_CLASS} py-1.5 text-xs flex-1`}
          />
          <div className="relative w-20 shrink-0">
            <input
              type="number"
              min={1}
              max={100}
              value={genre.percent}
              onChange={(e) => {
                const percent = Math.min(100, Math.max(1, parseInt(e.target.value, 10) || 1));
                onChange((prev) => ({
                  ...prev,
                  genres: prev.genres.map((g, i) => (i === idx ? { ...g, percent } : g)),
                }));
              }}
              className={`${INPUT_CLASS} py-1.5 pr-6 text-xs font-mono tabular-nums`}
            />
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#6f6f68] dark:text-[#8d8d86]">
              %
            </span>
          </div>
          <button
            type="button"
            aria-label="Remove language"
            disabled={config.genres.length <= 1}
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                genres: prev.genres.filter((_, i) => i !== idx),
              }))
            }
            className="p-1.5 text-[#7c7c75] hover:text-rose-600 dark:hover:text-rose-400 disabled:opacity-30 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
