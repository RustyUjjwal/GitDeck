import React, { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, EyeOff, Loader2, RefreshCw } from 'lucide-react';

interface GitHubSyncFormProps {
  initialUsername: string;
  syncing: boolean;
  syncError: string | null;
  syncSuccess: string | null;
  syncWarning: string | null;
  onSyncGitHub: (username: string) => Promise<void>;
  onHideActivityCards?: () => void;
}

export const GitHubSyncForm: React.FC<GitHubSyncFormProps> = ({
  initialUsername,
  syncing,
  syncError,
  syncSuccess,
  syncWarning,
  onSyncGitHub,
  onHideActivityCards,
}) => {
  const [syncInput, setSyncInput] = useState(initialUsername);

  useEffect(() => {
    setSyncInput(initialUsername);
  }, [initialUsername]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syncInput.trim() || syncing) return;
    onSyncGitHub(syncInput.trim());
  };

  return (
    <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800/70">
      <label
        htmlFor="gh-sync-input"
        className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2"
      >
        GitHub Sync
      </label>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-400 dark:text-slate-500">
            @
          </span>
          <input
            id="gh-sync-input"
            type="text"
            value={syncInput}
            onChange={(e) => setSyncInput(e.target.value)}
            placeholder="GitHub username"
            className="w-full rounded-lg border border-slate-300 bg-white pl-7 pr-3 py-2 text-sm font-mono text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500/40 dark:border-slate-800 dark:bg-[#111620] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-700 dark:focus:border-sky-500/80 dark:focus:bg-[#111620] transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={syncing || !syncInput.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {syncing ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Syncing
            </>
          ) : (
            <>
              <RefreshCw className="h-3.5 w-3.5" />
              Sync
            </>
          )}
        </button>
      </form>

      {syncError && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span>{syncError}</span>
        </div>
      )}
      {syncSuccess && !syncError && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-xs text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span>{syncSuccess}</span>
        </div>
      )}
      {syncWarning && !syncError && (
        <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <div className="space-y-1.5 min-w-0">
            <p className="leading-snug">{syncWarning}</p>
            {onHideActivityCards && (
              <button
                type="button"
                onClick={onHideActivityCards}
                className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white/80 px-2 py-1 text-[11px] font-medium text-amber-900 hover:bg-amber-100/70 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100 dark:hover:bg-amber-500/25 transition-colors cursor-pointer"
              >
                <EyeOff className="h-3 w-3" />
                Hide activity card
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
