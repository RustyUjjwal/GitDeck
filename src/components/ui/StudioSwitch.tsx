import React from 'react';
import { resolveControlAccent } from './controlAccent';

interface StudioSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  accentClass?: string;
  size?: 'sm' | 'md';
  ariaLabel?: string;
  className?: string;
}

export const StudioSwitch: React.FC<StudioSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  accentClass,
  size = 'md',
  ariaLabel,
  className = '',
}) => {
  const { fill } = resolveControlAccent(accentClass);
  const trackSize = size === 'sm' ? 'h-[18px] w-[32px]' : 'h-[20px] w-[36px]';
  const thumbSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const thumbShift =
    size === 'sm'
      ? checked
        ? 'translate-x-[14px]'
        : 'translate-x-[1px]'
      : checked
        ? 'translate-x-[16px]'
        : 'translate-x-[1px]';

  return (
    <span className={`relative inline-flex items-center shrink-0 ${className}`}>
      <input
        type="checkbox"
        role="switch"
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
        className={`relative inline-flex items-center rounded-full border transition-colors duration-150 ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-neutral-500/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#fafaf8] dark:peer-focus-visible:ring-offset-[#151513] ${trackSize} ${
          disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
        } ${
          checked
            ? fill
              ? ''
              : 'border-[#171717] bg-[#171717] dark:border-[#f0f0ec] dark:bg-[#f0f0ec]'
            : 'border-[#d6d6d0] bg-[#e6e6e1] hover:border-[#b9b9b1] dark:border-[#34342f] dark:bg-[#232320] dark:hover:border-[#4c4c45]'
        }`}
      >
        <span
          className={`inline-block rounded-full transition-transform duration-150 ease-out ${
            checked && !fill ? 'bg-white dark:bg-[#111110]' : 'bg-white shadow-xs'
          } ${thumbSize} ${thumbShift}`}
        />
      </span>
    </span>
  );
};
