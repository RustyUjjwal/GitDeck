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
    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Contrast className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          Adaptive Light &amp; Dark
        </span>
        <span className="font-mono text-[10px] text-slate-500">
          {config.adaptiveColorScheme
            ? strategy === 'github-toggle'
              ? 'GitHub sync ON'
              : '<picture> ON'
            : 'Single palette'}
        </span>
      </div>

      <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
        <span className="text-xs text-slate-800 dark:text-slate-200">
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
                ? 'border-sky-500 bg-sky-50 text-sky-900 dark:bg-sky-500/15 dark:text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:text-slate-200'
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
                ? 'border-sky-500 bg-sky-50 text-sky-900 dark:bg-sky-500/15 dark:text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            OS &lt;picture&gt;
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#11151d]/70 p-2 text-[11px]">
        <div className="min-w-0">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Dark GitHub
          </span>
          <span className="block truncate font-medium text-slate-800 dark:text-slate-200">
            {adaptivePair.darkLabel}
          </span>
        </div>
        <div className="min-w-0 border-l border-slate-200 dark:border-slate-800/80 pl-2">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Light GitHub
          </span>
          <span className="block truncate font-medium text-slate-800 dark:text-slate-200">
            {adaptivePair.lightLabel}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {config.adaptiveColorScheme
          ? strategy === 'github-toggle'
            ? 'Keeps both cards and link buttons synced with GitHub’s appearance setting using #gh-dark-mode-only and #gh-light-mode-only.'
            : 'Uses HTML <picture> prefers-color-scheme on cards (follows OS theme) and GitHub mode fragments on clickable link buttons.'
          : 'Enable to automatically match each visitor’s GitHub appearance in Markdown, ZIP bundles, and GitHub Actions.'}
      </p>
    </div>
  );
};
