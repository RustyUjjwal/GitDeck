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
    <div className="px-4 sm:px-5 py-2.5 border-b border-[#e2e2dd] dark:border-[#2a2a26]">
      <label
        htmlFor="gh-sync-input"
        className="block text-[11px] font-medium text-[#52524e] dark:text-[#a8a8a0] mb-1.5"
      >
        GitHub Sync
      </label>
      <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#8c8c85] dark:text-[#6f6f68]">
            @
          </span>
          <input
            id="gh-sync-input"
            type="text"
            value={syncInput}
            onChange={(e) => setSyncInput(e.target.value)}
            placeholder="GitHub username"
            className="w-full rounded-md border border-[#d6d6d0] bg-white pl-6 pr-2.5 py-1.5 text-sm font-mono text-[#171717] placeholder:text-[#96968e] hover:border-[#b9b9b1] focus:border-[#171717] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3f3f3a] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:placeholder:text-[#6f6f68] dark:hover:border-[#474740] dark:focus:border-[#b4b4aa] dark:focus:bg-[#1f1f1c] dark:focus-visible:outline-[#d4d4cc] transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={syncing || !syncInput.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#171717] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#171717] hover:text-[#fafaf8] dark:border-[#52524a] dark:bg-[#232320] dark:text-[#f0f0ec] dark:hover:bg-[#f0f0ec] dark:hover:text-[#111110] disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
        <div
          role="alert"
          className="status-error mt-2.5 flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs"
        >
          <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span className="wrap-url min-w-0 leading-snug">
            <strong className="font-semibold">Sync failed:</strong> {syncError}
          </span>
        </div>
      )}
      {syncSuccess && !syncError && (
        <div
          role="status"
          className="status-success mt-2.5 flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs"
        >
          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <span className="wrap-url min-w-0 leading-snug">
            <strong className="font-semibold">Synced:</strong> {syncSuccess}
          </span>
        </div>
      )}
      {syncWarning && !syncError && (
        <div
          role="status"
          className="status-warning mt-2 flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs"
        >
          <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
          <div className="space-y-1.5 min-w-0">
            <p className="wrap-url leading-snug">
              <strong className="font-semibold">Limited data:</strong> {syncWarning}
            </p>
            {onHideActivityCards && (
              <button
                type="button"
                onClick={onHideActivityCards}
                className="status-warning inline-flex items-center gap-1 rounded border bg-white/75 px-2 py-1 text-[11px] font-medium whitespace-nowrap hover:bg-white dark:bg-black/20 dark:hover:bg-black/35 transition-colors cursor-pointer"
              >
                <EyeOff className="h-3 w-3 shrink-0" />
                Hide activity card
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
