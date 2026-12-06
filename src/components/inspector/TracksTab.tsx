import React from 'react';
import { ArrowDown, ArrowUp, Disc3, Plus, Trash2 } from 'lucide-react';
import { LANGUAGE_COLOR_MAP } from '../../config/defaults';
import { MixtapeConfig, TemplateUiMeta } from '../../types/studio';
import { StudioSelect, StudioSelectOption } from '../ui/StudioSelect';
import { INPUT_CLASS } from './styles';

const BASE_LANGUAGE_OPTIONS: StudioSelectOption[] = Object.entries(LANGUAGE_COLOR_MAP).map(
  ([lang, swatch]) => ({
    value: lang,
    label: lang,
    swatch,
  })
);

interface TracksTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const TracksTab: React.FC<TracksTabProps> = ({ config, uiMeta, onChange }) => {
  const moveTrack = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.tracks.length) return;
    onChange((prev) => {
      const next = [...prev.tracks];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      let nextNowPlaying = prev.nowPlayingIndex;
      if (prev.nowPlayingIndex === index) nextNowPlaying = target;
      else if (prev.nowPlayingIndex === target) nextNowPlaying = index;
      return { ...prev, tracks: next, nowPlayingIndex: nextNowPlaying };
    });
  };

  const addTrack = () => {
    onChange((prev) => ({
      ...prev,
      tracks: [
        ...prev.tracks,
        {
          id: `track-${Date.now()}`,
          name: 'new-repository',
          description: 'Short description of your repository',
          stars: 0,
          language: 'TypeScript',
          languageColor: '#3178c6',
          url: `https://github.com/${prev.username}/new-repository`,
        },
      ],
    }));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">{uiMeta.tracksHint}</p>
        <button
          type="button"
          onClick={addTrack}
          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#141923] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          {uiMeta.addTrackLabel}
        </button>
      </div>

      {config.tracks.map((track, idx) => {
        const isPlaying = uiMeta.showNowSpinning && idx === config.nowPlayingIndex;
        return (
          <div
            key={track.id}
            className={`rounded-lg border p-3 space-y-2.5 transition-colors ${
              isPlaying
                ? 'border-amber-300 bg-amber-50/70 dark:border-amber-500/40 dark:bg-amber-500/[0.04]'
                : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#11151d]/70'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  {uiMeta.trackPrefix}
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {uiMeta.showNowSpinning && (
                  <button
                    type="button"
                    onClick={() => onChange((prev) => ({ ...prev, nowPlayingIndex: idx }))}
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      isPlaying
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Disc3 className="h-3 w-3" />
                    {isPlaying ? 'Now Spinning' : 'Set Spinning'}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Move track up"
                  disabled={idx === 0}
                  onClick={() => moveTrack(idx, -1)}
                  className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move track down"
                  disabled={idx === config.tracks.length - 1}
                  onClick={() => moveTrack(idx, 1)}
                  className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Delete track"
                  disabled={config.tracks.length <= 1}
                  onClick={() =>
                    onChange((prev) => {
                      const next = prev.tracks.filter((_, i) => i !== idx);
                      return {
                        ...prev,
                        tracks: next,
                        nowPlayingIndex: Math.min(
                          prev.nowPlayingIndex,
                          Math.max(0, next.length - 1)
                        ),
                      };
                    })
                  }
                  className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 disabled:opacity-30 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={track.name}
              placeholder="Repository name"
              onChange={(e) => {
                const val = e.target.value;
                onChange((prev) => ({
                  ...prev,
                  tracks: prev.tracks.map((t, i) => (i === idx ? { ...t, name: val } : t)),
                }));
              }}
              className={`${INPUT_CLASS} py-1.5 text-xs font-semibold`}
            />

            <input
              type="text"
              value={track.description}
              placeholder="Short description"
              onChange={(e) => {
                const val = e.target.value;
                onChange((prev) => ({
                  ...prev,
                  tracks: prev.tracks.map((t, i) => (i === idx ? { ...t, description: val } : t)),
                }));
              }}
              className={`${INPUT_CLASS} py-1.5 text-xs`}
            />

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <StudioSelect
                  ariaLabel={`Language for ${track.name}`}
                  value={track.language}
                  options={
                    LANGUAGE_COLOR_MAP[track.language]
                      ? BASE_LANGUAGE_OPTIONS
                      : [
                          ...BASE_LANGUAGE_OPTIONS,
                          {
                            value: track.language,
                            label: track.language,
                            swatch: track.languageColor || '#8b949e',
                          },
                        ]
                  }
                  onChange={(lang) => {
                    const color = LANGUAGE_COLOR_MAP[lang] || '#8b949e';
                    onChange((prev) => ({
                      ...prev,
                      tracks: prev.tracks.map((t, i) =>
                        i === idx ? { ...t, language: lang, languageColor: color } : t
                      ),
                    }));
                  }}
                />
              </div>
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-amber-400">
                  ★
                </span>
                <input
                  type="number"
                  min={0}
                  value={track.stars}
                  onChange={(e) => {
                    const stars = Math.max(0, parseInt(e.target.value, 10) || 0);
                    onChange((prev) => ({
                      ...prev,
                      tracks: prev.tracks.map((t, i) => (i === idx ? { ...t, stars } : t)),
                    }));
                  }}
                  className={`${INPUT_CLASS} py-1.5 pl-6 text-xs font-mono tabular-nums`}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
