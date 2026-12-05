import React, { useMemo } from 'react';
import { BookOpen, Check, Copy, Moon, Sun } from 'lucide-react';
import {
  formatLastUpdatedLabel,
  getOrderedCardFilenames,
  isCardVisible,
} from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { toSvgDataUri } from '../../templates';
import {
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';
import { GalaxyReadmeBody } from './GalaxyReadmeBody';
import { LinkButtonsRow } from './LinkButtonsRow';
import { SignalReadmeBody } from './SignalReadmeBody';

interface ReadmePreviewProps {
  config: MixtapeConfig;
  activeSvgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
  githubBackdrop: 'dark' | 'light';
  onToggleBackdrop: (mode: 'dark' | 'light') => void;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
  onSwitchToCode: () => void;
}

export const ReadmePreview: React.FC<ReadmePreviewProps> = ({
  config,
  activeSvgs,
  linkButtons,
  githubBackdrop,
  onToggleBackdrop,
  onCopyMarkdown,
  copiedMarkdown,
  onSwitchToCode,
}) => {
  const template = TEMPLATE_REGISTRY[config.templateId];

  const orderedFilenames = useMemo(
    () => getOrderedCardFilenames(config, Object.keys(template.svgMeta)),
    [config, template.svgMeta]
  );

  const svgEntries = useMemo(
    () =>
      orderedFilenames
        .filter((filename) => Boolean(activeSvgs[filename]) && isCardVisible(config, filename))
        .map((filename) => ({
          filename,
          uri: toSvgDataUri(activeSvgs[filename]),
          alt: template.svgMeta[filename]?.title || filename,
        })),
    [activeSvgs, config, orderedFilenames, template.svgMeta]
  );

  const svgUris = useMemo(
    () =>
      Object.fromEntries(svgEntries.map((item) => [item.filename, item.uri])) as Record<
        string,
        string
      >,
    [svgEntries]
  );

  const linkButtonUris = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(linkButtons).map(([filename, svg]) => [filename, toSvgDataUri(svg)])
      ) as Record<string, string>,
    [linkButtons]
  );

  const isDark = githubBackdrop === 'dark';
  const heroCaption = template.heroCaption?.(config);
  const footerCaption = template.footerCaption?.(config);
  const firstHeroFile = Object.keys(template.svgMeta)[0];

  return (
    <div className="w-full max-w-[920px] mx-auto">
      {/* Authentic GitHub Repository README Frame */}
      <div
        className={`rounded-xl border overflow-hidden transition-colors ${
          isDark
            ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
            : 'bg-white border-[#d0d7de] text-[#1f2328]'
        }`}
      >
        {/* GitHub File Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b text-xs ${
            isDark
              ? 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
              : 'bg-[#f6f8fa] border-[#d0d7de] text-[#656d76]'
          }`}
        >
          <div className="flex items-center gap-2 font-mono">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span className={isDark ? 'text-[#e6edf3] font-semibold' : 'text-[#1f2328] font-semibold'}>
              {config.username || 'username'}
            </span>
            <span>/</span>
            <span className={isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>README.md</span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`flex items-center rounded-md p-0.5 border text-[11px] font-medium ${
                isDark ? 'bg-[#0d1117] border-[#30363d]' : 'bg-[#eaeef2] border-[#d0d7de]'
              }`}
            >
              <span
                className={`px-2.5 py-1 rounded-xs ${
                  isDark ? 'bg-[#21262d] text-[#e6edf3]' : 'bg-white text-[#1f2328] shadow-2xs'
                }`}
              >
                Preview
              </span>
              <button
                type="button"
                onClick={onSwitchToCode}
                className={`px-2.5 py-1 rounded-xs transition-colors cursor-pointer ${
                  isDark ? 'text-[#8b949e] hover:text-[#e6edf3]' : 'text-[#656d76] hover:text-[#1f2328]'
                }`}
              >
                Code
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleBackdrop(isDark ? 'light' : 'dark')}
              title={`Switch to GitHub ${isDark ? 'Light' : 'Dark'} preview`}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
              {isDark ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={onCopyMarkdown}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy MD
                </>
              )}
            </button>
          </div>
        </div>

        {/* Rendered README Canvas */}
        <div className="p-5 sm:p-7 space-y-4">
          {config.templateId === 'signal' ? (
            <SignalReadmeBody
              config={config}
              uris={svgUris}
              orderedFilenames={orderedFilenames}
              linkButtonUris={linkButtonUris}
              isDark={isDark}
            />
          ) : config.templateId === 'galaxy' ? (
            <GalaxyReadmeBody
              config={config}
              uris={svgUris}
              orderedFilenames={orderedFilenames}
              isDark={isDark}
            />
          ) : svgEntries.length === 0 ? (
            <p
              className={`py-10 text-center text-xs ${
                isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
              }`}
            >
              All cards are hidden. Re-enable cards under Style → Visible Cards.
            </p>
          ) : (
            svgEntries.map((item) => (
              <React.Fragment key={item.filename}>
                <img
                  src={item.uri}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
                {item.filename === firstHeroFile && heroCaption && (
                  <p
                    className={`text-xs pt-0.5 pb-1 ${
                      isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
                    }`}
                  >
                    {heroCaption}
                  </p>
                )}
              </React.Fragment>
            ))
          )}

          {/* Exact README Markdown Footer */}
          <div
            className={`pt-4 pb-1 text-xs space-y-2.5 text-center ${
              isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
            }`}
          >
            <LinkButtonsRow config={config} linkButtonUris={linkButtonUris} />
            {footerCaption && <p className="text-[11px] opacity-80">{footerCaption}</p>}
            {config.workflow?.showLastUpdated && (
              <p className="text-[11px] opacity-70">
                Auto-updated via GitHub Actions · Last synced {formatLastUpdatedLabel(config)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
