import React from 'react';
import { Contrast } from 'lucide-react';
import { getAdaptiveThemePair } from '../../../config/adaptiveTheme';
import { MixtapeConfig } from '../../../types/studio';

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

  return (
    <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <Contrast className="h-3.5 w-3.5 text-sky-400" />
          Adaptive Light &amp; Dark
        </span>
        <span className="font-mono text-[10px] text-slate-500">
          {config.adaptiveColorScheme ? '<picture> ON' : 'Single palette'}
        </span>
      </div>

      <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
        <span className="text-xs text-slate-200">Auto-switch for GitHub Dark &amp; Light</span>
        <input
          type="checkbox"
          checked={Boolean(config.adaptiveColorScheme)}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, adaptiveColorScheme: e.target.checked }))
          }
          className={`h-4 w-4 ${checkboxAccent} rounded cursor-pointer`}
        />
      </label>

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-800 bg-[#11151d]/70 p-2 text-[11px]">
        <div className="min-w-0">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Dark GitHub
          </span>
          <span className="block truncate font-medium text-slate-200">
            {adaptivePair.darkLabel}
          </span>
        </div>
        <div className="min-w-0 border-l border-slate-800/80 pl-2">
          <span className="block text-[10px] uppercase tracking-wider text-slate-500">
            Light GitHub
          </span>
          <span className="block truncate font-medium text-slate-200">
            {adaptivePair.lightLabel}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        {config.adaptiveColorScheme
          ? 'Exports both dark/ and light/ SVG bundles using prefers-color-scheme tags. Switch Dark/Light above the canvas to preview each pair.'
          : 'Enable to automatically match each visitor’s GitHub appearance in Markdown, ZIP bundles, and GitHub Actions.'}
      </p>
    </div>
  );
};
