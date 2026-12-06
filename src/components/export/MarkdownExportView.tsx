import React from 'react';
import { Check, Copy, FileCode2, FolderArchive } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig } from '../../types/studio';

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
      <div className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#161b22]">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-800 dark:text-slate-200">
            <FileCode2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>README.md</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#21262d] dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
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
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors cursor-pointer"
            >
              <FolderArchive className="h-3.5 w-3.5" />
              Download ZIP Bundle
            </button>
          </div>
        </div>

        <pre className="p-3.5 sm:p-5 overflow-x-auto font-mono text-[11px] sm:text-xs leading-6 text-slate-800 dark:text-slate-200">
          <code>{markdown}</code>
        </pre>
      </div>

      {/* 3-Step GitHub Deployment Instructions */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] p-4 sm:p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Publish to Your GitHub Profile in 3 Steps
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Everything in the ZIP archive is self-contained—your animations and embedded avatar work
          natively on GitHub with zero external servers.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
              01. Create Profile Repo
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Create a public repository on GitHub named{' '}
              <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                {username}/{username}
              </code>{' '}
              initialized with a README.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
              02. Upload Bundle Files
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Unzip the downloaded archive and drop{' '}
              <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                README.md
              </code>{' '}
              plus the{' '}
              <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                {assetFolder}
              </code>{' '}
              folder into the root of your repository.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
              03. Commit & View Live
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Commit the changes and open{' '}
              <code className="text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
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
