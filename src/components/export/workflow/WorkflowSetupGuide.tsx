import React from 'react';

interface WorkflowSetupGuideProps {
  username: string;
}

export const WorkflowSetupGuide: React.FC<WorkflowSetupGuideProps> = ({ username }) => {
  return (
    <div className="rounded-xl border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] p-5 sm:p-6">
      <h2 className="text-base font-semibold tracking-[-0.015em] text-[#171717] dark:text-[#f0f0ec]">
        Enable Auto-Updates in 3 Steps
      </h2>
      <p className="mt-1 text-sm text-[#6b6b66] dark:text-[#8c8c85]">
        Works out of the box with GitHub&apos;s built-in token. Add an optional{' '}
        <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
          GH_STATS_TOKEN
        </code>{' '}
        repo secret only if you also want private contribution counts included.
      </p>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
            01 · Unzip Into Profile Repo
          </div>
          <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
            Extract the ZIP into{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              {username}/{username}
            </code>
            , making sure hidden folders like{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              .github/
            </code>{' '}
            alongside{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              scripts/
            </code>{' '}
            and{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              studio-config.json
            </code>{' '}
            are committed.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
            02 · Check Actions Permissions
          </div>
          <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
            The workflow requests{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              contents: write
            </code>{' '}
            automatically. In your repo, confirm{' '}
            <strong className="font-medium text-[#171717] dark:text-[#f0f0ec]">
              Settings → Actions → General
            </strong>{' '}
            allows GitHub Actions to run.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
            03 · Trigger Your First Run
          </div>
          <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
            Open the <strong className="font-medium text-[#171717] dark:text-[#f0f0ec]">Actions</strong>{' '}
            tab, select{' '}
            <strong className="font-medium text-[#171717] dark:text-[#f0f0ec]">
              Update Profile README
            </strong>
            , and click{' '}
            <strong className="font-medium text-[#171717] dark:text-[#f0f0ec]">Run workflow</strong>.
            Anytime later, drop{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              studio-config.json
            </code>{' '}
            back into GitDeck to edit.
          </p>
        </div>
      </div>
    </div>
  );
};
