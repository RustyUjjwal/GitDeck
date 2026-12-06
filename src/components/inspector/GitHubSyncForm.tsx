import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';

interface GitHubSyncFormProps {
  initialUsername: string;
  syncing: boolean;
  syncError: string | null;
  syncSuccess: string | null;
  onSyncGitHub: (username: string) => Promise<void>;
}

export const GitHubSyncForm: React.FC<GitHubSyncFormProps> = ({
  initialUsername,
  syncing,
  syncError,
  syncSuccess,
  onSyncGitHub,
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
            className="w-full rounded-lg border border-slate-300 bg-white pl-7 pr-3 py-2 text-sm font-mono text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/40 dark:border-slate-800 dark:bg-[#111620] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-700 dark:focus:border-sky-500/80 transition-colors"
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
    </div>
  );
};
