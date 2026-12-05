import JSZip from 'jszip';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { generateActiveTemplateSvgs, generateThemeLinkButtons } from '../templates';
import { MixtapeConfig } from '../types/studio';
import { generateReadmeMarkdown } from './markdown';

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

export async function downloadTemplateZip(config: MixtapeConfig): Promise<void> {
  const zip = new JSZip();
  const template = TEMPLATE_REGISTRY[config.templateId];
  const readme = generateReadmeMarkdown(config);

  zip.file('README.md', readme);

  const folder = zip.folder(template.folder);
  const fileList: string[] = ['README.md'];

  if (folder) {
    const svgs = generateActiveTemplateSvgs(config);
    Object.entries(svgs).forEach(([filename, content]) => {
      if (config.templateId === 'mixtape' && filename === 'spine.svg' && !config.showSpine) {
        return;
      }
      folder.file(filename, content);
      fileList.push(`${template.folder}/${filename}`);
    });

    const linkButtons = generateThemeLinkButtons(config);
    folder.file('link-github.svg', linkButtons['link-github.svg']);
    fileList.push(`${template.folder}/link-github.svg`);

    if (config.website.trim()) {
      folder.file('link-website.svg', linkButtons['link-website.svg']);
      fileList.push(`${template.folder}/link-website.svg`);
    }
  }

  const username = config.username || 'your-username';
  const instructions = `${template.setupTitle} GITHUB PROFILE README — QUICK SETUP
============================================

1. Create (or open) your special GitHub profile repository:
   https://github.com/${username}/${username}
   (Make sure the repository name matches your GitHub username exactly and is Public.)

2. Upload the contents of this archive to the root of that repository:
${fileList.map((f) => `   - ${f}`).join('\n')}

3. Commit & push. Visit https://github.com/${username} to see your animated README live!
`;

  zip.file('SETUP.txt', instructions);

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(blob, `${config.username || 'profile'}-${template.folder}-readme.zip`);
}

export function downloadSingleSvg(filename: string, svgContent: string): void {
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, filename);
}
