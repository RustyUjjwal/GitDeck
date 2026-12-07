import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  FileJson,
  FolderArchive,
  Terminal,
} from 'lucide-react';
import { downloadTextFile } from '../../../export/download';
import { copyTextToClipboard } from '../../../utils/clipboard';

type PreviewFileKey = 'workflow' | 'config' | 'script';

interface WorkflowFileInspectorProps {
  workflowYaml: string;
  configJson: string;
  updaterScript: string | null;
  assetFolder: string;
  onDownloadZip: () => void;
}

export const WorkflowFileInspector: React.FC<WorkflowFileInspectorProps> = ({
  workflowYaml,
  configJson,
  updaterScript,
  assetFolder,
  onDownloadZip,
}) => {
  const [activeFile, setActiveFile] = useState<PreviewFileKey>('workflow');
  const [copiedKey, setCopiedKey] = useState<PreviewFileKey | null>(null);

  const scriptSizeKb = updaterScript
    ? Math.max(1, Math.round(new TextEncoder().encode(updaterScript).length / 1024))
    : null;

  const activeFileMeta = useMemo(() => {
    if (activeFile === 'workflow') {
      return {
        path: '.github/workflows/update-readme.yml',
        downloadName: 'update-readme.yml',
        mimeType: 'text/yaml;charset=utf-8',
        content: workflowYaml,
      };
    }
    if (activeFile === 'config') {
      return {
        path: 'studio-config.json',
        downloadName: 'studio-config.json',
        mimeType: 'application/json;charset=utf-8',
        content: configJson,
      };
    }
    return {
      path: 'scripts/update-readme.mjs',
      downloadName: 'update-readme.mjs',
      mimeType: 'text/javascript;charset=utf-8',
      content: updaterScript ?? '',
    };
  }, [activeFile, configJson, updaterScript, workflowYaml]);

  const isScriptPending = activeFile === 'script' && !updaterScript;

  const handleCopyActive = async () => {
    const ok = await copyTextToClipboard(activeFileMeta.content);
    if (ok) {
      setCopiedKey(activeFile);
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const handleDownloadActive = () => {
    downloadTextFile(
      activeFileMeta.downloadName,
      activeFileMeta.content,
      activeFileMeta.mimeType
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#161b22]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveFile('workflow')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'workflow'
                ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs dark:bg-slate-800 dark:text-sky-300 dark:border-slate-700 dark:shadow-none'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 border border-transparent'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>update-readme.yml</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFile('config')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'config'
                ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs dark:bg-slate-800 dark:text-sky-300 dark:border-slate-700 dark:shadow-none'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 border border-transparent'
            }`}
          >
            <FileJson className="h-3.5 w-3.5" />
            <span>studio-config.json</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFile('script')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'script'
                ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs dark:bg-slate-800 dark:text-sky-300 dark:border-slate-700 dark:shadow-none'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 border border-transparent'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>update-readme.mjs</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isScriptPending}
            onClick={handleCopyActive}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-[#21262d] dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            {copiedKey === activeFile ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isScriptPending}
            onClick={handleDownloadActive}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-[#21262d] dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download File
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

      <div className="px-4 py-2 border-b border-slate-200/80 bg-slate-50/50 dark:border-slate-800/70 dark:bg-[#0d1117] font-mono text-[11px] text-slate-500 dark:text-slate-400">
        Target repository path:{' '}
        <span className="text-slate-900 dark:text-slate-200">{activeFileMeta.path}</span>
      </div>

      {activeFile === 'script' ? (
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Self-Contained Node 20 Updater Script
                {scriptSizeKb ? ` (${scriptSizeKb} KB)` : ''}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Pre-bundled ESM module with all 23 GitDeck themes, GraphQL support, theme
                rotation, and zero external npm dependencies.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              node scripts/update-readme.mjs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#161b22]/60 p-3.5 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-100">1. Reads Config</div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Loads <code className="text-slate-800 dark:text-slate-200">studio-config.json</code>{' '}
                with your theme, card order, style, rank, rotation pool, and sync options.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#161b22]/60 p-3.5 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                2. Queries GraphQL &amp; REST
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Uses native Node 20 <code className="text-slate-800 dark:text-slate-200">fetch</code>{' '}
                with <code className="text-slate-800 dark:text-slate-200">GITHUB_TOKEN</code> (or
                optional <code className="text-slate-800 dark:text-slate-200">GH_STATS_TOKEN</code>{' '}
                for private contributions).
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#161b22]/60 p-3.5 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                3. Rebuilds Assets
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Regenerates <code className="text-slate-800 dark:text-slate-200">README.md</code> and
                every visible SVG in{' '}
                <code className="text-slate-800 dark:text-slate-200">{assetFolder}</code>, committing
                only when content changes.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#080b10] p-3.5">
            {updaterScript ? (
              <>
                <div className="text-[11px] font-mono text-slate-500 mb-2">
                  Bundled script preview (first 480 chars — use Copy or Download File for full{' '}
                  {scriptSizeKb} KB bundle):
                </div>
                <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-slate-600 dark:text-slate-400 whitespace-pre-wrap break-all">
                  <code>{updaterScript.slice(0, 480)}...</code>
                </pre>
              </>
            ) : (
              <div className="text-xs font-mono text-slate-500">
                Loading bundled updater script...
              </div>
            )}
          </div>
        </div>
      ) : (
        <pre className="p-3.5 sm:p-5 max-h-[460px] overflow-auto font-mono text-[11px] sm:text-xs leading-6 text-slate-800 dark:text-slate-200">
          <code>{activeFileMeta.content}</code>
        </pre>
      )}
    </div>
  );
};
