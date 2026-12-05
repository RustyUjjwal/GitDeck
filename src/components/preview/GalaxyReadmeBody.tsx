import React from 'react';
import { MixtapeConfig } from '../../types/studio';

interface GalaxyReadmeBodyProps {
  config: MixtapeConfig;
  uris: Record<string, string>;
  isDark: boolean;
}

export const GalaxyReadmeBody: React.FC<GalaxyReadmeBodyProps> = ({
  config,
  uris,
  isDark,
}) => {
  const sectionHeadingClass = `text-xl font-bold tracking-tight pb-2 pt-3 border-b ${
    isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
  }`;

  return (
    <>
      <div className="space-y-3 pb-1">
        <h1
          className={`text-center text-3xl font-extrabold tracking-tight pb-3 border-b ${
            isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
          }`}
        >
          {config.displayName}
        </h1>
        <p className={`text-center text-sm ${isDark ? 'text-[#c9d1d9]' : 'text-[#57606a]'}`}>
          {config.bio}
        </p>
      </div>

      <img
        src={uris['galaxy-hero.svg']}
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

      <h2 className={sectionHeadingClass}>Brightest stars</h2>
      <img
        src={uris['galaxy-projects.svg']}
        alt="Brightest Stars — Projects List"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />

      <h2 className={sectionHeadingClass}>Elements</h2>
      <img
        src={uris['galaxy-elements.svg']}
        alt="Elements — Language Stack"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />

      <h2 className={sectionHeadingClass}>Transmission</h2>
      <img
        src={uris['galaxy-transmission.svg']}
        alt="Transmission"
        referrerPolicy="no-referrer"
        className="w-full h-auto block"
      />
    </>
  );
};
