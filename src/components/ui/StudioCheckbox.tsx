import React from 'react';
import { Check } from 'lucide-react';
import { resolveControlAccent } from './controlAccent';

interface StudioCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  accentClass?: string;
  size?: 'sm' | 'md';
  ariaLabel?: string;
  className?: string;
}

export const StudioCheckbox: React.FC<StudioCheckboxProps> = ({
  checked,
  onChange,
  disabled = false,
  accentClass,
  size = 'md',
  ariaLabel,
  className = '',
}) => {
  const { fill, inkClass } = resolveControlAccent(accentClass);
  const boxSize = size === 'sm' ? 'h-4 w-4 rounded-[5px]' : 'h-[18px] w-[18px] rounded-[5px]';
  const iconSize = size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3';

  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        style={
          checked
            ? { backgroundColor: fill, borderColor: fill }
            : undefined
        }
        className={`inline-flex items-center justify-center border transition-all duration-150 ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-[#0c1017] ${boxSize} ${
          disabled
            ? 'opacity-40 cursor-not-allowed'
            : 'cursor-pointer'
        } ${
          checked
            ? 'shadow-2xs'
            : 'border-slate-300 bg-white hover:border-slate-400 dark:border-slate-700/90 dark:bg-[#0b1018] dark:hover:border-slate-500'
        }`}
      >
        <Check
          strokeWidth={3}
          className={`${iconSize} ${inkClass} transition-transform duration-150 ease-out ${
            checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        />
      </span>
    </span>
  );
};
