import React from 'react';
import { ArrowDown, ArrowUp, Disc3, Plus, Trash2 } from 'lucide-react';
import { LANGUAGE_COLOR_MAP } from '../../config/defaults';
import { MixtapeConfig, TemplateUiMeta } from '../../types/studio';
import { INPUT_CLASS } from './styles';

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
        <p className="text-xs text-slate-400">{uiMeta.tracksHint}</p>
        <button
          type="button"
          onClick={addTrack}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#141923] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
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
                ? 'border-amber-500/40 bg-amber-500/[0.04]'
                : 'border-slate-800 bg-[#11151d]/70'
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
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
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
                  className="p-1 text-slate-400 hover:text-slate-100 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move track down"
                  disabled={idx === config.tracks.length - 1}
                  onClick={() => moveTrack(idx, 1)}
                  className="p-1 text-slate-400 hover:text-slate-100 disabled:opacity-30 cursor-pointer"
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
                  className="p-1 text-slate-400 hover:text-rose-400 disabled:opacity-30 cursor-pointer"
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
                <select
                  value={track.language}
                  onChange={(e) => {
                    const lang = e.target.value;
                    const color = LANGUAGE_COLOR_MAP[lang] || '#8b949e';
                    onChange((prev) => ({
                      ...prev,
                      tracks: prev.tracks.map((t, i) =>
                        i === idx ? { ...t, language: lang, languageColor: color } : t
                      ),
                    }));
                  }}
                  className={`${INPUT_CLASS} py-1.5 text-xs`}
                >
                  {Object.keys(LANGUAGE_COLOR_MAP).map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                  {!LANGUAGE_COLOR_MAP[track.language] && (
                    <option value={track.language}>{track.language}</option>
                  )}
                </select>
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
