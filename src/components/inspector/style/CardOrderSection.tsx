import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getOrderedCardFilenames, isCardVisible } from '../../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../../config/templates';
import { MixtapeConfig } from '../../../types/studio';
import { StudioCheckbox } from '../../ui/StudioCheckbox';

interface CardOrderSectionProps {
  config: MixtapeConfig;
  checkboxAccent: string;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const CardOrderSection: React.FC<CardOrderSectionProps> = ({
  config,
  checkboxAccent,
  onChange,
}) => {
  const templateDef = TEMPLATE_REGISTRY[config.templateId];
  const defaultCardKeys = Object.keys(templateDef.svgMeta);
  const orderedCardKeys = getOrderedCardFilenames(config, defaultCardKeys);
  const hasHiddenCards = defaultCardKeys.some((filename) => !isCardVisible(config, filename));
  const hasCustomOrder = orderedCardKeys.some((filename, i) => filename !== defaultCardKeys[i]);

  const handleToggleCard = (filename: string, visible: boolean) => {
    onChange((prev) => {
      const nextHidden = { ...(prev.hiddenCards || {}) };
      if (visible) {
        delete nextHidden[filename];
      } else {
        nextHidden[filename] = true;
      }
      return {
        ...prev,
        hiddenCards: nextHidden,
        ...(prev.templateId === 'mixtape' && filename === 'spine.svg'
          ? { showSpine: visible }
          : {}),
      };
    });
  };

  const handleShowAllCards = () => {
    onChange((prev) => {
      const nextHidden = { ...(prev.hiddenCards || {}) };
      defaultCardKeys.forEach((filename) => {
        delete nextHidden[filename];
      });
      return {
        ...prev,
        hiddenCards: nextHidden,
        ...(prev.templateId === 'mixtape' ? { showSpine: true } : {}),
      };
    });
  };

  const handleMoveCard = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= orderedCardKeys.length) return;
    const nextOrder = [...orderedCardKeys];
    const [moved] = nextOrder.splice(index, 1);
    nextOrder.splice(target, 0, moved);
    onChange((prev) => ({
      ...prev,
      cardOrder: {
        ...(prev.cardOrder || {}),
        [prev.templateId]: nextOrder,
      },
    }));
  };

  const handleResetCardOrder = () => {
    onChange((prev) => {
      const nextCardOrder = { ...(prev.cardOrder || {}) };
      delete nextCardOrder[prev.templateId];
      return {
        ...prev,
        cardOrder: nextCardOrder,
      };
    });
  };

  return (
    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Card Order &amp; Visibility
        </span>
        <div className="flex items-center gap-2.5">
          {hasCustomOrder && (
            <button
              type="button"
              onClick={handleResetCardOrder}
              className="text-[11px] font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              Reset order
            </button>
          )}
          {hasHiddenCards && (
            <button
              type="button"
              onClick={handleShowAllCards}
              className="text-[11px] font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      <div className="space-y-1">
        {orderedCardKeys.map((filename, index) => {
          const meta = templateDef.svgMeta[filename];
          if (!meta) return null;
          const checked = isCardVisible(config, filename);
          return (
            <div
              key={filename}
              className="flex items-center justify-between gap-2 py-1 rounded-md"
            >
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMoveCard(index, -1)}
                  disabled={index === 0}
                  title="Move card up"
                  aria-label={`Move ${meta.title} up`}
                  className="p-0.5 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 dark:hover:text-slate-100 dark:hover:bg-slate-800 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveCard(index, 1)}
                  disabled={index === orderedCardKeys.length - 1}
                  title="Move card down"
                  aria-label={`Move ${meta.title} down`}
                  className="p-0.5 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 dark:hover:text-slate-100 dark:hover:bg-slate-800 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <label className="flex flex-1 min-w-0 items-center justify-between gap-2.5 cursor-pointer">
                <span
                  className={`text-xs truncate ${
                    checked
                      ? 'text-slate-700 dark:text-slate-300'
                      : 'text-slate-400 dark:text-slate-500 line-through'
                  }`}
                >
                  {meta.title}
                </span>
                <StudioCheckbox
                  size="sm"
                  checked={checked}
                  accentClass={checkboxAccent}
                  onChange={(nextChecked) => handleToggleCard(filename, nextChecked)}
                />
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
};
