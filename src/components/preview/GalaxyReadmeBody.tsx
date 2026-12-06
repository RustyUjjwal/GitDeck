import React from 'react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig } from '../../types/studio';
import { InteractivePreviewCard, PreviewCardActions } from './InteractivePreviewCard';

interface GalaxyReadmeBodyProps {
  config: MixtapeConfig;
  uris: Record<string, string>;
  orderedFilenames: string[];
  isDark: boolean;
  actions: PreviewCardActions;
}

export const GalaxyReadmeBody: React.FC<GalaxyReadmeBodyProps> = ({
  config,
  uris,
  orderedFilenames,
  isDark,
  actions,
}) => {
  const sectionHeadingClass = `text-xl font-bold tracking-tight pb-2 pt-3 border-b ${
    isDark ? 'text-[#f0f6fc] border-[#21262d]' : 'text-[#1f2328] border-[#d0d7de]'
  }`;
  const svgMeta = TEMPLATE_REGISTRY.galaxy.svgMeta;

  const statsParagraph = (
    <p
      key="galaxy-stats-line"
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
  );

  const visibleFilenames = orderedFilenames.filter((f) => Boolean(uris[f]));
  let renderedStats = false;
  const blocks: React.ReactNode[] = [];

  for (let idx = 0; idx < orderedFilenames.length; idx++) {
    const file = orderedFilenames[idx];
    const visibleIdx = visibleFilenames.indexOf(file);
    const canMoveUp = visibleIdx > 0;
    const canMoveDown = visibleIdx >= 0 && visibleIdx < visibleFilenames.length - 1;
    const title = svgMeta[file]?.title || file;

    if (file === 'galaxy-hero.svg') {
      if (uris[file]) {
        blocks.push(
          <InteractivePreviewCard
            key={file}
            filename={file}
            src={uris[file]}
            alt={`${config.displayName} Repo Galaxy`}
            title={title}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
            actions={actions}
          />
        );
      }
      blocks.push(statsParagraph);
      renderedStats = true;
    } else if (file === 'galaxy-projects.svg' && uris[file]) {
      blocks.push(
        <React.Fragment key={file}>
          <h2 className={sectionHeadingClass}>Brightest stars</h2>
          <InteractivePreviewCard
            filename={file}
            src={uris[file]}
            alt="Brightest Stars — Projects List"
            title={title}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
            actions={actions}
          />
        </React.Fragment>
      );
    } else if (file === 'galaxy-elements.svg' && uris[file]) {
      blocks.push(
        <React.Fragment key={file}>
          <h2 className={sectionHeadingClass}>Elements</h2>
          <InteractivePreviewCard
            filename={file}
            src={uris[file]}
            alt="Elements — Language Stack"
            title={title}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
            actions={actions}
          />
        </React.Fragment>
      );
    } else if (file === 'galaxy-transmission.svg' && uris[file]) {
      blocks.push(
        <React.Fragment key={file}>
          <h2 className={sectionHeadingClass}>Transmission</h2>
          <InteractivePreviewCard
            filename={file}
            src={uris[file]}
            alt="Transmission"
            title={title}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
            actions={actions}
          />
        </React.Fragment>
      );
    }
  }

  if (!renderedStats) {
    blocks.push(statsParagraph);
  }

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
      {blocks}
    </>
  );
};
