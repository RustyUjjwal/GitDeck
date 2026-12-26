import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Columns2, Copy, Monitor, Moon, Smartphone, Sun } from 'lucide-react';
import {
  formatLastUpdatedLabel,
  getOrderedCardFilenames,
  groupCardRows,
  isCardVisible,
} from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { PngBackground } from '../../export/png';
import { toSvgDataUri } from '../../templates/shared/svgUtils';
import {
  EditorTab,
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';
import { DualBackdropPreview } from './DualBackdropPreview';
import { GalaxyReadmeBody } from './GalaxyReadmeBody';
import {
  inferEditorTabForCard,
  InteractivePreviewCard,
  PreviewCardActions,
} from './InteractivePreviewCard';
import { LinkButtonsRow } from './LinkButtonsRow';

interface ReadmePreviewProps {
  config: MixtapeConfig;
  activeSvgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
  darkSvgs?: GeneratedSvgMap;
  lightSvgs?: GeneratedSvgMap;
  darkLinkButtons?: GeneratedLinkButtonsBundle;
  lightLinkButtons?: GeneratedLinkButtonsBundle;
  splitPreview: boolean;
  onToggleSplitPreview: () => void;
  onEnableAdaptive: () => void;
  githubBackdrop: 'dark' | 'light';
  onToggleBackdrop: (mode: 'dark' | 'light') => void;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
  onSwitchToCode: () => void;
  onSelectTab: (tab: EditorTab) => void;
  onReorderCard: (fromFilename: string, toFilename: string) => void;
  onMoveCard: (filename: string, delta: -1 | 1) => void;
  onHideCard: (filename: string) => void;
  onShowAllCards: () => void;
  onDownloadCard: (filename: string) => void;
  onDownloadCardPng: (filename: string, background: PngBackground) => Promise<void> | void;
}

export const ReadmePreview: React.FC<ReadmePreviewProps> = ({
  config,
  activeSvgs,
  linkButtons,
  darkSvgs,
  lightSvgs,
  darkLinkButtons,
  lightLinkButtons,
  splitPreview,
  onToggleSplitPreview,
  onEnableAdaptive,
  githubBackdrop,
  onToggleBackdrop,
  onCopyMarkdown,
  copiedMarkdown,
  onSwitchToCode,
  onSelectTab,
  onReorderCard,
  onMoveCard,
  onHideCard,
  onShowAllCards,
  onDownloadCard,
  onDownloadCardPng,
}) => {
  const [draggedFile, setDraggedFile] = useState<string | null>(null);
  const [dragOverFile, setDragOverFile] = useState<string | null>(null);
  const [mobilePreview, setMobilePreview] = useState(false);

  const template = TEMPLATE_REGISTRY[config.templateId];
  const defaultFilenames = useMemo(() => Object.keys(template.svgMeta), [template.svgMeta]);

  const orderedFilenames = useMemo(
    () => getOrderedCardFilenames(config, defaultFilenames),
    [config, defaultFilenames]
  );

  const svgEntries = useMemo(
    () =>
      orderedFilenames
        .filter((filename) => Boolean(activeSvgs[filename]) && isCardVisible(config, filename))
        .map((filename) => ({
          filename,
          uri: toSvgDataUri(activeSvgs[filename]),
          alt: template.svgMeta[filename]?.title || filename,
          title: template.svgMeta[filename]?.title || filename,
        })),
    [activeSvgs, config, orderedFilenames, template.svgMeta]
  );

  const hiddenCount = defaultFilenames.length - svgEntries.length;

  const entryByFile = useMemo(
    () =>
      new Map(svgEntries.map((item, idx) => [item.filename, { item, idx }])),
    [svgEntries]
  );

  const cardRows = useMemo(
    () =>
      groupCardRows(
        svgEntries.map((item) => item.filename),
        template.svgMeta
      ),
    [svgEntries, template.svgMeta]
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
  const firstHeroFile = defaultFilenames[0];

  const cardActions: PreviewCardActions = {
    draggedFile,
    dragOverFile,
    onDragStartFile: (filename) => setDraggedFile(filename),
    onDragOverFile: (filename) => {
      if (dragOverFile !== filename) setDragOverFile(filename);
    },
    onDropOnFile: (targetFilename) => {
      if (draggedFile && draggedFile !== targetFilename) {
        onReorderCard(draggedFile, targetFilename);
      }
      setDraggedFile(null);
      setDragOverFile(null);
    },
    onDragEnd: () => {
      setDraggedFile(null);
      setDragOverFile(null);
    },
    onEditCard: (filename) => onSelectTab(inferEditorTabForCard(filename)),
    onMoveCard,
    onHideCard,
    onDownloadCard,
    onDownloadCardPng,
  };

  return (
    <div
      className={`w-full mx-auto transition-[max-width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        splitPreview ? 'max-w-[1320px] space-y-3' : mobilePreview ? 'max-w-[390px]' : 'max-w-[920px]'
      }`}
    >
      {splitPreview ? (
        <div key="compare-view" className="space-y-3 anim-view-enter">
          <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-4 py-2 rounded-lg border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] text-xs">
            <div className="flex items-center gap-2 font-mono text-[#171717] dark:text-[#f0f0ec]">
              <BookOpen className="h-3.5 w-3.5 opacity-70" />
              <span className="font-semibold">{config.username || 'username'}</span>
              <span className="text-[#8c8c85]">/</span>
              <span>README.md</span>
              <span className="hidden sm:inline font-sans text-[11px] text-[#6b6b66] dark:text-[#8c8c85]">
                · Side-by-side comparison
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleSplitPreview}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#171717] bg-[#171717] px-2.5 py-1 text-[11px] font-medium text-[#fafaf8] hover:bg-[#2c2c2a] dark:border-[#f0f0ec] dark:bg-[#f0f0ec] dark:text-[#111110] dark:hover:bg-white transition-colors cursor-pointer"
              >
                <Columns2 className="h-3 w-3" />
                Single view
              </button>
              <button
                type="button"
                onClick={onCopyMarkdown}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] whitespace-nowrap hover:bg-[#efefeb] dark:border-[#34342e] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
              >
                {copiedMarkdown ? (
                  <>
                    <Check className="h-3 w-3 status-success-text" />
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

          <DualBackdropPreview
            config={config}
            orderedFilenames={orderedFilenames}
            darkSvgs={darkSvgs || activeSvgs}
            lightSvgs={lightSvgs || activeSvgs}
            darkLinkButtons={darkLinkButtons || linkButtons}
            lightLinkButtons={lightLinkButtons || linkButtons}
            onEnableAdaptive={onEnableAdaptive}
          />
        </div>
      ) : (
      /* Authentic GitHub Repository README Frame */
      <div
        key="single-view"
        className={`anim-view-enter rounded-xl border transition-colors ${
          isDark
            ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
            : 'bg-white border-[#d0d7de] text-[#1f2328] shadow-xs dark:shadow-none'
        }`}
      >
        {/* GitHub File Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 rounded-t-xl border-b text-xs ${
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

            <div
              className={`hidden sm:flex items-center rounded-md p-0.5 border text-[11px] font-medium ${
                isDark ? 'bg-[#0d1117] border-[#30363d]' : 'bg-[#eaeef2] border-[#d0d7de]'
              }`}
            >
              <button
                type="button"
                onClick={() => setMobilePreview(false)}
                title="Desktop README width"
                aria-label="Desktop preview width"
                aria-pressed={!mobilePreview}
                className={`p-1 rounded-xs transition-colors cursor-pointer ${
                  !mobilePreview
                    ? isDark
                      ? 'bg-[#21262d] text-[#e6edf3]'
                      : 'bg-white text-[#1f2328] shadow-2xs'
                    : isDark
                      ? 'text-[#8b949e] hover:text-[#e6edf3]'
                      : 'text-[#656d76] hover:text-[#1f2328]'
                }`}
              >
                <Monitor className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setMobilePreview(true)}
                title="Mobile README width (390px)"
                aria-label="Mobile preview width"
                aria-pressed={mobilePreview}
                className={`p-1 rounded-xs transition-colors cursor-pointer ${
                  mobilePreview
                    ? isDark
                      ? 'bg-[#21262d] text-[#e6edf3]'
                      : 'bg-white text-[#1f2328] shadow-2xs'
                    : isDark
                      ? 'text-[#8b949e] hover:text-[#e6edf3]'
                      : 'text-[#656d76] hover:text-[#1f2328]'
                }`}
              >
                <Smartphone className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleSplitPreview}
              title="Compare Dark and Light GitHub README side-by-side"
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              <Columns2 className="h-3 w-3" />
              {!mobilePreview && <span className="hidden sm:inline">Compare</span>}
            </button>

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
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isDark
                  ? 'border-[#30363d] bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
                  : 'border-[#d0d7de] bg-white text-[#24292f] hover:bg-[#f3f4f6]'
              }`}
            >
              {copiedMarkdown ? (
                <>
                  <Check
                    className={`h-3 w-3 ${isDark ? 'text-[#b2dcc2]' : 'text-[#274e3b]'}`}
                  />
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
        <div
          className={`rounded-b-xl transition-colors duration-200 ${
            mobilePreview ? 'p-3 space-y-2.5' : 'p-3 sm:p-7 space-y-3 sm:space-y-4'
          } ${isDark ? 'bg-[#0d1117] text-[#e6edf3]' : 'bg-white text-[#1f2328]'}`}
        >
          {Object.keys(activeSvgs).length === 0 ? (
            <div className="space-y-3 py-2" aria-busy="true" aria-label="Loading theme preview">
              <div
                className={`h-48 rounded-lg animate-pulse ${
                  isDark ? 'bg-[#161b22]' : 'bg-[#f6f8fa]'
                }`}
              />
              <div
                className={`h-36 rounded-lg animate-pulse ${
                  isDark ? 'bg-[#161b22]' : 'bg-[#f6f8fa]'
                }`}
              />
            </div>
          ) : config.templateId === 'galaxy' ? (
            <GalaxyReadmeBody
              config={config}
              uris={svgUris}
              orderedFilenames={orderedFilenames}
              isDark={isDark}
              actions={cardActions}
            />
          ) : svgEntries.length === 0 ? (
            <div className="py-10 text-center space-y-2.5">
              <p className={`text-xs ${isDark ? 'text-[#8b949e]' : 'text-[#57606a]'}`}>
                All cards are hidden.
              </p>
              <button
                type="button"
                onClick={onShowAllCards}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isDark
                    ? 'border-[#30363d] bg-[#21262d] text-[#e6edf3] hover:bg-[#30363d]'
                    : 'border-[#d0d7de] bg-[#f6f8fa] text-[#1f2328] hover:bg-[#eaeef2]'
                }`}
              >
                Show all cards
              </button>
            </div>
          ) : (
            cardRows.map((row) => {
              if (row.length === 2) {
                return (
                  <div
                    key={row.join('+')}
                    className={
                      mobilePreview
                        ? 'space-y-2.5'
                        : 'grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-start'
                    }
                  >
                    {row.map((filename) => {
                      const entry = entryByFile.get(filename);
                      if (!entry) return null;
                      return (
                        <InteractivePreviewCard
                          key={entry.item.filename}
                          filename={entry.item.filename}
                          src={entry.item.uri}
                          alt={entry.item.alt}
                          title={entry.item.title}
                          canMoveUp={entry.idx > 0}
                          canMoveDown={entry.idx < svgEntries.length - 1}
                          compact
                          actions={cardActions}
                        />
                      );
                    })}
                  </div>
                );
              }
              const entry = entryByFile.get(row[0]);
              if (!entry) return null;
              const { item, idx: visibleIdx } = entry;
              return (
                <React.Fragment key={item.filename}>
                  <InteractivePreviewCard
                    filename={item.filename}
                    src={item.uri}
                    alt={item.alt}
                    title={item.title}
                    canMoveUp={visibleIdx > 0}
                    canMoveDown={visibleIdx < svgEntries.length - 1}
                    actions={cardActions}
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
              );
            })
          )}

          {hiddenCount > 0 && svgEntries.length > 0 && (
            <div
              className={`flex items-center justify-center gap-2 pt-1 text-[11px] ${
                isDark ? 'text-[#8b949e]' : 'text-[#57606a]'
              }`}
            >
              <span>
                {hiddenCount} {hiddenCount === 1 ? 'card' : 'cards'} hidden
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onShowAllCards}
                className={`font-medium underline underline-offset-4 transition-colors cursor-pointer ${
                  isDark ? 'text-[#e6edf3] hover:text-white' : 'text-[#1f2328] hover:text-black'
                }`}
              >
                Restore all
              </button>
            </div>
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
      )}
    </div>
  );
};
