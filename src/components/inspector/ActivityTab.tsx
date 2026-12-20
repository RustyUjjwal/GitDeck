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
        <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
              {uiMeta.curveLabel}
            </span>
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => applyBarPreset('ramp')}
                className="text-[#171717] underline-offset-4 hover:underline dark:text-[#d6d6ce] dark:hover:text-white cursor-pointer"
              >
                Rising
              </button>
              <span className="text-[#c8c8c0] dark:text-[#45453e]">·</span>
              <button
                type="button"
                onClick={() => applyBarPreset('steady')}
                className="text-[#171717] underline-offset-4 hover:underline dark:text-[#d6d6ce] dark:hover:text-white cursor-pointer"
              >
                Steady
              </button>
              <span className="text-[#c8c8c0] dark:text-[#45453e]">·</span>
              <button
                type="button"
                onClick={() => applyBarPreset('peaks')}
                className="text-[#171717] underline-offset-4 hover:underline dark:text-[#d6d6ce] dark:hover:text-white cursor-pointer"
              >
                Spikes
              </button>
            </div>
          </div>

          <p className="text-[11px] text-[#6b6b66] dark:text-[#8c8c85]">
            Click any week bar below to cycle its intensity, or sync your GitHub username above to
            pull your real 52-week calendar.
          </p>

          <div className="flex items-end gap-[2px] h-24 sm:h-20 rounded-md border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#1a1a17] p-2">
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
                    className="w-full rounded-t-[1px] bg-[#171717]/75 dark:bg-[#f0f0ec]/70 group-hover:bg-amber-600 dark:group-hover:bg-amber-400 transition-colors"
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
