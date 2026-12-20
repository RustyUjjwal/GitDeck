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
    <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          Card Order &amp; Visibility
        </span>
        <div className="flex items-center gap-2.5">
          {hasCustomOrder && (
            <button
              type="button"
              onClick={handleResetCardOrder}
              className="text-[11px] font-medium text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] transition-colors cursor-pointer"
            >
              Reset order
            </button>
          )}
          {hasHiddenCards && (
            <button
              type="button"
              onClick={handleShowAllCards}
              className="text-[11px] font-medium text-[#171717] underline-offset-4 hover:underline dark:text-[#f0f0ec] transition-colors cursor-pointer"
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
                  className="p-0.5 rounded text-[#7c7c75] hover:text-[#171717] hover:bg-[#efefeb] dark:hover:text-[#f0f0ec] dark:hover:bg-[#232320] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveCard(index, 1)}
                  disabled={index === orderedCardKeys.length - 1}
                  title="Move card down"
                  aria-label={`Move ${meta.title} down`}
                  className="p-0.5 rounded text-[#7c7c75] hover:text-[#171717] hover:bg-[#efefeb] dark:hover:text-[#f0f0ec] dark:hover:bg-[#232320] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <label className="flex flex-1 min-w-0 items-center justify-between gap-2.5 cursor-pointer">
                <span
                  className={`text-xs truncate ${
                    checked
                      ? 'text-[#40403d] dark:text-[#c9c9c1]'
                      : 'text-[#8c8c84] dark:text-[#6f6f68] line-through'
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
