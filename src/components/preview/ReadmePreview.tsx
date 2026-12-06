import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  EyeOff,
  GripVertical,
  Moon,
  Pencil,
  Sun,
} from 'lucide-react';
import { getAdaptiveThemePair } from '../../config/adaptiveTheme';
import {
  formatLastUpdatedLabel,
  getOrderedCardFilenames,
  isCardVisible,
} from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { toSvgDataUri } from '../../templates';
import {
  EditorTab,
  GeneratedLinkButtonsBundle,
  GeneratedSvgMap,
  MixtapeConfig,
} from '../../types/studio';
import { GalaxyReadmeBody } from './GalaxyReadmeBody';
import { LinkButtonsRow } from './LinkButtonsRow';

export function inferEditorTabForCard(filename: string): EditorTab {
  const lower = filename.toLowerCase();
  if (
    /(tracks|projects|missions|arcs|heists|circuits|folders|pressings|quests|dispatches|complications|plates|modules|specimens|reels|passes|stations|moons|cards|constellation|sequence|spine)\.svg$/.test(
      lower
    )
  ) {
    return 'tracks';
  }
  if (
    /(genres|loadout|abilities|skills|compounds|memory|grooves|attributes|index|subsystems|gears|pigments|materials|flora|grading|routes|lines|planets|powers|bus|spectrum|elements)\.svg$/.test(
      lower
    )
  ) {
    return 'genres';
  }
  if (
    /(equalizer|activity|stats|career|wanted|season|disk|spins|chronicle|almanac|telemetry|chronograph|seasons|schedule|bloom|cuts|logbook|timetable|orbit-log|pulse|episodes|momentum|energy)\.svg$/.test(
      lower
    )
  ) {
    return 'activity';
  }
  return 'profile';
}

export interface PreviewCardActions {
  draggedFile: string | null;
  dragOverFile: string | null;
  onDragStartFile: (filename: string) => void;
  onDragOverFile: (filename: string) => void;
  onDropOnFile: (targetFilename: string) => void;
  onDragEnd: () => void;
  onEditCard: (filename: string) => void;
  onMoveCard: (filename: string, delta: -1 | 1) => void;
  onHideCard: (filename: string) => void;
  onDownloadCard: (filename: string) => void;
}

interface InteractivePreviewCardProps {
  filename: string;
  src: string;
  alt: string;
  title: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  actions: PreviewCardActions;
}

export const InteractivePreviewCard: React.FC<InteractivePreviewCardProps> = ({
  filename,
  src,
  alt,
  title,
  canMoveUp,
  canMoveDown,
  actions,
}) => {
  const isDragged = actions.draggedFile === filename;
  const isDragOver = actions.dragOverFile === filename && actions.draggedFile !== filename;

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', filename);
        actions.onDragStartFile(filename);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        actions.onDragOverFile(filename);
      }}
      onDrop={(e) => {
        e.preventDefault();
        actions.onDropOnFile(filename);
      }}
      onDragEnd={actions.onDragEnd}
      className={`group relative rounded-lg transition-all ${
        isDragged ? 'opacity-50' : ''
      } ${isDragOver ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-transparent' : ''}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onClick={() => actions.onEditCard(filename)}
        title={`Click to edit ${title} · Drag to reorder`}
        className="w-full h-auto block cursor-pointer"
      />

      {/* Hover & focus-within floating card action toolbar */}
      <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute top-2 right-2 z-10 flex items-center gap-1 rounded-lg border border-slate-700/90 bg-[#0d1117]/95 px-1.5 py-1 shadow-lg backdrop-blur-xs">
        <span
          className="pointer-events-auto inline-flex items-center px-1 text-slate-400 cursor-grab active:cursor-grabbing"
          title="Drag card to reorder"
          aria-hidden="true"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            actions.onMoveCard(filename, -1);
          }}
          disabled={!canMoveUp}
          title="Move card up"
          aria-label={`Move ${title} up`}
          className="pointer-events-auto rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            actions.onMoveCard(filename, 1);
          }}
          disabled={!canMoveDown}
          title="Move card down"
          aria-label={`Move ${title} down`}
          className="pointer-events-auto rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>

        <span className="h-3.5 w-px bg-slate-700/80 mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            actions.onEditCard(filename);
          }}
          title={`Edit ${title}`}
          aria-label={`Edit ${title}`}
          className="pointer-events-auto inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] font-medium text-sky-300 hover:bg-slate-800 hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Pencil className="h-3 w-3" />
          Edit
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            actions.onDownloadCard(filename);
          }}
          title={`Download ${filename}`}
          aria-label={`Download ${filename}`}
          className="pointer-events-auto rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            actions.onHideCard(filename);
          }}
          title={`Hide ${title}`}
          aria-label={`Hide ${title}`}
          className="pointer-events-auto rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-rose-300 transition-colors cursor-pointer"
        >
          <EyeOff className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

interface ReadmePreviewProps {
  config: MixtapeConfig;
  activeSvgs: GeneratedSvgMap;
  linkButtons: GeneratedLinkButtonsBundle;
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
  onSelectTab,
  onReorderCard,
  onMoveCard,
  onHideCard,
  onShowAllCards,
  onDownloadCard,
}) => {
  const [draggedFile, setDraggedFile] = useState<string | null>(null);
  const [dragOverFile, setDragOverFile] = useState<string | null>(null);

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
  const adaptivePair = getAdaptiveThemePair(config.templateId);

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
  };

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
            {config.adaptiveColorScheme && (
              <span className="hidden sm:inline font-sans text-[11px] opacity-80">
                · Adaptive ({isDark ? adaptivePair.darkLabel : adaptivePair.lightLabel})
              </span>
            )}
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
          {config.templateId === 'galaxy' ? (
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
                className="rounded-md border border-sky-500/50 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-400 hover:bg-sky-500/20 transition-colors cursor-pointer"
              >
                Show all cards
              </button>
            </div>
          ) : (
            svgEntries.map((item) => {
              const orderIdx = orderedFilenames.indexOf(item.filename);
              return (
                <React.Fragment key={item.filename}>
                  <InteractivePreviewCard
                    filename={item.filename}
                    src={item.uri}
                    alt={item.alt}
                    title={item.title}
                    canMoveUp={orderIdx > 0}
                    canMoveDown={orderIdx < orderedFilenames.length - 1}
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
                className="font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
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
    </div>
  );
};
