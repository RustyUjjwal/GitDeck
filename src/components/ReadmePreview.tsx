import React, { useMemo } from 'react';
import { BookOpen, Check, Copy, Moon, Sun } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';

interface ReadmePreviewProps {
  config: MixtapeConfig;
  svgs: GeneratedSvgBundle;
  githubBackdrop: 'dark' | 'light';
  onToggleBackdrop: (mode: 'dark' | 'light') => void;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
  onSwitchToCode: () => void;
}

function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const ReadmePreview: React.FC<ReadmePreviewProps> = ({
  config,
  svgs,
  githubBackdrop,
  onToggleBackdrop,
  onCopyMarkdown,
  copiedMarkdown,
  onSwitchToCode,
}) => {
  const uris = useMemo(
    () => ({
      hero: toSvgDataUri(svgs['cassette-hero.svg']),
      liner: toSvgDataUri(svgs['liner-notes.svg']),
      tracks: toSvgDataUri(svgs['tracks.svg']),
      spine: toSvgDataUri(svgs['spine.svg']),
      genres: toSvgDataUri(svgs['genres.svg']),
      equalizer: toSvgDataUri(svgs['equalizer.svg']),
    }),
    [svgs]
  );

  const isDark = githubBackdrop === 'dark';

  return (
    <div className="w-full max-w-[920px] mx-auto">
      {/* Authentic GitHub Repository README Frame */}
      <div
        className={`rounded-xl border overflow-hidden transition-colors ${
          isDark
            ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
            : 'bg-white border-[#d0d7de] text-[#1f2328]'
        }`}
      >
        {/* GitHub File Bar matching the video header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b text-xs ${
            isDark
              ? 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
              : 'bg-[#f6f8fa] border-[#d0d7de] text-[#656d76]'
          }`}
        >
          <div className="flex items-center gap-2 font-mono">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span className={isDark ? 'text-[#e6edf3] font-semibold' : 'text-[#1f2328] font-semibold'}>
              {config.username || 'username'}
            </span>
            <span>/</span>
            <span className={isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>README.md</span>
          </div>

          <div className="flex items-center gap-2">
            {/* GitHub Preview / Code Segmented Toggle */}
            <div
              className={`flex items-center rounded-md p-0.5 border text-[11px] font-medium ${
                isDark
                  ? 'bg-[#0d1117] border-[#30363d]'
                  : 'bg-[#eaeef2] border-[#d0d7de]'
              }`}
            >
              <span
                className={`px-2.5 py-1 rounded-xs ${
                  isDark ? 'bg-[#21262d] text-[#e6edf3]' : 'bg-white text-[#1f2328] shadow-2xs'
                }`}
              >
                Preview
              </span>
              <button
                type="button"
                onClick={onSwitchToCode}
                className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer ${
                  isDark ? 'text-[#8b949e] hover:text-[#e6edf3]' : 'text-[#656d76] hover:text-[#1f2328]'
                }`}
              >
                Code
              </button>
            </div>

            {/* Dark / Light GitHub Surface Toggle */}
            <button
              type="button"
              onClick={() => onToggleBackdrop(isDark ? 'light' : 'dark')}
              title={`Switch to GitHub ${isDark ? 'Light' : 'Dark'} preview`}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
              {isDark ? 'Light' : 'Dark'}
            </button>

            {/* Quick Copy README.md */}
            <button
              type="button"
              onClick={onCopyMarkdown}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy MD
                </>
              )}
            </button>
          </div>
        </div>

        {/* Rendered README Canvas — Exact stack matching the video */}
        <div className="p-5 sm:p-7 space-y-4">
          {/* Card 1: Dark Cassette Deck & Tracklist */}
          <img
            src={uris.hero}
            alt={`${config.displayName} Mixtape Cassette`}
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-xl"
          />

          {/* Card 2: Vintage Cream Liner Notes */}
          <img
            src={uris.liner}
            alt={`${config.displayName} Liner Notes`}
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-lg"
          />

          {/* Card 3: Vintage Cream Side B — The Tracks */}
          <img
            src={uris.tracks}
            alt="Side B — The Tracks"
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-lg"
          />

          {/* Optional Dark Spine Ticker Strip */}
          {config.showSpine && (
            <img
              src={uris.spine}
              alt="Tracklist Spine"
              referrerPolicy="no-referrer"
              className="w-full h-auto block rounded-md"
            />
          )}

          {/* Card 4: Vintage Cream Genres */}
          <img
            src={uris.genres}
            alt="Genres Language Breakdown"
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-lg"
          />

          {/* Card 5: Vintage Cream Equalizer 52 Weeks */}
          <img
            src={uris.equalizer}
            alt="Equalizer 52 Weeks Activity"
            referrerPolicy="no-referrer"
            className="w-full h-auto block rounded-lg"
          />

          {/* Exact README Markdown Footer */}
          <div
            className={`pt-4 pb-1 text-xs space-y-1.5 ${
              isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
            }`}
          >
            <div className="flex items-center gap-2 font-medium">
              <a
                href={`https://github.com/${config.username || 'username'}`}
                target="_blank"
                rel="noreferrer"
                className={isDark ? 'text-[#58a6ff] hover:underline' : 'text-[#0969da] hover:underline'}
              >
                GitHub
              </a>
              {config.website.trim() && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={config.website}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      isDark ? 'text-[#58a6ff] hover:underline' : 'text-[#0969da] hover:underline'
                    }
                  >
                    Website
                  </a>
                </>
              )}
            </div>
            <p className="text-[11px] opacity-80">
              Mixtape · tracks are my repos, plays are stars
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
