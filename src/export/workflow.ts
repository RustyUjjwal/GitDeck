import { TEMPLATE_REGISTRY } from '../config/templates';
import { MixtapeConfig, WorkflowSchedule } from '../types/studio';

export interface WorkflowScheduleOption {
  id: WorkflowSchedule;
  label: string;
  cron: string;
  description: string;
}

export const WORKFLOW_SCHEDULE_OPTIONS: ReadonlyArray<WorkflowScheduleOption> = [
  {
    id: '6h',
    label: 'Every 6 hours',
    cron: '0 */6 * * *',
    description: '4× per day (00:00, 06:00, 12:00, 18:00 UTC)',
  },
  {
    id: '12h',
    label: 'Every 12 hours',
    cron: '0 */12 * * *',
    description: 'Twice daily (00:00 & 12:00 UTC)',
  },
  {
    id: 'daily',
    label: 'Daily',
    cron: '0 0 * * *',
    description: 'Once per day at 00:00 UTC',
  },
  {
    id: 'weekly',
    label: 'Weekly',
    cron: '0 0 * * 0',
    description: 'Every Sunday at 00:00 UTC',
  },
];

export function getWorkflowScheduleOption(schedule: WorkflowSchedule): WorkflowScheduleOption {
  return (
    WORKFLOW_SCHEDULE_OPTIONS.find((item) => item.id === schedule) ??
    WORKFLOW_SCHEDULE_OPTIONS[2]
  );
}

function sanitizeBranch(branch: string | undefined): string {
  const cleaned = (branch || 'main').trim().replace(/[^a-zA-Z0-9._/-]/g, '');
  return cleaned || 'main';
}

function sanitizeCommitMessage(message: string | undefined): string {
  const cleaned = (message || '').replace(/[\r\n]+/g, ' ').trim();
  return cleaned || 'chore(readme): refresh live GitHub stats & SVGs';
}

export function generateWorkflowYaml(config: MixtapeConfig): string {
  const wf = config.workflow;
  const schedule = getWorkflowScheduleOption(wf?.schedule ?? 'daily');
  const branch = sanitizeBranch(wf?.branch);
  const commitMessage = sanitizeCommitMessage(wf?.commitMessage);

  const folders = new Set<string>([TEMPLATE_REGISTRY[config.templateId].folder]);
  if (wf?.rotateThemes && Array.isArray(wf.rotationPool)) {
    for (const id of wf.rotationPool) {
      const def = TEMPLATE_REGISTRY[id];
      if (def) folders.add(def.folder);
    }
  }
  const folderList = Array.from(folders).join(' ');

  return `name: Update Profile README

on:
  schedule:
    # ${schedule.label} — ${schedule.description}
    - cron: '${schedule.cron}'
  workflow_dispatch:

permissions:
  contents: write

concurrency:
  group: update-profile-readme
  cancel-in-progress: true

jobs:
  update:
    name: Refresh Stats & Regenerate SVGs
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          ref: ${JSON.stringify(branch)}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Refresh GitHub data & rebuild SVGs
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          GH_STATS_TOKEN: \${{ secrets.GH_STATS_TOKEN }}
        run: node scripts/update-readme.mjs

      - name: Commit & push changes
        env:
          COMMIT_MESSAGE: ${JSON.stringify(commitMessage)}
          TARGET_BRANCH: ${JSON.stringify(branch)}
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add README.md studio-config.json
          for dir in ${folderList}; do
            if [ -d "$dir" ]; then
              git add -A "$dir"
            fi
          done
          if git diff --cached --quiet; then
            echo "No profile changes detected."
            exit 0
          fi
          git commit -m "$COMMIT_MESSAGE"
          git push origin "HEAD:$TARGET_BRANCH"
`;
}

export function generateStudioConfigJson(config: MixtapeConfig): string {
  return `${JSON.stringify(config, null, 2)}\n`;
}

let cachedUpdaterScript: string | null = null;

export async function loadWorkflowUpdaterScript(): Promise<string> {
  if (cachedUpdaterScript !== null) {
    return cachedUpdaterScript;
  }
  const mod = await import('virtual:workflow-updater-script');
  cachedUpdaterScript = mod.default;
  return cachedUpdaterScript;
}
