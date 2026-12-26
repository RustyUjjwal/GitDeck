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
    <div className="space-y-3 pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          <RefreshCw className="h-3.5 w-3.5 opacity-70" />
          <span>Theme Auto-Rotation</span>
        </div>
        <label className="inline-flex items-center gap-2.5 text-xs text-[#40403d] dark:text-[#c9c9c1] cursor-pointer select-none">
          <StudioSwitch
            size="sm"
            checked={enabled}
            onChange={onToggleEnabled}
          />
          <span>Cycle themes automatically on each scheduled run</span>
        </label>
      </div>

      {enabled && (
        <div className="rounded-md border border-[#e2e2dd] bg-[#fafaf8] dark:border-[#2a2a26] dark:bg-[#1a1a17] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#40403d] dark:text-[#c9c9c1]">
              Select 2 or more themes in the order you want GitHub Actions to cycle through them:
            </span>
            <span className="font-mono text-[11px] text-[#6b6b66] dark:text-[#8c8c85] tabular-nums">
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
                      ? 'border-[#171717] bg-[#efefeb] text-[#171717] font-medium dark:border-[#f0f0ec] dark:bg-[#2a2a25] dark:text-[#f0f0ec]'
                      : 'border-[#e2e2dd] bg-white text-[#6b6b66] hover:border-[#b9b9b1] hover:text-[#171717] dark:border-[#2e2e29] dark:bg-[#151513] dark:text-[#8c8c85] dark:hover:border-[#474740] dark:hover:text-[#f0f0ec]'
                  }`}
                >
                  <span className="truncate">{tpl.label}</span>
                  {selected && (
                    <span className="font-mono text-[10px] text-[#52524e] dark:text-[#a8a8a0] shrink-0 tabular-nums">
                      #{orderIndex + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {rotationPool.length < 2 ? (
            <p className="status-warning rounded-md border px-2.5 py-1.5 text-xs leading-snug">
              <strong className="font-semibold">Action needed:</strong> Pick at least 2 themes to
              activate rotation (otherwise your current theme stays fixed).
            </p>
          ) : (
            <p className="text-xs text-[#6b6b66] dark:text-[#8c8c85]">
              Rotation sequence:{' '}
              <span className="text-[#171717] dark:text-[#f0f0ec]">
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
