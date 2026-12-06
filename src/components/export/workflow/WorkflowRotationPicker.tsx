import React from 'react';
import { RefreshCw } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../../config/templates';
import { ReadmeTemplateId } from '../../../types/studio';
import { StudioSwitch } from '../../ui/StudioSwitch';

const ALL_TEMPLATES = Object.values(TEMPLATE_REGISTRY);

interface WorkflowRotationPickerProps {
  enabled: boolean;
  rotationPool: ReadmeTemplateId[];
  onToggleEnabled: (enabled: boolean) => void;
  onToggleTheme: (templateId: ReadmeTemplateId) => void;
}

export const WorkflowRotationPicker: React.FC<WorkflowRotationPickerProps> = ({
  enabled,
  rotationPool,
  onToggleEnabled,
  onToggleTheme,
}) => {
  return (
    <div className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <RefreshCw className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          <span>Theme Auto-Rotation</span>
        </div>
        <label className="inline-flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-200 cursor-pointer select-none">
          <StudioSwitch
            size="sm"
            checked={enabled}
            onChange={onToggleEnabled}
          />
          <span>Cycle themes automatically on each scheduled run</span>
        </label>
      </div>

      {enabled && (
        <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#11151d]/80 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-300">
              Select 2 or more themes in the order you want GitHub Actions to cycle through them:
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {rotationPool.length} selected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {ALL_TEMPLATES.map((tpl) => {
              const orderIndex = rotationPool.indexOf(tpl.id);
              const selected = orderIndex >= 0;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onToggleTheme(tpl.id)}
                  className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                    selected
                      ? 'border-sky-500 bg-sky-50 text-sky-900 font-medium dark:border-sky-500/80 dark:bg-sky-500/15 dark:text-sky-100'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  <span className="truncate">{tpl.label}</span>
                  {selected && (
                    <span className="font-mono text-[10px] text-sky-600 dark:text-sky-300 shrink-0">
                      #{orderIndex + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {rotationPool.length < 2 ? (
            <p className="text-xs text-amber-700 dark:text-amber-300">
              Pick at least 2 themes to activate rotation (otherwise your current theme stays fixed).
            </p>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rotation sequence:{' '}
              <span className="text-slate-800 dark:text-slate-200">
                {rotationPool
                  .map((id) => TEMPLATE_REGISTRY[id]?.label || id)
                  .join(' → ')}
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
