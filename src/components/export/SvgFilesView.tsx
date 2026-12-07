import React, { useState } from 'react';
import { Check, Copy, Download, Moon, Sun } from 'lucide-react';
import { getAdaptiveThemePair } from '../../config/adaptiveTheme';
import { formatSocialLinks, isCardVisible } from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { downloadSingleSvg } from '../../export/download';
import { toSvgDataUri } from '../../templates/shared/svgUtils';
import {
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';
import { copyTextToClipboard } from '../../utils/clipboard';

interface SvgFilesViewProps {
  config: MixtapeConfig;
  activeSvgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
  githubBackdrop: 'dark' | 'light';
  onToggleBackdrop: (mode: 'dark' | 'light') => void;
}

export const SvgFilesView: React.FC<SvgFilesViewProps> = ({
  config,
  activeSvgs,
  linkButtons,
  githubBackdrop,
  onToggleBackdrop,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const template = TEMPLATE_REGISTRY[config.templateId];
  const adaptive = Boolean(config.adaptiveColorScheme);
  const adaptivePair = getAdaptiveThemePair(config.templateId);
  const pathPrefix = adaptive ? `${template.folder}/${githubBackdrop}` : template.folder;

  const handleCopySvg = async (filename: string, content: string) => {
    const ok = await copyTextToClipboard(content);
    if (ok) {
      setCopiedKey(filename);
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const baseItems = Object.entries(activeSvgs)
    .filter(([filename]) => isCardVisible(config, filename))
    .map(([filename, content]) => ({
      filename,
      content,
      title: template.svgMeta[filename]?.title || filename,
      subtitle: template.svgMeta[filename]?.subtitle || '',
      compact: false,
    }));

  const linkItems = formatSocialLinks(config).map((link) => ({
    filename: link.filename,
    content: linkButtons[link.filename],
    title: `${link.label} Link Button`,
    subtitle: `Theme-matched clickable SVG button linking to your ${link.label}`,
    compact: true,
  }));

  const items = [...baseItems, ...linkItems];

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5">
      {adaptive && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#111620] px-4 py-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-medium text-slate-900 dark:text-slate-100">
              Adaptive Light &amp; Dark Export Active
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              ZIP &amp; GitHub Actions export both{' '}
              <span className="font-mono text-slate-800 dark:text-slate-300">
                {template.folder}/dark/
              </span>{' '}
              ({adaptivePair.darkLabel}) and{' '}
              <span className="font-mono text-slate-800 dark:text-slate-300">
                {template.folder}/light/
              </span>{' '}
              ({adaptivePair.lightLabel}).
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#0a0d12] p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBackdrop('dark')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                githubBackdrop === 'dark'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Moon className="h-3 w-3" />
              dark/
            </button>
            <button
              type="button"
              onClick={() => onToggleBackdrop('light')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                githubBackdrop === 'light'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Sun className="h-3 w-3" />
              light/
            </button>
          </div>
        </div>
      )}

      {items.map(({ filename, content, title, subtitle, compact }) => {
        const sizeKb = (new Blob([content]).size / 1024).toFixed(1);
        const dataUri = toSvgDataUri(content);

        return (
          <div
            key={filename}
            className="rounded-xl border border-slate-200 bg-white shadow-2xs dark:shadow-none dark:border-slate-800 dark:bg-[#0d1117] overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#161b22]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 break-all">
                    {pathPrefix}/{filename}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {sizeKb} KB
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg(filename, content)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#21262d] dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {copiedKey === filename ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy SVG
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => downloadSingleSvg(filename, content)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#21262d] dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>

            <div
              className={`p-4 ${
                githubBackdrop === 'light'
                  ? 'bg-slate-100/70 dark:bg-[#f6f8fa]'
                  : 'bg-slate-100/80 dark:bg-[#0a0d12]'
              }`}
            >
              <img
                src={dataUri}
                alt={title}
                referrerPolicy="no-referrer"
                className={compact ? 'h-9 w-auto block' : 'w-full h-auto block'}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
