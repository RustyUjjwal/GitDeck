import React from 'react';
import { MixtapeConfig, TemplateUiMeta } from '../../types/studio';
import { INPUT_CLASS, LABEL_CLASS } from './styles';

interface ActivityTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const ActivityTab: React.FC<ActivityTabProps> = ({ config, uiMeta, onChange }) => {
  const applyBarPreset = (pattern: 'steady' | 'ramp' | 'peaks') => {
    const next = Array.from({ length: 52 }, (_, i) => {
      if (pattern === 'steady') return Math.max(1, Math.round(4 + Math.sin(i * 0.45) * 3));
      if (pattern === 'ramp') return Math.round(((i + 2) / 52) * 10 + ((i * 7) % 3));
      return i % 5 === 0 ? 11 : i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 1;
    });
    onChange((prev) => ({ ...prev, weeklyBars: next }));
  };

  const maxVal = Math.max(1, ...config.weeklyBars);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={LABEL_CLASS} htmlFor="field-streak">
            {uiMeta.streakLabel}
          </label>
          <input
            id="field-streak"
            type="number"
            min={0}
            value={config.currentStreak}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                currentStreak: Math.max(0, parseInt(e.target.value, 10) || 0),
              }))
            }
            className={`${INPUT_CLASS} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="field-longest">
            {uiMeta.longestLabel}
          </label>
          <input
            id="field-longest"
            type="number"
            min={0}
            value={config.longestStreak}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                longestStreak: Math.max(0, parseInt(e.target.value, 10) || 0),
              }))
            }
            className={`${INPUT_CLASS} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="field-total">
            {uiMeta.totalLabel}
          </label>
          <input
            id="field-total"
            type="number"
            min={0}
            value={config.totalContributions}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                totalContributions: Math.max(0, parseInt(e.target.value, 10) || 0),
              }))
            }
            className={`${INPUT_CLASS} font-mono tabular-nums`}
          />
        </div>
      </div>

      {uiMeta.showWeeklyCurve && (
        <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {uiMeta.curveLabel}
            </span>
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => applyBarPreset('ramp')}
                className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
              >
                Rising
              </button>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <button
                type="button"
                onClick={() => applyBarPreset('steady')}
                className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
              >
                Steady
              </button>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <button
                type="button"
                onClick={() => applyBarPreset('peaks')}
                className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
              >
                Spikes
              </button>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Click any week bar below to cycle its intensity, or sync your GitHub username above to
            pull your real 52-week calendar.
          </p>

          <div className="flex items-end gap-[2px] h-24 sm:h-20 rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#11151d] p-2">
            {config.weeklyBars.map((val, i) => {
              const pct = Math.max(8, Math.round((val / maxVal) * 100));
              return (
                <button
                  key={i}
                  type="button"
                  title={`Week ${i + 1}: ${val}`}
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      weeklyBars: prev.weeklyBars.map((v, idx) =>
                        idx === i ? (v >= 10 ? 0 : v + 3) : v
                      ),
                    }))
                  }
                  className="flex-1 h-full flex items-end group cursor-pointer"
                >
                  <span
                    style={{ height: `${pct}%` }}
                    className="w-full rounded-t-[1px] bg-sky-500/80 dark:bg-sky-400/75 group-hover:bg-amber-500 dark:group-hover:bg-amber-400 transition-colors"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
