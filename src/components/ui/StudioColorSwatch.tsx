import React from 'react';

interface StudioColorSwatchProps {
  value: string;
  onChange: (hex: string) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const StudioColorSwatch: React.FC<StudioColorSwatchProps> = ({
  value,
  onChange,
  ariaLabel,
  size = 'sm',
  className = '',
}) => {
  const dimensions = size === 'sm' ? 'h-7 w-7 rounded-md' : 'h-8 w-10 rounded-lg';

  return (
    <label
      className={`relative inline-flex shrink-0 overflow-hidden border border-[#d6d6d0] bg-white p-[3px] hover:border-[#b9b9b1] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:hover:border-[#474740] focus-within:ring-2 focus-within:ring-neutral-500/60 transition-colors cursor-pointer ${dimensions} ${className}`}
    >
      <input
        type="color"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
      />
      <span
        aria-hidden="true"
        className="block h-full w-full rounded-[3px] ring-1 ring-inset ring-black/10 dark:ring-white/10"
        style={{ backgroundColor: value }}
      />
    </label>
  );
};
