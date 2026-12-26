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
    <div className="rounded-xl border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#e2e2dd] bg-[#fafaf8] dark:border-[#2a2a26] dark:bg-[#1d1d1a]">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveFile('workflow')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'workflow'
                ? 'bg-white text-[#171717] border border-[#d6d6d0] dark:bg-[#2a2a25] dark:text-[#f0f0ec] dark:border-[#3c3c36]'
                : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] border border-transparent'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 opacity-75" />
            <span>update-readme.yml</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFile('config')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'config'
                ? 'bg-white text-[#171717] border border-[#d6d6d0] dark:bg-[#2a2a25] dark:text-[#f0f0ec] dark:border-[#3c3c36]'
                : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] border border-transparent'
            }`}
          >
            <FileJson className="h-3.5 w-3.5 opacity-75" />
            <span>studio-config.json</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFile('script')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              activeFile === 'script'
                ? 'bg-white text-[#171717] border border-[#d6d6d0] dark:bg-[#2a2a25] dark:text-[#f0f0ec] dark:border-[#3c3c36]'
                : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] border border-transparent'
            }`}
          >
            <Terminal className="h-3.5 w-3.5 opacity-75" />
            <span>update-readme.mjs</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isScriptPending}
            onClick={handleCopyActive}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] disabled:opacity-50 disabled:cursor-not-allowed dark:border-[#383832] dark:bg-[#242420] dark:text-[#f0f0ec] dark:hover:bg-[#2e2e29] transition-colors cursor-pointer"
          >
            {copiedKey === activeFile ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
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
            className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] disabled:opacity-50 disabled:cursor-not-allowed dark:border-[#383832] dark:bg-[#242420] dark:text-[#f0f0ec] dark:hover:bg-[#2e2e29] transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download File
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

      <div className="px-4 py-2 border-b border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#141412] font-mono text-[11px] text-[#6b6b66] dark:text-[#8c8c85]">
        Target repository path:{' '}
        <span className="text-[#171717] dark:text-[#f0f0ec]">{activeFileMeta.path}</span>
      </div>

      {activeFile === 'script' ? (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#e2e2dd] dark:border-[#2a2a26]">
            <div>
              <h3 className="text-sm font-semibold text-[#171717] dark:text-[#f0f0ec]">
                Self-Contained Node 20 Updater Script
                {scriptSizeKb ? ` (${scriptSizeKb} KB)` : ''}
              </h3>
              <p className="mt-0.5 text-xs text-[#6b6b66] dark:text-[#8c8c85]">
                Pre-bundled ESM module with all 32 GitDeck themes, GraphQL support, theme
                rotation, and zero external npm dependencies.
              </p>
            </div>
            <span className="font-mono text-xs text-[#6b6b66] dark:text-[#8c8c85]">
              node scripts/update-readme.mjs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs text-[#40403d] dark:text-[#c9c9c1]">
            <div className="space-y-1">
              <div className="font-mono font-medium text-[#171717] dark:text-[#f0f0ec]">01 · Reads Config</div>
              <p className="text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
                Loads <code className="text-[#171717] dark:text-[#f0f0ec]">studio-config.json</code>{' '}
                with your theme, card order, style, rank, rotation pool, and sync options.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-mono font-medium text-[#171717] dark:text-[#f0f0ec]">
                02 · Queries GraphQL &amp; REST
              </div>
              <p className="text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
                Uses native Node 20 <code className="text-[#171717] dark:text-[#f0f0ec]">fetch</code>{' '}
                with <code className="text-[#171717] dark:text-[#f0f0ec]">GITHUB_TOKEN</code> (or
                optional <code className="text-[#171717] dark:text-[#f0f0ec]">GH_STATS_TOKEN</code>{' '}
                for private contributions).
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-mono font-medium text-[#171717] dark:text-[#f0f0ec]">
                03 · Rebuilds Assets
              </div>
              <p className="text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
                Regenerates <code className="text-[#171717] dark:text-[#f0f0ec]">README.md</code> and
                every visible SVG in{' '}
                <code className="text-[#171717] dark:text-[#f0f0ec]">{assetFolder}</code>, committing
                only when content changes.
              </p>
            </div>
          </div>

          <div className="rounded-md border border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#111110] p-3.5">
            {updaterScript ? (
              <>
                <div className="text-[11px] font-mono text-[#6b6b66] dark:text-[#8c8c85] mb-2">
                  Bundled script preview (first 480 chars — use Copy or Download File for full{' '}
                  {scriptSizeKb} KB bundle):
                </div>
                <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-[#40403d] dark:text-[#b4b4ae] whitespace-pre-wrap break-all">
                  <code>{updaterScript.slice(0, 480)}...</code>
                </pre>
              </>
            ) : (
              <div className="text-xs font-mono text-[#6b6b66] dark:text-[#8c8c85]">
                Loading bundled updater script...
              </div>
            )}
          </div>
        </div>
      ) : (
        <pre className="p-4 sm:p-5 max-h-[460px] overflow-auto font-mono text-[11px] sm:text-xs leading-6 text-[#262624] dark:text-[#e6e6e0]">
          <code>{activeFileMeta.content}</code>
        </pre>
      )}
    </div>
  );
};
