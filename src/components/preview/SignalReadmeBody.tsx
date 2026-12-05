import React, { useMemo } from 'react';
import { computeActiveDays } from '../../export/markdown';
import { MixtapeConfig } from '../../types/studio';
import { LinkButtonsRow } from './LinkButtonsRow';

interface SignalReadmeBodyProps {
  config: MixtapeConfig;
  uris: Record<string, string>;
  linkButtonUris: { github: string; website: string };
  isDark: boolean;
}

const StarRule: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div
    className={`flex items-center justify-center gap-2 py-2 select-none ${
      isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
    }`}
    aria-hidden="true"
  >
    <span className="text-[11px]">✦</span>
    <span className={`h-px w-48 sm:w-64 ${isDark ? 'bg-[#c9d1d9]/70' : 'bg-[#8c959f]/70'}`} />
    <span className="text-[11px]">✦</span>
  </div>
);

export const SignalReadmeBody: React.FC<SignalReadmeBodyProps> = ({
  config,
  uris,
  linkButtonUris,
  isDark,
}) => {
  const activeDays = useMemo(() => computeActiveDays(config), [config]);
  const headingClass = `text-2xl font-bold tracking-tight pb-2 border-b ${
    isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
  }`;

  return (
    <>
      <p
        className={`text-center text-[11px] font-medium tracking-[0.14em] uppercase ${
          isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'
        }`}
      >
        LIVING IDENTITY · {(config.username.trim() || 'username').toUpperCase()} · LIVE
      </p>

      <img
        src={uris['signal-hero.svg']}
        alt={`${config.displayName} Living Identity`}
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />

      <div className="space-y-2.5 text-center pt-1">
        {(config.role.trim() || config.location.trim()) && (
          <p className={`text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#24292f]'}`}>
            {config.role.trim() && (
              <strong
                className={isDark ? 'text-white font-semibold' : 'text-[#1f2328] font-semibold'}
              >
                {config.role.trim()}
              </strong>
            )}
            {config.role.trim() && config.location.trim() && ' · '}
            {config.location.trim()}
          </p>
        )}
        <p className={`text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>{config.bio}</p>
        <LinkButtonsRow
          username={config.username}
          website={config.website}
          githubUri={linkButtonUris.github}
          websiteUri={linkButtonUris.website}
          className="flex flex-wrap items-center justify-center gap-2.5 pt-1"
        />
      </div>

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>Identity, with signal</h2>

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

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>What moves the work</h2>
      <img
        src={uris['signal-focus.svg']}
        alt="Current Focus — Ideas taking shape"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
      <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
        Positioning is useful when the proof is close behind it.
      </p>

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>The tools behind the signal</h2>
      <img
        src={uris['signal-spectrum.svg']}
        alt="Technology Spectrum"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
      <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
        {config.genres.map((g) => g.name).join(' · ')} · chosen for the work, not the trend
      </p>

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>Built, shipped, shared</h2>
      <img
        src={uris['signal-constellation.svg']}
        alt="Project Constellation"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
      <img
        src={uris['signal-sequence.svg']}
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

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>Momentum, made visible</h2>
      <img
        src={uris['signal-momentum.svg']}
        alt="Profile Signal — Momentum"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />

      <StarRule isDark={isDark} />

      <h2 className={headingClass}>The trail behind the work</h2>
      <img
        src={uris['signal-energy.svg']}
        alt="Contribution Energy"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
      <p className={`text-center text-xs pt-0.5 ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
        {config.currentStreak} day current streak · {activeDays} active days
      </p>

      <StarRule isDark={isDark} />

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
          I like working with people who care about craft, context, and shipping the useful version.
        </p>
      </div>

      <img
        src={uris['signal-channel.svg']}
        alt="Open Channel — Build the next chapter"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
    </>
  );
};
