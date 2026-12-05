import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { downloadSingleSvg } from '../../export/bundle';
import { toSvgDataUri } from '../../templates';
import {
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';

interface SvgFilesViewProps {
  config: MixtapeConfig;
  activeSvgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
}

export const SvgFilesView: React.FC<SvgFilesViewProps> = ({
  config,
  activeSvgs,
  linkButtons,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const template = TEMPLATE_REGISTRY[config.templateId];

  const handleCopySvg = async (filename: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedKey(filename);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const baseItems = Object.entries(activeSvgs)
    .filter(([filename]) => !(config.templateId === 'mixtape' && filename === 'spine.svg' && !config.showSpine))
    .map(([filename, content]) => ({
      filename,
      content,
      title: template.svgMeta[filename]?.title || filename,
      subtitle: template.svgMeta[filename]?.subtitle || '',
      compact: false,
    }));

  const items = [
    ...baseItems,
    {
      filename: 'link-github.svg',
      content: linkButtons['link-github.svg'],
      title: 'GitHub Link Button',
      subtitle: 'Theme-matched clickable SVG button linking to your GitHub profile',
      compact: true,
    },
    ...(config.website.trim()
      ? [
          {
            filename: 'link-website.svg',
            content: linkButtons['link-website.svg'],
            title: 'Website Link Button',
            subtitle: 'Theme-matched clickable SVG button linking to your website',
            compact: true,
          },
        ]
      : []),
  ];

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5">
      {items.map(({ filename, content, title, subtitle, compact }) => {
        const sizeKb = (new Blob([content]).size / 1024).toFixed(1);
        const dataUri = toSvgDataUri(content);

        return (
          <div
            key={filename}
            className="rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-[#161b22]">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-100">
                    {template.folder}/{filename}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {sizeKb} KB
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg(filename, content)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {copiedKey === filename ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#0a0d12]">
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
