import React, { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ResetConfirmButtonProps {
  onConfirm: () => void;
  label?: string;
  showIcon?: boolean;
}

export const ResetConfirmButton: React.FC<ResetConfirmButtonProps> = ({
  onConfirm,
  label = 'Reset to Default Template',
  showIcon = false,
}) => {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(timer);
  }, [armed]);

  if (armed) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setArmed(false);
            onConfirm();
          }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-200 dark:hover:bg-rose-500/25 transition-colors cursor-pointer"
        >
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          Confirm Reset
        </button>
        <button
          type="button"
          onClick={() => setArmed(false)}
          className="rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setArmed(true)}
      className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#a8a8a0] dark:hover:bg-[#262622] dark:hover:text-[#f0f0ec] transition-colors cursor-pointer"
    >
      {showIcon && <RotateCcw className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
};
