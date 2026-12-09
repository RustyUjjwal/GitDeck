import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, GitBranch, Upload } from 'lucide-react';
import { sanitizeConfig } from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import {
  generateStudioConfigJson,
  generateWorkflowYaml,
  getWorkflowScheduleOption,
  loadWorkflowUpdaterScript,
  WORKFLOW_SCHEDULE_OPTIONS,
} from '../../export/workflow';
import {
  MixtapeConfig,
  ReadmeTemplateId,
  WorkflowSchedule,
  WorkflowSettings,
} from '../../types/studio';
import { StudioCheckbox } from '../ui/StudioCheckbox';
import { StudioSwitch } from '../ui/StudioSwitch';
import { WorkflowFileInspector } from './workflow/WorkflowFileInspector';
import { WorkflowRotationPicker } from './workflow/WorkflowRotationPicker';
import { WorkflowSetupGuide } from './workflow/WorkflowSetupGuide';

interface WorkflowViewProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onDownloadZip: () => void;
}

interface SyncToggleItem {
  key: keyof Pick<
    WorkflowSettings,
    | 'syncProfile'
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
    key: 'syncProfile',
    label: 'Public Profile Details',
    description:
      'Refresh display name, bio, location, role/status, website, email, and public social links from GitHub.',
  },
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

export const WorkflowView: React.FC<WorkflowViewProps> = ({
  config,
  onChange,
  onDownloadZip,
}) => {
  const [importFeedback, setImportFeedback] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const workflow = config.workflow;
  const username = config.username || 'your-username';
  const assetFolder = `${TEMPLATE_REGISTRY[config.templateId].folder}/`;
  const scheduleOption = getWorkflowScheduleOption(workflow.schedule);

  const [updaterScript, setUpdaterScript] = useState<string | null>(null);

  const workflowYaml = useMemo(() => generateWorkflowYaml(config), [config]);
  const configJson = useMemo(() => generateStudioConfigJson(config), [config]);

  useEffect(() => {
    let cancelled = false;
    void loadWorkflowUpdaterScript()
      .then((source) => {
        if (!cancelled) setUpdaterScript(source);
      })
      .catch(() => {
        if (!cancelled) setUpdaterScript(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
    const nextPool = current.includes(templateId)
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

  const handleSelectSchedule = (schedule: WorkflowSchedule) => {
    updateWorkflow({ schedule });
  };

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5 sm:space-y-6">
      {/* Configuration Card */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              GitHub Actions Auto-Update
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 dark:border-slate-700/80 dark:bg-[#161b22] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-600 transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span>Import studio-config.json</span>
            </button>

            <label className="inline-flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 cursor-pointer select-none hover:border-slate-400 dark:border-slate-700/80 dark:bg-[#161b22] dark:text-slate-200 dark:hover:border-slate-600 transition-colors">
              <StudioSwitch
                size="sm"
                checked={workflow.enabled}
                onChange={(checked) => updateWorkflow({ enabled: checked })}
              />
              <span>Include in ZIP</span>
            </label>
          </div>
        </div>

        {importFeedback && (
          <div
            className={`rounded-lg border px-3.5 py-2.5 text-xs ${
              importFeedback.kind === 'err'
                ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200'
            }`}
          >
            {importFeedback.text}
          </div>
        )}

        {/* Schedule Selector */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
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
                      ? 'border-sky-500 bg-sky-50/80 text-slate-900 dark:border-sky-500/80 dark:bg-sky-500/10 dark:text-slate-100'
                      : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-[#161b22]/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-[#161b22]'
                  }`}
                >
                  <div className="text-xs font-semibold">{option.label}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {option.cron}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Runs {scheduleOption.description.toLowerCase()}, plus anytime manually via{' '}
            <code className="text-slate-800 bg-slate-100 dark:text-slate-200 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-[11px]">
              workflow_dispatch
            </code>
            .
          </p>
        </div>

        {/* Live Data Sync Toggles */}
        <div className="space-y-2.5 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Live GitHub Data &amp; GraphQL Sync
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SYNC_TOGGLES.map((item) => {
              const checked = workflow[item.key];
              const disabled =
                item.key === 'usePinnedRepos' && (!workflow.syncTracks || !workflow.useGraphQL);
              return (
                <label
                  key={item.key}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                    disabled
                      ? 'border-slate-200/70 bg-slate-50/50 opacity-45 dark:border-slate-800/60 dark:bg-[#0d1117] cursor-not-allowed'
                      : checked
                        ? 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-[#161b22] cursor-pointer'
                        : 'border-slate-200 bg-white opacity-80 hover:opacity-100 dark:border-slate-800/80 dark:bg-[#0d1117] dark:opacity-75 dark:hover:opacity-100 cursor-pointer'
                  }`}
                >
                  <StudioCheckbox
                    checked={checked}
                    disabled={disabled}
                    onChange={(nextChecked) => updateWorkflow({ [item.key]: nextChecked })}
                    className="mt-0.5"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <WorkflowRotationPicker
          enabled={workflow.rotateThemes}
          rotationPool={workflow.rotationPool}
          onToggleEnabled={(rotateThemes) => updateWorkflow({ rotateThemes })}
          onToggleTheme={handleToggleRotationTheme}
        />

        {/* Commit & README Options */}
        <div className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>Commit &amp; README Options</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="workflow-branch"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Target Branch
              </label>
              <input
                id="workflow-branch"
                type="text"
                value={workflow.branch}
                onChange={(e) => updateWorkflow({ branch: e.target.value })}
                placeholder="main"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500/40 dark:border-slate-700/90 dark:bg-[#161b22] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:border-sky-500/80 dark:focus:bg-[#161b22] transition-colors"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label
                htmlFor="workflow-commit-msg"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Auto-Commit Message
              </label>
              <input
                id="workflow-commit-msg"
                type="text"
                value={workflow.commitMessage}
                onChange={(e) => updateWorkflow({ commitMessage: e.target.value })}
                placeholder="chore(readme): refresh live GitHub stats & SVGs"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500/40 dark:border-slate-700/90 dark:bg-[#161b22] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:border-sky-500/80 dark:focus:bg-[#161b22] transition-colors"
              />
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 cursor-pointer hover:border-slate-300 dark:border-slate-800 dark:bg-[#161b22]/60 dark:hover:border-slate-700 transition-colors">
            <div>
              <div className="text-xs font-medium text-slate-900 dark:text-slate-100">
                Show &ldquo;Last synced&rdquo; timestamp footer in README
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Adds a subtle centered caption at the bottom of your profile showing the latest UTC
                workflow refresh time.
              </p>
            </div>
            <StudioSwitch
              checked={workflow.showLastUpdated}
              onChange={(checked) => updateWorkflow({ showLastUpdated: checked })}
            />
          </label>
        </div>
      </div>

      <WorkflowFileInspector
        workflowYaml={workflowYaml}
        configJson={configJson}
        updaterScript={updaterScript}
        assetFolder={assetFolder}
        onDownloadZip={onDownloadZip}
      />

      <WorkflowSetupGuide username={username} />
    </div>
  );
};
