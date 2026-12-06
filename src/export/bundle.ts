import JSZip from 'jszip';
import { resolveAdaptiveConfigs } from '../config/adaptiveTheme';
import { formatSocialLinks, isCardVisible } from '../config/defaults';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { generateActiveTemplateSvgs, generateThemeLinkButtons } from '../templates';
import { MixtapeConfig } from '../types/studio';
import { generateReadmeMarkdown } from './markdown';
import {
  generateStudioConfigJson,
  generateWorkflowYaml,
  getWorkflowScheduleOption,
  getWorkflowUpdaterScript,
} from './workflow';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function addConfigSvgsToFolder(
  targetFolder: JSZip,
  prefixPath: string,
  config: MixtapeConfig,
  fileList: string[]
): void {
  const svgs = generateActiveTemplateSvgs(config);
  Object.entries(svgs).forEach(([filename, content]) => {
    if (!isCardVisible(config, filename)) {
      return;
    }
    targetFolder.file(filename, content);
    fileList.push(`${prefixPath}/${filename}`);
  });

  const linkButtons = generateThemeLinkButtons(config);
  formatSocialLinks(config).forEach((link) => {
    const svg = linkButtons[link.filename];
    if (!svg) return;
    targetFolder.file(link.filename, svg);
    fileList.push(`${prefixPath}/${link.filename}`);
  });
}

export async function downloadTemplateZip(config: MixtapeConfig): Promise<void> {
  const zip = new JSZip();
  const template = TEMPLATE_REGISTRY[config.templateId];
  const readme = generateReadmeMarkdown(config);

  zip.file('README.md', readme);

  const folder = zip.folder(template.folder);
  const fileList: string[] = ['README.md'];

  if (folder) {
    if (config.adaptiveColorScheme) {
      const { darkConfig, lightConfig } = resolveAdaptiveConfigs(config);
      const darkFolder = folder.folder('dark');
      const lightFolder = folder.folder('light');
      if (darkFolder) {
        addConfigSvgsToFolder(darkFolder, `${template.folder}/dark`, darkConfig, fileList);
      }
      if (lightFolder) {
        addConfigSvgsToFolder(lightFolder, `${template.folder}/light`, lightConfig, fileList);
      }
    } else {
      addConfigSvgsToFolder(folder, template.folder, config, fileList);
    }
  }

  const includeWorkflow = config.workflow?.enabled !== false;
  if (includeWorkflow) {
    zip.file('.github/workflows/update-readme.yml', generateWorkflowYaml(config));
    zip.file('studio-config.json', generateStudioConfigJson(config));
    zip.file('scripts/update-readme.mjs', getWorkflowUpdaterScript());
    fileList.push(
      '.github/workflows/update-readme.yml',
      'studio-config.json',
      'scripts/update-readme.mjs'
    );
  }

  const username = config.username || 'your-username';
  const schedule = getWorkflowScheduleOption(config.workflow?.schedule ?? 'daily');
  const branch = config.workflow?.branch || 'main';
  const rotationNote =
    config.workflow?.rotateThemes && (config.workflow?.rotationPool?.length ?? 0) >= 2
      ? `\n   - Theme auto-rotation is enabled across: ${config.workflow.rotationPool
          .map((id) => TEMPLATE_REGISTRY[id]?.label || id)
          .join(' -> ')}.`
      : '';
  const autoUpdateSection = includeWorkflow
    ? `
4. Automatic GitHub Actions Updates (Included!):
   - Your bundle includes a zero-dependency Node 20 workflow scheduled to run:
     ${schedule.label} (${schedule.cron} UTC) targeting branch "${branch}".${rotationNote}
   - In your repository on GitHub, go to:
     Settings -> Actions -> General -> Workflow permissions
     and make sure "Read and write permissions" is enabled (the workflow also requests contents: write).
   - Optional: To include private contributions via GraphQL, add a repository secret named
     GH_STATS_TOKEN (Personal Access Token with read:user scope). Otherwise, the built-in
     GITHUB_TOKEN works automatically with zero extra setup.
   - To test immediately, open the Actions tab -> "Update Profile README" -> "Run workflow".
   - Want to tweak your theme, card order, tracks, or sync options later? Import studio-config.json
     back into Mixtape Studio (Presets or Auto-Update tab) and re-export anytime.
`
    : '';

  const instructions = `${template.setupTitle} GITHUB PROFILE README — QUICK SETUP
============================================

1. Create (or open) your special GitHub profile repository:
   https://github.com/${username}/${username}
   (Make sure the repository name matches your GitHub username exactly and is Public.)

2. Upload the contents of this archive to the root of that repository
   (be sure to include hidden folders like .github/ when copying):
${fileList.map((f) => `   - ${f}`).join('\n')}

3. Commit & push. Visit https://github.com/${username} to see your animated README live!
${autoUpdateSection}`;

  zip.file('SETUP.txt', instructions);

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(blob, `${config.username || 'profile'}-${template.folder}-readme.zip`);
}

export function downloadSingleSvg(filename: string, svgContent: string): void {
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, filename);
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  triggerDownload(blob, filename);
}

