import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface StudioSelectOption {
  value: string;
  label: string;
  swatch?: string;
}

interface StudioSelectProps {
  value: string;
  options: StudioSelectOption[];
  onChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export const StudioSelect: React.FC<StudioSelectProps> = ({
  value,
  options,
  onChange,
  ariaLabel,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? {
    value,
    label: value,
    swatch: undefined,
  };

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-xs text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${
          open
            ? 'border-[#171717] bg-white text-[#171717] dark:border-[#b4b4aa] dark:bg-[#1f1f1c] dark:text-[#f0f0ec]'
            : 'border-[#d6d6d0] bg-white text-[#171717] hover:border-[#b9b9b1] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:border-[#474740]'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {selected.swatch && (
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: selected.swatch }}
            />
          )}
          <span className="truncate">{selected.label}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#8c8c85] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#171717] dark:text-[#f0f0ec]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-52 overflow-y-auto rounded-md border border-[#d6d6d0] bg-white p-1 shadow-lg shadow-black/8 dark:border-[#383832] dark:bg-[#171715] dark:shadow-2xl dark:shadow-black/50"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 rounded-[4px] px-2 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#efefeb] text-[#171717] font-medium dark:bg-[#2a2a25] dark:text-[#f0f0ec]'
                    : 'text-[#40403d] hover:bg-[#f6f6f4] hover:text-[#171717] dark:text-[#b4b4ae] dark:hover:bg-[#22221f] dark:hover:text-[#f0f0ec]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {opt.swatch && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/15"
                      style={{ backgroundColor: opt.swatch }}
                    />
                  )}
                  <span className="truncate">{opt.label}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-[#171717] dark:text-[#f0f0ec] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
