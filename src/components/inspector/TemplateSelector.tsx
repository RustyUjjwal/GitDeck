import React from 'react';
import { TEMPLATE_LIST } from '../../config/templates';
import { ReadmeTemplateId } from '../../types/studio';

interface TemplateSelectorProps {
  selectedId: ReadmeTemplateId;
  onSelect: (id: ReadmeTemplateId) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedId,
  onSelect,
}) => {
  return (
    <div className="px-4 py-3 border-b border-slate-800/80">
      <span className="block text-xs font-semibold text-slate-300 mb-2">
        README Template
      </span>
      <div
        role="radiogroup"
        aria-label="Choose README template"
        className="grid grid-cols-2 gap-1.5 rounded-lg bg-[#141923] p-1"
      >
        {TEMPLATE_LIST.map((tpl) => {
          const active = selectedId === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(tpl.id)}
              className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? tpl.activeButtonClass
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
