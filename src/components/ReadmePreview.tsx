import React, { useMemo } from 'react';
import { BookOpen, Check, Copy, Moon, Sun } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';
import { GeneratedHoloBundle } from '../lib/holoSvgGenerators';
import { GeneratedMetroBundle } from '../lib/metroSvgGenerators';
import { GeneratedSolarBundle } from '../lib/solarSvgGenerators';
import { GeneratedGalaxyBundle } from '../lib/galaxySvgGenerators';
import { GeneratedPixelBundle } from '../lib/pixelSvgGenerators';
import { GeneratedSignalBundle } from '../lib/signalSvgGenerators';
import { GeneratedCircuitBundle } from '../lib/circuitSvgGenerators';
import { GeneratedLinkButtonsBundle } from '../lib/linkButtonSvgGenerator';

interface ReadmePreviewProps {
  config: MixtapeConfig;
  mixtapeSvgs: GeneratedSvgBundle;
  holoSvgs: GeneratedHoloBundle;
  metroSvgs: GeneratedMetroBundle;
  solarSvgs: GeneratedSolarBundle;
  galaxySvgs: GeneratedGalaxyBundle;
  pixelSvgs: GeneratedPixelBundle;
  signalSvgs: GeneratedSignalBundle;
  circuitSvgs: GeneratedCircuitBundle;
  linkButtons: GeneratedLinkButtonsBundle;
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
  galaxySvgs,
  pixelSvgs,
  signalSvgs,
  circuitSvgs,
  linkButtons,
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

  const linkButtonUris = useMemo(
    () => ({
      github: toSvgDataUri(linkButtons['link-github.svg']),
      website: toSvgDataUri(linkButtons['link-website.svg']),
    }),
    [linkButtons]
  );

  const galaxyUris = useMemo(
    () => ({
      hero: toSvgDataUri(galaxySvgs['galaxy-hero.svg']),
      projects: toSvgDataUri(galaxySvgs['galaxy-projects.svg']),
      elements: toSvgDataUri(galaxySvgs['galaxy-elements.svg']),
      transmission: toSvgDataUri(galaxySvgs['galaxy-transmission.svg']),
    }),
    [galaxySvgs]
  );

  const pixelUris = useMemo(
    () => ({
      hero: toSvgDataUri(pixelSvgs['pixel-hero.svg']),
      about: toSvgDataUri(pixelSvgs['pixel-about.svg']),
      stats: toSvgDataUri(pixelSvgs['pixel-stats.svg']),
      projects: toSvgDataUri(pixelSvgs['pixel-projects.svg']),
      activity: toSvgDataUri(pixelSvgs['pixel-activity.svg']),
    }),
    [pixelSvgs]
  );

  const signalUris = useMemo(
    () => ({
      hero: toSvgDataUri(signalSvgs['signal-hero.svg']),
      focus: toSvgDataUri(signalSvgs['signal-focus.svg']),
      spectrum: toSvgDataUri(signalSvgs['signal-spectrum.svg']),
      constellation: toSvgDataUri(signalSvgs['signal-constellation.svg']),
      sequence: toSvgDataUri(signalSvgs['signal-sequence.svg']),
      momentum: toSvgDataUri(signalSvgs['signal-momentum.svg']),
      energy: toSvgDataUri(signalSvgs['signal-energy.svg']),
      channel: toSvgDataUri(signalSvgs['signal-channel.svg']),
    }),
    [signalSvgs]
  );

  const circuitUris = useMemo(
    () => ({
      hero: toSvgDataUri(circuitSvgs['circuit-hero.svg']),
      core: toSvgDataUri(circuitSvgs['circuit-core.svg']),
      modules: toSvgDataUri(circuitSvgs['circuit-modules.svg']),
      bus: toSvgDataUri(circuitSvgs['circuit-bus.svg']),
      pulse: toSvgDataUri(circuitSvgs['circuit-pulse.svg']),
    }),
    [circuitSvgs]
  );

  const signalActiveDays = useMemo(
    () =>
      Math.min(
        365,
        Math.max(
          config.currentStreak,
          config.weeklyBars.reduce(
            (acc, w) => acc + Math.min(7, w > 0 ? Math.max(1, Math.round(w / 2)) : 0),
            0
          )
        )
      ),
    [config.currentStreak, config.weeklyBars]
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
          {config.templateId === 'circuit' && (
            <>
              <img
                src={circuitUris.hero}
                alt={`${config.displayName} Cyber Circuit Workstation`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p
                className={`text-xs pt-0.5 pb-1 ${
                  isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
                }`}
              >
                Animated isometric PCB traces route signal to the core workstation — modules are
                repositories, channels are languages.
              </p>
              <img
                src={circuitUris.core}
                alt={`${config.displayName} Processor Core`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={circuitUris.modules}
                alt="Mounted Modules — Featured Repositories"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={circuitUris.bus}
                alt="Signal Bus — Languages"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={circuitUris.pulse}
                alt="Clock Signal — 26 Weeks Activity"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'signal' && (
            <>
              <p
                className={`text-center text-[11px] font-medium tracking-[0.14em] uppercase ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
              >
                LIVING IDENTITY · {(config.username.trim() || 'username').toUpperCase()} · LIVE
              </p>

              <img
                src={signalUris.hero}
                alt={`${config.displayName} Living Identity`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <div className="space-y-2.5 text-center pt-1">
                {(config.role.trim() || config.location.trim()) && (
                  <p className={`text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#24292f]'}`}>
                    {config.role.trim() && (
                      <strong className={isDark ? 'text-white font-semibold' : 'text-[#1f2328] font-semibold'}>
                        {config.role.trim()}
                      </strong>
                    )}
                    {config.role.trim() && config.location.trim() && ' · '}
                    {config.location.trim()}
                  </p>
                )}
                <p className={`text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
                  {config.bio}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <a
                    href={`https://github.com/${config.username || 'username'}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
                  >
                    <img
                      src={linkButtonUris.github}
                      alt="GitHub"
                      referrerPolicy="no-referrer"
                      className="h-9 w-auto block"
                    />
                  </a>
                  {config.website.trim() && (
                    <a
                      href={config.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
                    >
                      <img
                        src={linkButtonUris.website}
                        alt="Website"
                        referrerPolicy="no-referrer"
                        className="h-9 w-auto block"
                      />
                    </a>
                  )}
                </div>
              </div>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Identity, with signal
              </h2>

              <div
                className={`grid grid-cols-1 sm:grid-cols-12 border ${
                  isDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                }`}
              >
                <div
                  className={`sm:col-span-7 p-4 space-y-3 text-sm border-b sm:border-b-0 sm:border-r ${
                    isDark ? 'border-[#30363d] text-[#e6edf3]' : 'border-[#d0d7de] text-[#1f2328]'
                  }`}
                >
                  <p className="leading-relaxed">{config.bio}</p>
                  <p className="leading-relaxed">
                    <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>Focus:</strong>{' '}
                    {config.genres.slice(0, 3).map((g, i) => (
                      <React.Fragment key={`${g.name}-${i}`}>
                        {i > 0 && ' · '}
                        <code
                          className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                            isDark ? 'bg-[#161b22] text-[#e6edf3]' : 'bg-[#f6f8fa] text-[#1f2328]'
                          }`}
                        >
                          {g.name}
                        </code>
                      </React.Fragment>
                    ))}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-[#8b949e]' : 'text-[#57606a]'}`}>
                    Thoughtful collaboration, ambitious products, and useful open source.
                  </p>
                </div>
                <div className="sm:col-span-5 p-4 space-y-3 text-sm">
                  <div>
                    <code
                      className={`inline-block rounded px-2 py-0.5 font-mono text-xs tracking-wider ${
                        isDark ? 'bg-[#21262d] text-[#e6edf3]' : 'bg-[#eaeef2] text-[#1f2328]'
                      }`}
                    >
                      LIVE SIGNAL
                    </code>
                  </div>
                  <div className={`space-y-1 text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#24292f]'}`}>
                    <div>
                      <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                        {config.repoCount.toLocaleString()}
                      </strong>{' '}
                      repos
                    </div>
                    <div>
                      <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                        {config.totalStars.toLocaleString()}
                      </strong>{' '}
                      stars
                    </div>
                    <div>
                      <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                        {config.totalContributions.toLocaleString()}
                      </strong>{' '}
                      contributions
                    </div>
                    <div>
                      <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                        {config.followers.toLocaleString()}
                      </strong>{' '}
                      followers
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                What moves the work
              </h2>
              <img
                src={signalUris.focus}
                alt="Current Focus — Ideas taking shape"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
                Positioning is useful when the proof is close behind it.
              </p>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                The tools behind the signal
              </h2>
              <img
                src={signalUris.spectrum}
                alt="Technology Spectrum"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
                {config.genres.map((g) => g.name).join(' · ')} · chosen for the work, not the trend
              </p>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Built, shipped, shared
              </h2>
              <img
                src={signalUris.constellation}
                alt="Project Constellation"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={signalUris.sequence}
                alt="Project Launch Sequence"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border ${
                  isDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                }`}
              >
                {config.tracks.slice(0, 4).map((track, idx) => (
                  <div
                    key={track.id}
                    className={`p-3.5 flex flex-col justify-between gap-3 ${
                      idx > 0
                        ? isDark
                          ? 'border-t sm:border-t-0 sm:border-l border-[#30363d]'
                          : 'border-t sm:border-t-0 sm:border-l border-[#d0d7de]'
                        : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <a
                        href={track.url || `https://github.com/${config.username}/${track.name}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-[#58a6ff] hover:underline"
                      >
                        {track.name}
                      </a>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-[#c9d1d9]' : 'text-[#24292f]'}`}>
                        {track.description}
                      </p>
                    </div>
                    <p className={`text-[11px] ${isDark ? 'text-[#8b949e]' : 'text-[#57606a]'}`}>
                      {track.language} · <span className="text-amber-400">★</span>{' '}
                      {track.stars.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Momentum, made visible
              </h2>
              <img
                src={signalUris.momentum}
                alt="Profile Signal — Momentum"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <h2
                className={`text-2xl font-bold tracking-tight pb-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                The trail behind the work
              </h2>
              <img
                src={signalUris.energy}
                alt="Contribution Energy"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
                {config.currentStreak} day current streak · {signalActiveDays} active days
              </p>

              <div
                className={`flex items-center justify-center gap-2 py-2 select-none ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                }`}
                aria-hidden="true"
              >
                <span className="text-[11px]">✦</span>
                <span
                  className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`}
                />
                <span className="text-[11px]">✦</span>
              </div>

              <div className="space-y-3 pt-1">
                <p
                  className={`text-center text-[11px] font-medium tracking-[0.14em] uppercase ${
                    isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                  }`}
                >
                  KEEP THE SIGNAL MOVING
                </p>
                <h2
                  className={`text-center text-2xl sm:text-3xl font-bold tracking-tight pb-2 border-b ${
                    isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                  }`}
                >
                  Make something worth noticing
                </h2>
                <p className={`text-center text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
                  I like working with people who care about craft, context, and shipping the useful
                  version.
                </p>
              </div>

              <img
                src={signalUris.channel}
                alt="Open Channel — Build the next chapter"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'pixel' && (
            <>
              <img
                src={pixelUris.hero}
                alt={`${config.displayName} Pixel Studio`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <p
                className={`text-xs pt-0.5 pb-1 ${
                  isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
                }`}
              >
                The window shows the weather in {config.location.trim() || 'my city'} right now.
                The monitor scrolls my latest commits; the shelf holds a book for each language I
                write.
              </p>
              <img
                src={pixelUris.about}
                alt={`About ${config.displayName}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={pixelUris.stats}
                alt="Developer Stats"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={pixelUris.projects}
                alt="Pixel Studio Projects"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
              <img
                src={pixelUris.activity}
                alt="Pixel Studio Activity"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

          {config.templateId === 'galaxy' && (
            <>
              <div className="space-y-3 pb-1">
                <h1
                  className={`text-center text-3xl font-extrabold tracking-tight pb-3 border-b ${
                    isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                  }`}
                >
                  {config.displayName}
                </h1>
                <p
                  className={`text-center text-sm ${
                    isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
                  }`}
                >
                  {config.bio}
                </p>
              </div>

              <img
                src={galaxyUris.hero}
                alt={`${config.displayName} Repo Galaxy`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <p
                className={`text-center text-sm leading-relaxed pt-1 pb-2 ${
                  isDark ? 'text-[#c9d1d9]' : 'text-[#24292f]'
                }`}
              >
                <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                  {config.repoCount.toLocaleString()}
                </strong>{' '}
                public repositories,{' '}
                <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                  {config.totalStars.toLocaleString()}
                </strong>{' '}
                stars,{' '}
                <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                  {config.totalContributions.toLocaleString()}
                </strong>{' '}
                contributions in the last year, a longest streak of{' '}
                <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                  {config.longestStreak}
                </strong>{' '}
                days and{' '}
                <strong className={isDark ? 'text-white' : 'text-[#1f2328]'}>
                  {config.followers.toLocaleString()}
                </strong>{' '}
                followers.
              </p>

              <h2
                className={`text-xl font-bold tracking-tight pb-2 pt-2 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Brightest stars
              </h2>
              <img
                src={galaxyUris.projects}
                alt="Brightest Stars — Projects List"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <h2
                className={`text-xl font-bold tracking-tight pb-2 pt-3 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Elements
              </h2>
              <img
                src={galaxyUris.elements}
                alt="Elements — Language Stack"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />

              <h2
                className={`text-xl font-bold tracking-tight pb-2 pt-3 border-b ${
                  isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
                }`}
              >
                Transmission
              </h2>
              <img
                src={galaxyUris.transmission}
                alt="Transmission"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </>
          )}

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
            className={`pt-4 pb-1 text-xs space-y-2.5 text-center ${
              isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`https://github.com/${config.username || 'username'}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
              >
                <img
                  src={linkButtonUris.github}
                  alt="GitHub"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto block"
                />
              </a>
              {config.website.trim() && (
                <a
                  href={config.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
                >
                  <img
                    src={linkButtonUris.website}
                    alt="Website"
                    referrerPolicy="no-referrer"
                    className="h-9 w-auto block"
                  />
                </a>
              )}
            </div>
            {config.templateId !== 'metro' && (
              <p className="text-[11px] opacity-80">
                {config.templateId === 'circuit'
                  ? 'Cyber Circuit · animated PCB developer profile'
                  : config.templateId === 'signal'
                  ? `${config.displayName} · Living Identity`
                  : config.templateId === 'pixel'
                  ? 'Pixel Studio'
                  : config.templateId === 'galaxy'
                  ? `${config.displayName} · Repo galaxy`
                  : config.templateId === 'solar'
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
