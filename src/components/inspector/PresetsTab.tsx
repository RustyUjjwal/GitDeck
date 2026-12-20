import React, { useState } from 'react';
import { formatSocialLinks, isCardVisible } from '../../config/defaults';
import { loadSnapshots, SavedSnapshot } from '../../config/snapshots';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';
import { BackupSection } from './BackupSection';
import { ResetConfirmButton } from './ResetConfirmButton';
import { SnapshotsSection } from './SnapshotsSection';

interface PresetsTabProps {
  config: MixtapeConfig;
  favoriteIds: ReadmeTemplateId[];
  onReplaceFavorites: (ids: ReadmeTemplateId[]) => void;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onResetDefault: () => void;
}

export const PresetsTab: React.FC<PresetsTabProps> = ({
  config,
  favoriteIds,
  onReplaceFavorites,
  onChange,
  onResetDefault,
}) => {
  const [snapshots, setSnapshots] = useState<SavedSnapshot[]>(loadSnapshots);

  const templateDef = TEMPLATE_REGISTRY[config.templateId];
  const totalCards = Object.keys(templateDef.svgMeta).length;
  const visibleCards = Object.keys(templateDef.svgMeta).filter((filename) =>
    isCardVisible(config, filename)
  ).length;
  const socialCount = formatSocialLinks(config).length;

  return (
    <div className="space-y-5">
      <SnapshotsSection
        config={config}
        snapshots={snapshots}
        onChangeSnapshots={setSnapshots}
        onLoadSnapshot={(loaded) => onChange(() => loaded)}
      />

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <BackupSection
          config={config}
          snapshots={snapshots}
          favoriteIds={favoriteIds}
          onRestoreConfig={(loaded) => onChange(() => loaded)}
          onUpdateSnapshots={setSnapshots}
          onReplaceFavorites={onReplaceFavorites}
        />
      </div>

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2">
        <span className="block text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          Current Snapshot
        </span>
        <dl className="divide-y divide-[#e2e2dd] dark:divide-[#2a2a26] text-xs">
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Active Theme</dt>
            <dd className="font-medium text-[#171717] dark:text-[#f0f0ec]">{templateDef.label}</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Visible Cards</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {visibleCards} / {totalCards}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Social Links</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {socialCount}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Repositories</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {config.tracks.length}
            </dd>
          </div>
        </dl>
      </div>

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <ResetConfirmButton onConfirm={onResetDefault} showIcon />
      </div>
    </div>
  );
};
