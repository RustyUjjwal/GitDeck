import React, { useMemo } from 'react';
import { Moon, Sun } from 'lucide-react';
import { getAdaptiveThemePair } from '../../config/adaptiveTheme';
import { formatLastUpdatedLabel, groupCardRows, isCardVisible } from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { toSvgDataUri } from '../../templates/shared/svgUtils';
import {
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';
import { LinkButtonsRow } from './LinkButtonsRow';

interface DualBackdropPreviewProps {
  config: MixtapeConfig;
  orderedFilenames: string[];
  darkSvgs: GeneratedSvgMap;
  lightSvgs: GeneratedSvgMap;
  darkLinkButtons: GeneratedLinkButtonsBundle;
  lightLinkButtons: GeneratedLinkButtonsBundle;
  onEnableAdaptive?: () => void;
}

interface PaneProps {
  scheme: 'dark' | 'light';
  label: string;
  config: MixtapeConfig;
  orderedFilenames: string[];
  svgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
}

const PreviewPane: React.FC<PaneProps> = ({
  scheme,
  label,
  config,
  orderedFilenames,
  svgs,
  linkButtons,
}) => {
  const isDark = scheme === 'dark';
  const template = TEMPLATE_REGISTRY[config.templateId];

  const entries = useMemo(
    () =>
      orderedFilenames
        .filter((filename) => Boolean(svgs[filename]) && isCardVisible(config, filename))
        .map((filename) => ({
          filename,
          uri: toSvgDataUri(svgs[filename]),
          alt: template.svgMeta[filename]?.title || filename,
        })),
    [config, orderedFilenames, svgs, template.svgMeta]
  );

  const entryMap = useMemo(
    () => new Map(entries.map((item) => [item.filename, item])),
    [entries]
  );

  const rows = useMemo(
    () =>
      groupCardRows(
        entries.map((item) => item.filename),
        template.svgMeta
      ),
    [entries, template.svgMeta]
  );

  const linkButtonUris = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(linkButtons).map(([filename, svg]) => [filename, toSvgDataUri(svg)])
      ) as Record<string, string>,
    [linkButtons]
  );

  const footerCaption = template.footerCaption?.(config);

  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        isDark
          ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
          : 'bg-white border-[#d0d7de] text-[#1f2328]'
      }`}
    >
      <div
        className={`flex items-center justify-between gap-2 px-3 py-2 border-b text-xs ${
          isDark
            ? 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
            : 'bg-[#f6f8fa] border-[#d0d7de] text-[#656d76]'
        }`}
      >
        <div className="flex items-center gap-1.5 font-medium">
          {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          <span className={isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>
            GitHub {isDark ? 'Dark' : 'Light'}
          </span>
        </div>
        <span className="font-mono text-[10px] opacity-80 truncate">{label}</span>
      </div>

      <div className="p-3 sm:p-4 space-y-2.5">
        {Object.keys(svgs).length === 0 ? (
          <div className="space-y-2.5 py-2" aria-busy="true">
            <div className={`h-32 rounded-lg animate-pulse ${isDark ? 'bg-[#161b22]' : 'bg-[#f6f8fa]'}`} />
            <div className={`h-24 rounded-lg animate-pulse ${isDark ? 'bg-[#161b22]' : 'bg-[#f6f8fa]'}`} />
          </div>
        ) : entries.length === 0 ? (
          <p className={`py-8 text-center text-xs ${isDark ? 'text-[#8b949e]' : 'text-[#57606a]'}`}>
            All cards are hidden.
          </p>
        ) : (
          rows.map((row) => {
            if (row.length === 2) {
              return (
                <div
                  key={row.join('+')}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-start"
                >
                  {row.map((filename) => {
                    const item = entryMap.get(filename);
                    if (!item) return null;
                    return (
                      <img
                        key={item.filename}
                        src={item.uri}
                        alt={`${item.alt} (${scheme})`}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block"
                      />
                    );
                  })}
                </div>
              );
            }
            const item = entryMap.get(row[0]);
            if (!item) return null;
            return (
              <img
                key={item.filename}
                src={item.uri}
                alt={`${item.alt} (${scheme})`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            );
          })
        )}

        <div
          className={`pt-2 pb-1 text-center space-y-1.5 ${
            isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
          }`}
        >
          <LinkButtonsRow
            config={config}
            linkButtonUris={linkButtonUris}
            className="flex flex-wrap items-center justify-center gap-1.5"
          />
          {footerCaption && <p className="text-[10px] opacity-80">{footerCaption}</p>}
          {config.workflow?.showLastUpdated && (
            <p className="text-[10px] opacity-70">
              Last synced {formatLastUpdatedLabel(config)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const DualBackdropPreview: React.FC<DualBackdropPreviewProps> = ({
  config,
  orderedFilenames,
  darkSvgs,
  lightSvgs,
  darkLinkButtons,
  lightLinkButtons,
  onEnableAdaptive,
}) => {
  const pair = getAdaptiveThemePair(config.templateId);

  return (
    <div className="space-y-3">
      {!config.adaptiveColorScheme && onEnableAdaptive && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e2e2dd] bg-[#fafaf8] px-3.5 py-2 text-xs text-[#52524e] dark:border-[#2a2a26] dark:bg-[#171715] dark:text-[#a8a8a0]">
          <span>
            Adaptive Light/Dark mode is off, so both backdrops show the same SVG palette.
          </span>
          <button
            type="button"
            onClick={onEnableAdaptive}
            className="font-medium text-[#171717] underline underline-offset-4 hover:opacity-75 dark:text-[#f0f0ec] cursor-pointer shrink-0"
          >
            Enable adaptive mode
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        <PreviewPane
          scheme="dark"
          label={config.adaptiveColorScheme ? pair.darkLabel : 'Same SVG'}
          config={config}
          orderedFilenames={orderedFilenames}
          svgs={darkSvgs}
          linkButtons={darkLinkButtons}
        />
        <PreviewPane
          scheme="light"
          label={config.adaptiveColorScheme ? pair.lightLabel : 'Same SVG'}
          config={config}
          orderedFilenames={orderedFilenames}
          svgs={lightSvgs}
          linkButtons={lightLinkButtons}
        />
      </div>
    </div>
  );
};
