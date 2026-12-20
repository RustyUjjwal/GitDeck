import React from 'react';
import { Contrast } from 'lucide-react';
import { getAdaptiveThemePair } from '../../../config/adaptiveTheme';
import { AdaptiveColorStrategy, MixtapeConfig } from '../../../types/studio';
import { StudioSwitch } from '../../ui/StudioSwitch';

interface AdaptiveSchemeSectionProps {
  config: MixtapeConfig;
  checkboxAccent: string;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const AdaptiveSchemeSection: React.FC<AdaptiveSchemeSectionProps> = ({
  config,
  checkboxAccent,
  onChange,
}) => {
  const adaptivePair = getAdaptiveThemePair(config.templateId);
  const strategy: AdaptiveColorStrategy = config.adaptiveColorStrategy ?? 'github-toggle';

  return (
    <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          <Contrast className="h-3.5 w-3.5 opacity-70" />
          Adaptive Light &amp; Dark
        </span>
        <span className="font-mono text-[10px] text-[#6b6b66] dark:text-[#8c8c85]">
          {config.adaptiveColorScheme
            ? strategy === 'github-toggle'
              ? 'GitHub sync on'
              : '<picture> on'
            : 'Single palette'}
        </span>
      </div>

      <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
        <span className="text-xs text-[#171717] dark:text-[#e6e6e0]">
          Auto-switch for GitHub Dark &amp; Light
        </span>
        <StudioSwitch
          checked={Boolean(config.adaptiveColorScheme)}
          accentClass={checkboxAccent}
          onChange={(checked) =>
            onChange((prev) => ({ ...prev, adaptiveColorScheme: checked }))
          }
        />
      </label>

      {config.adaptiveColorScheme && (
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({ ...prev, adaptiveColorStrategy: 'github-toggle' }))
            }
            className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
              strategy === 'github-toggle'
                ? 'border-[#171717] bg-[#efefeb] text-[#171717] dark:border-[#f0f0ec] dark:bg-[#232320] dark:text-[#f0f0ec]'
                : 'border-[#e2e2dd] bg-white text-[#6b6b66] hover:text-[#171717] dark:border-[#2a2a26] dark:bg-[#1a1a17] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
            }`}
          >
            GitHub Theme
          </button>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({ ...prev, adaptiveColorStrategy: 'os-picture' }))
            }
            className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
              strategy === 'os-picture'
                ? 'border-[#171717] bg-[#efefeb] text-[#171717] dark:border-[#f0f0ec] dark:bg-[#232320] dark:text-[#f0f0ec]'
                : 'border-[#e2e2dd] bg-white text-[#6b6b66] hover:text-[#171717] dark:border-[#2a2a26] dark:bg-[#1a1a17] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
            }`}
          >
            OS &lt;picture&gt;
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-1.5 rounded-md border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#1a1a17] p-2.5 text-[11px]">
        <div className="min-w-0">
          <span className="block text-[10px] text-[#6b6b66] dark:text-[#8c8c85]">
            Dark GitHub
          </span>
          <span className="block truncate font-medium text-[#171717] dark:text-[#f0f0ec]">
            {adaptivePair.darkLabel}
          </span>
        </div>
        <div className="min-w-0 border-l border-[#e2e2dd] dark:border-[#2a2a26] pl-2.5">
          <span className="block text-[10px] text-[#6b6b66] dark:text-[#8c8c85]">
            Light GitHub
          </span>
          <span className="block truncate font-medium text-[#171717] dark:text-[#f0f0ec]">
            {adaptivePair.lightLabel}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
        {config.adaptiveColorScheme
          ? strategy === 'github-toggle'
            ? 'Keeps both cards and link buttons synced with GitHub’s appearance setting using #gh-dark-mode-only and #gh-light-mode-only.'
            : 'Uses HTML <picture> prefers-color-scheme on cards (follows OS theme) and GitHub mode fragments on clickable link buttons.'
          : 'Enable to automatically match each visitor’s GitHub appearance in Markdown, ZIP bundles, and GitHub Actions.'}
      </p>
    </div>
  );
};
