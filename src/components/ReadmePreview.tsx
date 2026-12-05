import React, { useMemo } from 'react';
import { BookOpen, Check, Copy, Moon, Sun } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';
import { GeneratedHoloBundle } from '../lib/holoSvgGenerators';
import { GeneratedMetroBundle } from '../lib/metroSvgGenerators';
import { GeneratedSolarBundle } from '../lib/solarSvgGenerators';

interface ReadmePreviewProps {
  config: MixtapeConfig;
  mixtapeSvgs: GeneratedSvgBundle;
  holoSvgs: GeneratedHoloBundle;
  metroSvgs: GeneratedMetroBundle;
  solarSvgs: GeneratedSolarBundle;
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
  mixtapeSvgs,
  holoSvgs,
  metroSvgs,
  solarSvgs,
  githubBackdrop,
  onToggleBackdrop,
  onCopyMarkdown,
  copiedMarkdown,
  onSwitchToCode,
}) => {
  const mixtapeUris = useMemo(
    () => ({
      hero: toSvgDataUri(mixtapeSvgs['cassette-hero.svg']),
      liner: toSvgDataUri(mixtapeSvgs['liner-notes.svg']),
      tracks: toSvgDataUri(mixtapeSvgs['tracks.svg']),
      spine: toSvgDataUri(mixtapeSvgs['spine.svg']),
      genres: toSvgDataUri(mixtapeSvgs['genres.svg']),
      equalizer: toSvgDataUri(mixtapeSvgs['equalizer.svg']),
    }),
    [mixtapeSvgs]
  );

  const holoUris = useMemo(
    () => ({
      hero: toSvgDataUri(holoSvgs['holo-hero.svg']),
      profile: toSvgDataUri(holoSvgs['holo-profile.svg']),
      cards: toSvgDataUri(holoSvgs['holo-cards.svg']),
      powers: toSvgDataUri(holoSvgs['holo-powers.svg']),
      season: toSvgDataUri(holoSvgs['holo-season.svg']),
    }),
    [holoSvgs]
  );

  const metroUris = useMemo(
    () => ({
      hero: toSvgDataUri(metroSvgs['metro-hero.svg']),
      interchange: toSvgDataUri(metroSvgs['metro-interchange.svg']),
      stations: toSvgDataUri(metroSvgs['metro-stations.svg']),
      lines: toSvgDataUri(metroSvgs['metro-lines.svg']),
      timetable: toSvgDataUri(metroSvgs['metro-timetable.svg']),
    }),
    [metroSvgs]
  );

  const solarUris = useMemo(
    () => ({
      hero: toSvgDataUri(solarSvgs['solar-hero.svg']),
      sun: toSvgDataUri(solarSvgs['solar-sun.svg']),
      moons: toSvgDataUri(solarSvgs['solar-moons.svg']),
      planets: toSvgDataUri(solarSvgs['solar-planets.svg']),
      orbitLog: toSvgDataUri(solarSvgs['solar-orbit-log.svg']),
    }),
    [solarSvgs]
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
        {/* GitHub File Bar */}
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

        {/* Rendered README Canvas */}
        <div className="p-5 sm:p-7 space-y-4">
          {config.templateId === 'solar' && (
            <>
              <img
                src={solarUris.hero}
                alt={`${config.displayName} Solar System`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p
                className={`text-xs pt-0.5 pb-1 ${
                  isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
                }`}
              >
                I am the sun; my languages are the planets and my projects their moons.
              </p>
              <img
                src={solarUris.sun}
                alt={`${config.displayName} — The Sun`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={solarUris.moons}
                alt="Solar System Moons"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={solarUris.planets}
                alt="Solar System Planets"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={solarUris.orbitLog}
                alt="Solar System Orbit Log"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'metro' && (
            <>
              <img
                src={metroUris.hero}
                alt={`${config.displayName} Commit Metro Map`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p
                className={`text-xs pt-0.5 pb-1 ${
                  isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
                }`}
              >
                Every line is a language I write; every stop is one of my projects.
              </p>
              <img
                src={metroUris.interchange}
                alt={`${config.displayName} Interchange`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={metroUris.stations}
                alt="Commit Metro Stations"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={metroUris.lines}
                alt="Commit Metro Lines"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={metroUris.timetable}
                alt="Commit Metro Timetable"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'holo' && (
            <>
              <img
                src={holoUris.hero}
                alt={`${config.displayName} Holo Collector Card`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={holoUris.profile}
                alt={`${config.displayName} Collector Profile`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={holoUris.cards}
                alt="Collector Repository Cards"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={holoUris.powers}
                alt="Powers Language Breakdown"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={holoUris.season}
                alt="Season 26 Weeks Activity"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'mixtape' && (
            <>
              <img
                src={mixtapeUris.hero}
                alt={`${config.displayName} Mixtape Cassette`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={mixtapeUris.liner}
                alt={`${config.displayName} Liner Notes`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={mixtapeUris.tracks}
                alt="Side B — The Tracks"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              {config.showSpine && (
                <img
                  src={mixtapeUris.spine}
                  alt="Tracklist Spine"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              )}
              <img
                src={mixtapeUris.genres}
                alt="Genres Language Breakdown"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={mixtapeUris.equalizer}
                alt="Equalizer 26 Weeks Activity"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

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
            {config.templateId !== 'metro' && (
              <p className="text-[11px] opacity-80">
                {config.templateId === 'solar'
                  ? 'Solar System · planets are languages, moons are repos'
                  : config.templateId === 'holo'
                  ? "Holo Card · collector's edition"
                  : 'Mixtape · tracks are my repos, plays are stars'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
