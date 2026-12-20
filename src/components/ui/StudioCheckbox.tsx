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
          checked && fill
            ? { backgroundColor: fill, borderColor: fill }
            : undefined
        }
        className={`inline-flex items-center justify-center border transition-all duration-150 ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-neutral-500/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#fafaf8] dark:peer-focus-visible:ring-offset-[#151513] ${boxSize} ${
          disabled
            ? 'opacity-40 cursor-not-allowed'
            : 'cursor-pointer'
        } ${
          checked
            ? fill
              ? ''
              : 'border-[#171717] bg-[#171717] dark:border-[#f0f0ec] dark:bg-[#f0f0ec]'
            : 'border-[#cfcfc8] bg-white hover:border-[#9e9e96] dark:border-[#3c3c36] dark:bg-[#1c1c1a] dark:hover:border-[#5a5a52]'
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
