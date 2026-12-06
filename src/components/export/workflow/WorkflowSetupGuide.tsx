import React from 'react';

interface WorkflowSetupGuideProps {
  username: string;
}

export const WorkflowSetupGuide: React.FC<WorkflowSetupGuideProps> = ({ username }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] p-4 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
        Enable Auto-Updates in 3 Steps
      </h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Works out of the box with GitHub&apos;s built-in token. Add an optional{' '}
        <code className="text-slate-900 bg-slate-100 dark:text-slate-200 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
          GH_STATS_TOKEN
        </code>{' '}
        repo secret only if you also want private contribution counts included.
      </p>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
            01. Unzip Into Profile Repo
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Extract the ZIP into{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              {username}/{username}
            </code>
            , making sure hidden folders like{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              .github/
            </code>{' '}
            alongside{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              scripts/
            </code>{' '}
            and{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              studio-config.json
            </code>{' '}
            are committed.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
            02. Check Actions Permissions
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            The workflow requests{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              contents: write
            </code>{' '}
            automatically. In your repo, confirm{' '}
            <strong className="font-medium text-slate-900 dark:text-slate-100">
              Settings → Actions → General
            </strong>{' '}
            allows GitHub Actions to run.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
            03. Trigger Your First Run
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Open the <strong className="font-medium text-slate-900 dark:text-slate-100">Actions</strong>{' '}
            tab, select{' '}
            <strong className="font-medium text-slate-900 dark:text-slate-100">
              Update Profile README
            </strong>
            , and click{' '}
            <strong className="font-medium text-slate-900 dark:text-slate-100">Run workflow</strong>.
            Anytime later, drop{' '}
            <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
              studio-config.json
            </code>{' '}
            back into GitDeck to edit.
          </p>
        </div>
      </div>
    </div>
  );
};
