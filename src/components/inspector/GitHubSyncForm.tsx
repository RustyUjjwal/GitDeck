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
    <div className="px-5 py-3.5 border-b border-slate-800/70">
      <label htmlFor="gh-sync-input" className="block text-xs font-medium text-slate-400 mb-2">
        GitHub Sync
      </label>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-500">
            @
          </span>
          <input
            id="gh-sync-input"
            type="text"
            value={syncInput}
            onChange={(e) => setSyncInput(e.target.value)}
            placeholder="GitHub username"
            className="w-full rounded-lg border border-slate-800 bg-[#111620] pl-7 pr-3 py-2 text-sm font-mono text-slate-100 placeholder:text-slate-500 hover:border-slate-700 focus:border-sky-500/80 focus:outline-none focus:ring-1 focus:ring-sky-500/40 transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={syncing || !syncInput.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-xs text-rose-300">
          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span>{syncError}</span>
        </div>
      )}
      {syncSuccess && !syncError && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-xs text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span>{syncSuccess}</span>
        </div>
      )}
    </div>
  );
};
