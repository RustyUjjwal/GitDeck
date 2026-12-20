import React from 'react';
import { Check, Copy, FileCode2, FolderArchive } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig } from '../../types/studio';
import { GitHubPublishPanel } from './GitHubPublishPanel';

interface MarkdownExportViewProps {
  config: MixtapeConfig;
  markdown: string;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
  onDownloadZip: () => void;
}

export const MarkdownExportView: React.FC<MarkdownExportViewProps> = ({
  config,
  markdown,
  onCopyMarkdown,
  copiedMarkdown,
  onDownloadZip,
}) => {
  const username = config.username || 'your-username';
  const assetFolder = `${TEMPLATE_REGISTRY[config.templateId].folder}/`;

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-6">
      <div className="rounded-xl border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#e2e2dd] bg-[#fafaf8] dark:border-[#2a2a26] dark:bg-[#1d1d1a]">
          <div className="flex items-center gap-2 font-mono text-xs text-[#171717] dark:text-[#f0f0ec]">
            <FileCode2 className="h-4 w-4 opacity-70" />
            <span>README.md</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#383832] dark:bg-[#242420] dark:text-[#f0f0ec] dark:hover:bg-[#2e2e29] transition-colors cursor-pointer"
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Markdown
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onDownloadZip}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-1.5 text-xs font-medium text-[#fafaf8] hover:bg-[#2c2c2a] dark:bg-[#f0f0ec] dark:text-[#111110] dark:hover:bg-white transition-colors cursor-pointer"
            >
              <FolderArchive className="h-3.5 w-3.5" />
              Download ZIP Bundle
            </button>
          </div>
        </div>

        <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-[11px] sm:text-xs leading-6 text-[#262624] dark:text-[#e6e6e0]">
          <code>{markdown}</code>
        </pre>
      </div>

      <GitHubPublishPanel config={config} onDownloadZip={onDownloadZip} />

      {/* 3-Step GitHub Deployment Instructions */}
      <div className="rounded-xl border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-[-0.015em] text-[#171717] dark:text-[#f0f0ec]">
          Publish to Your GitHub Profile in 3 Steps
        </h2>
        <p className="mt-1 text-sm text-[#6b6b66] dark:text-[#8c8c85]">
          Everything in the ZIP archive is self-contained—your animations and embedded avatar work
          natively on GitHub with zero external servers.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
              01 · Create Profile Repo
            </div>
            <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
              Create a public repository on GitHub named{' '}
              <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
                {username}/{username}
              </code>{' '}
              initialized with a README.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
              02 · Upload Bundle Files
            </div>
            <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
              Unzip the downloaded archive and drop{' '}
              <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
                README.md
              </code>{' '}
              plus the{' '}
              <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
                {assetFolder}
              </code>{' '}
              folder into the root of your repository.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-medium text-[#6b6b66] dark:text-[#8c8c85]">
              03 · Commit &amp; View Live
            </div>
            <p className="text-sm text-[#40403d] dark:text-[#c9c9c1] leading-relaxed">
              Commit the changes and open{' '}
              <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
                github.com/{username}
              </code>{' '}
              to see your live animated profile README.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
