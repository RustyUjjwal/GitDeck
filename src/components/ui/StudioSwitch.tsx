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
          checked
            ? { backgroundColor: fill, borderColor: fill }
            : undefined
        }
        className={`relative inline-flex items-center rounded-full border transition-colors duration-150 ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-[#0c1017] ${trackSize} ${
          disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
        } ${
          checked
            ? 'shadow-2xs'
            : 'border-slate-300 bg-slate-200/90 hover:border-slate-400 dark:border-slate-700/90 dark:bg-[#131924] dark:hover:border-slate-600'
        }`}
      >
        <span
          className={`inline-block rounded-full bg-white shadow-sm ring-1 ring-black/5 dark:ring-0 transition-transform duration-150 ease-out ${thumbSize} ${thumbShift}`}
        />
      </span>
    </span>
  );
};
