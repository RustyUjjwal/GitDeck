import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Disc3,
  ExternalLink,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react';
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

function safeExternalUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

interface TracksTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const TracksTab: React.FC<TracksTabProps> = ({ config, uiMeta, onChange }) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const reorderTrack = (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0) return;
    onChange((prev) => {
      if (fromIdx >= prev.tracks.length || toIdx >= prev.tracks.length) return prev;
      const activeId = prev.tracks[prev.nowPlayingIndex]?.id;
      const next = [...prev.tracks];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      const nextNowPlaying = activeId
        ? Math.max(0, next.findIndex((t) => t.id === activeId))
        : prev.nowPlayingIndex;
      return { ...prev, tracks: next, nowPlayingIndex: nextNowPlaying };
    });
  };

  const sortByStars = () => {
    onChange((prev) => {
      const activeId = prev.tracks[prev.nowPlayingIndex]?.id;
      const next = [...prev.tracks].sort((a, b) => (b.stars || 0) - (a.stars || 0));
      const nextNowPlaying = activeId
        ? Math.max(0, next.findIndex((t) => t.id === activeId))
        : prev.nowPlayingIndex;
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[#6b6b66] dark:text-[#8c8c85]">{uiMeta.tracksHint}</p>
        <div className="flex items-center gap-1.5 shrink-0">
          {config.tracks.length > 1 && (
            <button
              type="button"
              onClick={sortByStars}
              title="Sort repositories by star count"
              className="inline-flex items-center gap-1 rounded-md border border-[#d6d6d0] bg-white px-2 py-1.5 text-[11px] font-medium text-[#52524e] hover:text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#a8a8a0] dark:hover:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
            >
              <ArrowUpDown className="h-3 w-3" />
              Sort ★
            </button>
          )}
          <button
            type="button"
            onClick={addTrack}
            className="inline-flex items-center gap-1 rounded-md border border-[#d6d6d0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {uiMeta.addTrackLabel}
          </button>
        </div>
      </div>

      {config.tracks.map((track, idx) => {
        const isPlaying = uiMeta.showNowSpinning && idx === config.nowPlayingIndex;
        const isDragged = dragIdx === idx;
        const isDragOver = dragOverIdx === idx && dragIdx !== null && dragIdx !== idx;
        const safeUrl = safeExternalUrl(track.url || '');

        return (
          <div
            key={track.id}
            draggable
            onDragStart={(e) => {
              const target = e.target as HTMLElement | null;
              if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
                e.preventDefault();
                return;
              }
              e.dataTransfer.effectAllowed = 'move';
              e.dataTransfer.setData('text/plain', String(idx));
              setDragIdx(idx);
            }}
            onDragOver={(e) => {
              if (dragIdx === null) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (dragOverIdx !== idx) setDragOverIdx(idx);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIdx !== null && dragIdx !== idx) {
                reorderTrack(dragIdx, idx);
              }
              setDragIdx(null);
              setDragOverIdx(null);
            }}
            onDragEnd={() => {
              setDragIdx(null);
              setDragOverIdx(null);
            }}
            className={`rounded-md border p-3 space-y-2.5 transition-all ${
              isDragged ? 'opacity-45' : ''
            } ${
              isDragOver
                ? 'border-[#171717] ring-1 ring-[#171717]/30 dark:border-[#f0f0ec] dark:ring-[#f0f0ec]/30'
                : isPlaying
                  ? 'border-amber-400/70 bg-amber-50/60 dark:border-amber-500/40 dark:bg-amber-950/20'
                  : 'border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#1a1a17]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  title="Drag to reorder"
                  aria-hidden="true"
                  className="text-[#96968e] dark:text-[#6f6f68] cursor-grab active:cursor-grabbing shrink-0"
                >
                  <GripVertical className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-xs font-semibold text-[#6f6f68] dark:text-[#8d8d86] tabular-nums">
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
                        : 'text-[#6f6f68] hover:text-[#171717] hover:bg-[#efefeb] dark:text-[#8d8d86] dark:hover:text-[#f0f0ec] dark:hover:bg-[#232320]'
                    }`}
                  >
                    <Disc3 className="h-3 w-3" />
                    {isPlaying ? 'Now Spinning' : 'Set Spinning'}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Move track up"
                  disabled={idx === 0}
                  onClick={() => reorderTrack(idx, idx - 1)}
                  className="p-1 text-[#7c7c75] hover:text-[#171717] dark:hover:text-[#f0f0ec] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move track down"
                  disabled={idx === config.tracks.length - 1}
                  onClick={() => reorderTrack(idx, idx + 1)}
                  className="p-1 text-[#7c7c75] hover:text-[#171717] dark:hover:text-[#f0f0ec] disabled:opacity-30 cursor-pointer"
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
                  className="p-1 text-[#7c7c75] hover:text-rose-600 dark:hover:text-rose-400 disabled:opacity-30 cursor-pointer"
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

            <div className="flex items-center gap-1.5">
              <input
                type="url"
                value={track.url || ''}
                placeholder={`https://github.com/${config.username || 'user'}/${track.name || 'repo'}`}
                onChange={(e) => {
                  const val = e.target.value;
                  onChange((prev) => ({
                    ...prev,
                    tracks: prev.tracks.map((t, i) => (i === idx ? { ...t, url: val } : t)),
                  }));
                }}
                className={`${INPUT_CLASS} py-1.5 text-[11px] font-mono flex-1 min-w-0`}
              />
              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${track.name} link`}
                  title="Open link in new tab"
                  className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-md border border-[#d6d6d0] bg-white text-[#6b6b66] hover:text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors shrink-0"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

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
