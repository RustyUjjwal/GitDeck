import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  FileCode2,
  FileJson,
  FolderArchive,
  GitBranch,
  RefreshCw,
  Terminal,
  Upload,
} from 'lucide-react';
import { sanitizeConfig } from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { downloadTextFile } from '../../export/bundle';
import {
  generateStudioConfigJson,
  generateWorkflowYaml,
  getWorkflowScheduleOption,
  getWorkflowUpdaterScript,
  WORKFLOW_SCHEDULE_OPTIONS,
} from '../../export/workflow';
import {
  MixtapeConfig,
  ReadmeTemplateId,
  WorkflowSchedule,
  WorkflowSettings,
} from '../../types/studio';

interface WorkflowViewProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onDownloadZip: () => void;
}

type PreviewFileKey = 'workflow' | 'config' | 'script';

interface SyncToggleItem {
  key: keyof Pick<
    WorkflowSettings,
    | 'syncStats'
    | 'syncTracks'
    | 'usePinnedRepos'
    | 'syncLanguages'
    | 'syncCommits'
    | 'useGraphQL'
    | 'syncAvatar'
  >;
  label: string;
  description: string;
}

const SYNC_TOGGLES: ReadonlyArray<SyncToggleItem> = [
  {
    key: 'syncStats',
    label: 'Stats, Streaks & Activity Graph',
    description: 'Refresh stars, followers, commit totals, streaks, and 52-week contribution heatmap.',
  },
  {
    key: 'useGraphQL',
    label: 'GitHub GraphQL Exact Metrics',
    description:
      'Query GraphQL for exact PR counts, pinned repos, and (with optional GH_STATS_TOKEN) private contributions.',
  },
  {
    key: 'syncTracks',
    label: 'Sync Repositories',
    description:
      'Auto-fill repositories on each run. Turn off to keep your custom list and only refresh live star counts.',
  },
  {
    key: 'usePinnedRepos',
    label: 'Prioritize Pinned Repositories',
    description:
      'Lead your showcase with your GitHub pinned repos (up to 6), then fill remaining slots with top repos.',
  },
  {
    key: 'syncLanguages',
    label: 'Language Percentages',
    description: 'Recalculate your top programming languages across public repositories.',
  },
  {
    key: 'syncCommits',
    label: 'Recent Commit Feed',
    description: 'Pull your latest public commit messages and PR titles into commit cards.',
  },
  {
    key: 'syncAvatar',
    label: 'Auto-Refresh GitHub Avatar',
    description: 'Keep your embedded SVG avatar updated automatically if you change your profile picture.',
  },
];

const ALL_TEMPLATES = Object.values(TEMPLATE_REGISTRY);

export const WorkflowView: React.FC<WorkflowViewProps> = ({
  config,
  onChange,
  onDownloadZip,
}) => {
  const [activeFile, setActiveFile] = useState<PreviewFileKey>('workflow');
  const [copiedKey, setCopiedKey] = useState<PreviewFileKey | null>(null);
  const [importFeedback, setImportFeedback] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const workflow = config.workflow;
  const username = config.username || 'your-username';
  const assetFolder = `${TEMPLATE_REGISTRY[config.templateId].folder}/`;
  const scheduleOption = getWorkflowScheduleOption(workflow.schedule);

  const workflowYaml = useMemo(() => generateWorkflowYaml(config), [config]);
  const configJson = useMemo(() => generateStudioConfigJson(config), [config]);
  const updaterScript = useMemo(() => getWorkflowUpdaterScript(), []);

  const scriptSizeKb = Math.max(
    1,
    Math.round(new TextEncoder().encode(updaterScript).length / 1024)
  );

  const updateWorkflow = (patch: Partial<WorkflowSettings>) => {
    onChange((prev) => ({
      ...prev,
      workflow: {
        ...prev.workflow,
        ...patch,
      },
    }));
  };

  const handleToggleRotationTheme = (templateId: ReadmeTemplateId) => {
    const current = workflow.rotationPool || [];
    const exists = current.includes(templateId);
    const nextPool = exists
      ? current.filter((id) => id !== templateId)
      : [...current, templateId];
    updateWorkflow({ rotationPool: nextPool });
  };

  const handleImportConfigFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '')) as Partial<MixtapeConfig>;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Invalid JSON structure');
        }
        const loaded = sanitizeConfig(parsed);
        onChange(() => loaded);
        setImportFeedback({
          kind: 'ok',
          text: `Imported studio-config.json for @${loaded.username} (${TEMPLATE_REGISTRY[loaded.templateId].label} theme).`,
        });
      } catch {
        setImportFeedback({
          kind: 'err',
          text: 'Could not read that file. Please select a valid studio-config.json or preset JSON.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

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
      content: updaterScript,
    };
  }, [activeFile, configJson, updaterScript, workflowYaml]);

  const handleCopyActive = async () => {
    await navigator.clipboard.writeText(activeFileMeta.content);
    setCopiedKey(activeFile);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadActive = () => {
    downloadTextFile(
      activeFileMeta.downloadName,
      activeFileMeta.content,
      activeFileMeta.mimeType
    );
  };

  const handleSelectSchedule = (schedule: WorkflowSchedule) => {
    updateWorkflow({ schedule });
  };

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-6">
      {/* Configuration Card */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              GitHub Actions Auto-Update
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Keep your profile README and animated SVGs fresh automatically using a zero-dependency
              Node 20 workflow bundled right inside your ZIP export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportConfigFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#161b22] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-sky-400" />
              <span>Import studio-config.json</span>
            </button>

            <label className="inline-flex items-center gap-2.5 rounded-lg border border-slate-700/80 bg-[#161b22] px-3.5 py-2 text-xs font-medium text-slate-200 cursor-pointer select-none hover:border-slate-600 transition-colors">
              <input
                type="checkbox"
                checked={workflow.enabled}
                onChange={(e) => updateWorkflow({ enabled: e.target.checked })}
                className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500/40 cursor-pointer"
              />
              <span>Include in ZIP</span>
            </label>
          </div>
        </div>

        {importFeedback && (
          <div
            className={`rounded-lg border px-3.5 py-2.5 text-xs ${
              importFeedback.kind === 'err'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
            }`}
          >
            {importFeedback.text}
          </div>
        )}

        {/* Schedule Selector */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Clock className="h-3.5 w-3.5 text-sky-400" />
            <span>Refresh Schedule</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {WORKFLOW_SCHEDULE_OPTIONS.map((option) => {
              const selected = workflow.schedule === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectSchedule(option.id)}
                  className={`text-left rounded-lg border px-3.5 py-2.5 transition-colors cursor-pointer ${
                    selected
                      ? 'border-sky-500/80 bg-sky-500/10 text-slate-100'
                      : 'border-slate-800 bg-[#161b22]/70 text-slate-300 hover:border-slate-700 hover:bg-[#161b22]'
                  }`}
                >
                  <div className="text-xs font-semibold">{option.label}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">{option.cron}</div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-400">
            Runs {scheduleOption.description.toLowerCase()}, plus anytime manually via{' '}
            <code className="text-slate-200 bg-slate-800/80 px-1.5 py-0.5 rounded text-[11px]">
              workflow_dispatch
            </code>
            .
          </p>
        </div>

        {/* Live Data Sync Toggles */}
        <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Live GitHub Data &amp; GraphQL Sync
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SYNC_TOGGLES.map((item) => {
              const checked = workflow[item.key];
              const disabled = item.key === 'usePinnedRepos' && (!workflow.syncTracks || !workflow.useGraphQL);
              return (
                <label
                  key={item.key}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                    disabled
                      ? 'border-slate-800/60 bg-[#0d1117] opacity-45 cursor-not-allowed'
                      : checked
                        ? 'border-slate-700 bg-[#161b22] cursor-pointer'
                        : 'border-slate-800/80 bg-[#0d1117] opacity-75 hover:opacity-100 cursor-pointer'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={(e) => updateWorkflow({ [item.key]: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500/40 cursor-pointer shrink-0 disabled:cursor-not-allowed"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-100">{item.label}</div>
                    <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Theme Auto-Rotation */}
        <div className="space-y-3 pt-2 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <RefreshCw className="h-3.5 w-3.5 text-sky-400" />
              <span>Theme Auto-Rotation</span>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={workflow.rotateThemes}
                onChange={(e) => updateWorkflow({ rotateThemes: e.target.checked })}
                className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500/40 cursor-pointer"
              />
              <span>Cycle themes automatically on each scheduled run</span>
            </label>
          </div>

          {workflow.rotateThemes && (
            <div className="rounded-lg border border-slate-800 bg-[#11151d]/80 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-300">
                  Select 2 or more themes in the order you want GitHub Actions to cycle through them:
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {workflow.rotationPool.length} selected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {ALL_TEMPLATES.map((tpl) => {
                  const orderIndex = workflow.rotationPool.indexOf(tpl.id);
                  const selected = orderIndex >= 0;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleToggleRotationTheme(tpl.id)}
                      className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'border-sky-500/80 bg-sky-500/15 text-sky-100 font-medium'
                          : 'border-slate-800 bg-[#0d1117] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="truncate">{tpl.label}</span>
                      {selected && (
                        <span className="font-mono text-[10px] text-sky-300 shrink-0">
                          #{orderIndex + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {workflow.rotationPool.length < 2 ? (
                <p className="text-xs text-amber-300">
                  Pick at least 2 themes to activate rotation (otherwise your current theme stays fixed).
                </p>
              ) : (
                <p className="text-xs text-slate-400">
                  Rotation sequence:{' '}
                  <span className="text-slate-200">
                    {workflow.rotationPool
                      .map((id) => TEMPLATE_REGISTRY[id]?.label || id)
                      .join(' → ')}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Commit & README Options */}
        <div className="space-y-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-sky-400" />
            <span>Commit &amp; README Options</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="workflow-branch"
                className="block text-xs font-medium text-slate-300"
              >
                Target Branch
              </label>
              <input
                id="workflow-branch"
                type="text"
                value={workflow.branch}
                onChange={(e) => updateWorkflow({ branch: e.target.value })}
                placeholder="main"
                className="w-full rounded-lg border border-slate-700/90 bg-[#161b22] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label
                htmlFor="workflow-commit-msg"
                className="block text-xs font-medium text-slate-300"
              >
                Auto-Commit Message
              </label>
              <input
                id="workflow-commit-msg"
                type="text"
                value={workflow.commitMessage}
                onChange={(e) => updateWorkflow({ commitMessage: e.target.value })}
                placeholder="chore(readme): refresh live GitHub stats & SVGs"
                className="w-full rounded-lg border border-slate-700/90 bg-[#161b22] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#161b22]/60 px-3.5 py-2.5 cursor-pointer hover:border-slate-700 transition-colors">
            <div>
              <div className="text-xs font-medium text-slate-100">
                Show &ldquo;Last synced&rdquo; timestamp footer in README
              </div>
              <p className="text-[11px] text-slate-400">
                Adds a subtle centered caption at the bottom of your profile showing the latest UTC
                workflow refresh time.
              </p>
            </div>
            <input
              type="checkbox"
              checked={workflow.showLastUpdated}
              onChange={(e) => updateWorkflow({ showLastUpdated: e.target.checked })}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500/40 cursor-pointer shrink-0"
            />
          </label>
        </div>
      </div>

      {/* File Inspector & Export */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-[#161b22]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveFile('workflow')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeFile === 'workflow'
                  ? 'bg-slate-800 text-sky-300 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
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
                  ? 'bg-slate-800 text-sky-300 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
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
                  ? 'bg-slate-800 text-sky-300 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>update-readme.mjs</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyActive}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {copiedKey === activeFile ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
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
              onClick={handleDownloadActive}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download File
            </button>

            <button
              type="button"
              onClick={onDownloadZip}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
            >
              <FolderArchive className="h-3.5 w-3.5" />
              Download ZIP Bundle
            </button>
          </div>
        </div>

        <div className="px-4 py-2 border-b border-slate-800/70 bg-[#0d1117] font-mono text-[11px] text-slate-400">
          Target repository path:{' '}
          <span className="text-slate-200">{activeFileMeta.path}</span>
        </div>

        {activeFile === 'script' ? (
          <div className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-semibold text-slate-100">
                  Self-Contained Node 20 Updater Script ({scriptSizeKb} KB)
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  Pre-bundled ESM module with all 23 Mixtape Studio themes, GraphQL support, theme
                  rotation, and zero external npm dependencies.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400">
                node scripts/update-readme.mjs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="rounded-lg border border-slate-800 bg-[#161b22]/60 p-3.5 space-y-1">
                <div className="font-semibold text-slate-100">1. Reads Config</div>
                <p className="text-slate-400 leading-relaxed">
                  Loads <code className="text-slate-200">studio-config.json</code> with your theme,
                  card order, style, rank, rotation pool, and sync options.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#161b22]/60 p-3.5 space-y-1">
                <div className="font-semibold text-slate-100">2. Queries GraphQL &amp; REST</div>
                <p className="text-slate-400 leading-relaxed">
                  Uses native Node 20 <code className="text-slate-200">fetch</code> with{' '}
                  <code className="text-slate-200">GITHUB_TOKEN</code> (or optional{' '}
                  <code className="text-slate-200">GH_STATS_TOKEN</code> for private contributions).
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#161b22]/60 p-3.5 space-y-1">
                <div className="font-semibold text-slate-100">3. Rebuilds Assets</div>
                <p className="text-slate-400 leading-relaxed">
                  Regenerates <code className="text-slate-200">README.md</code> and every visible
                  SVG in <code className="text-slate-200">{assetFolder}</code>, committing only when
                  content changes.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#080b10] p-3.5">
              <div className="text-[11px] font-mono text-slate-500 mb-2">
                Bundled script preview (first 480 chars — use Copy or Download File for full{' '}
                {scriptSizeKb} KB bundle):
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-slate-400 whitespace-pre-wrap break-all">
                <code>{updaterScript.slice(0, 480)}...</code>
              </pre>
            </div>
          </div>
        ) : (
          <pre className="p-5 max-h-[460px] overflow-auto font-mono text-xs leading-6 text-slate-200">
            <code>{activeFileMeta.content}</code>
          </pre>
        )}
      </div>

      {/* 3-Step GitHub Actions Setup Guide */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] p-6">
        <h2 className="text-base font-semibold text-slate-100">
          Enable Auto-Updates in 3 Steps
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Works out of the box with GitHub&apos;s built-in token. Add an optional{' '}
          <code className="text-slate-200 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
            GH_STATS_TOKEN
          </code>{' '}
          repo secret only if you also want private contribution counts included.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">
              01. Unzip Into Profile Repo
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Extract the ZIP into{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                {username}/{username}
              </code>
              , making sure hidden folders like{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                .github/
              </code>{' '}
              alongside{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                scripts/
              </code>{' '}
              and{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                studio-config.json
              </code>{' '}
              are committed.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">
              02. Check Actions Permissions
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              The workflow requests{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                contents: write
              </code>{' '}
              automatically. In your repo, confirm{' '}
              <strong className="font-medium text-slate-100">
                Settings → Actions → General
              </strong>{' '}
              allows GitHub Actions to run.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">
              03. Trigger Your First Run
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Open the <strong className="font-medium text-slate-100">Actions</strong> tab, select{' '}
              <strong className="font-medium text-slate-100">Update Profile README</strong>, and
              click <strong className="font-medium text-slate-100">Run workflow</strong>. Anytime
              later, drop{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                studio-config.json
              </code>{' '}
              back into Mixtape Studio to edit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
