import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Eye, SlidersHorizontal, X } from 'lucide-react';
import { InspectorPanel } from './components/inspector/InspectorPanel';
import { StudioFooter } from './components/layout/StudioFooter';
import { StudioHeader } from './components/layout/StudioHeader';
import { inferEditorTabForCard } from './components/preview/InteractivePreviewCard';
import { ReadmePreview } from './components/preview/ReadmePreview';
import { getConfigForColorScheme } from './config/adaptiveTheme';
import {
  clearSavedConfig,
  DEFAULT_MIXTAPE_CONFIG,
  getOrderedCardFilenames,
  isCardVisible,
  loadInitialConfig,
  saveConfig,
} from './config/defaults';
import { TEMPLATE_REGISTRY } from './config/templates';
import { downloadSingleSvg } from './export/download';
import { generateReadmeMarkdown } from './export/markdown';
import { downloadSvgAsPng, PngBackground } from './export/png';
import { useAnimatedPresence, useViewTransition } from './hooks/useAnimatedPresence';
import { useConfigHistory } from './hooks/useConfigHistory';
import { useFavoriteThemes } from './hooks/useFavoriteThemes';
import { useUiTheme } from './hooks/useUiTheme';
import { WipeOrigin, runThemeInkWipe } from './utils/themeTransition';
import { fetchGitHubProfile, mergeGitHubSyncIntoConfig } from './services/githubClient';
import {
  generateCachedTemplateSvgs,
  loadTemplateGenerator,
} from './templates/asyncLoader';
import { generateThemeLinkButtons } from './templates/shared/linkButtons';
import { EditorTab, GeneratedSvgMap, WorkspaceView } from './types/studio';
import { copyTextToClipboard } from './utils/clipboard';

const MarkdownExportView = lazy(() =>
  import('./components/export/MarkdownExportView').then((m) => ({
    default: m.MarkdownExportView,
  }))
);
const SvgFilesView = lazy(() =>
  import('./components/export/SvgFilesView').then((m) => ({
    default: m.SvgFilesView,
  }))
);
const WorkflowView = lazy(() =>
  import('./components/export/WorkflowView').then((m) => ({
    default: m.WorkflowView,
  }))
);
const ThemeGalleryModal = lazy(() =>
  import('./components/inspector/ThemeGalleryModal').then((m) => ({
    default: m.ThemeGalleryModal,
  }))
);
const CommandPalette = lazy(() =>
  import('./components/layout/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  }))
);

const WORKSPACE_VIEW_ORDER: readonly WorkspaceView[] = [
  'preview',
  'markdown',
  'svgs',
  'workflow',
];

function ViewLoadingFallback() {
  return (
    <div className="w-full max-w-[920px] mx-auto py-12 flex items-center justify-center">
      <div className="text-xs font-mono text-[#6b6b66] dark:text-[#8c8c85]">Loading view...</div>
    </div>
  );
}

export default function App() {
  const { uiTheme, setUiTheme } = useUiTheme();
  const {
    config,
    setConfig,
    commitConfig,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useConfigHistory(loadInitialConfig);
  const { favoriteIds, toggleFavorite, replaceFavorites } = useFavoriteThemes();
  const [view, setView] = useState<WorkspaceView>('preview');
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [githubBackdrop, setGithubBackdrop] = useState<'dark' | 'light'>(uiTheme);
  const [splitPreview, setSplitPreview] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'editor' | 'canvas'>('canvas');

  const { displayValue: renderedView, phase: viewPhase } = useViewTransition<WorkspaceView>(
    view,
    WORKSPACE_VIEW_ORDER,
    115
  );
  const galleryPresence = useAnimatedPresence(galleryOpen, 140);
  const commandPresence = useAnimatedPresence(commandOpen, 140);

  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncSuccess, setSyncSuccess] = useState<string | null>(null);
  const [syncWarning, setSyncWarning] = useState<string | null>(null);

  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    const saved = saveConfig(config);
    setStorageWarning(!saved);
  }, [config]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const key = e.key.toLowerCase();

      if (key === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable) return;

      if (key === 'z' && !e.shiftKey) {
        if (canUndo) {
          e.preventDefault();
          undo();
        }
      } else if ((key === 'z' && e.shiftKey) || key === 'y') {
        if (canRedo) {
          e.preventDefault();
          redo();
        }
      }
    };
    document.addEventListener('keydown', handleGlobalKey);
    return () => document.removeEventListener('keydown', handleGlobalKey);
  }, [canRedo, canUndo, redo, undo]);

  const effectivePreviewConfig = useMemo(
    () =>
      config.adaptiveColorScheme
        ? getConfigForColorScheme(config, githubBackdrop)
        : config,
    [config, githubBackdrop]
  );

  const [templateChunkTick, setTemplateChunkTick] = useState(0);
  const lastRenderedSvgsRef = useRef<GeneratedSvgMap>({});

  useEffect(() => {
    let cancelled = false;
    void loadTemplateGenerator(effectivePreviewConfig.templateId).then(() => {
      if (!cancelled) {
        setTemplateChunkTick((tick) => tick + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [effectivePreviewConfig.templateId]);

  const activeSvgs = useMemo(() => {
    void templateChunkTick;
    const generated = generateCachedTemplateSvgs(effectivePreviewConfig);
    if (generated) {
      lastRenderedSvgsRef.current = generated;
      return generated;
    }
    return lastRenderedSvgsRef.current;
  }, [effectivePreviewConfig, templateChunkTick]);

  const linkButtons = useMemo(
    () => generateThemeLinkButtons(effectivePreviewConfig),
    [effectivePreviewConfig]
  );

  const darkPreviewConfig = useMemo(
    () => (config.adaptiveColorScheme ? getConfigForColorScheme(config, 'dark') : config),
    [config]
  );
  const lightPreviewConfig = useMemo(
    () => (config.adaptiveColorScheme ? getConfigForColorScheme(config, 'light') : config),
    [config]
  );

  const darkSvgs = useMemo(() => {
    if (!splitPreview) return undefined;
    void templateChunkTick;
    return generateCachedTemplateSvgs(darkPreviewConfig) || lastRenderedSvgsRef.current;
  }, [darkPreviewConfig, splitPreview, templateChunkTick]);

  const lightSvgs = useMemo(() => {
    if (!splitPreview) return undefined;
    void templateChunkTick;
    return generateCachedTemplateSvgs(lightPreviewConfig) || lastRenderedSvgsRef.current;
  }, [lightPreviewConfig, splitPreview, templateChunkTick]);

  const darkLinkButtons = useMemo(
    () => (splitPreview ? generateThemeLinkButtons(darkPreviewConfig) : undefined),
    [darkPreviewConfig, splitPreview]
  );

  const lightLinkButtons = useMemo(
    () => (splitPreview ? generateThemeLinkButtons(lightPreviewConfig) : undefined),
    [lightPreviewConfig, splitPreview]
  );

  const markdown = useMemo(() => generateReadmeMarkdown(config), [config]);

  const handleSyncGitHub = async (username: string) => {
    setSyncing(true);
    setSyncError(null);
    setSyncSuccess(null);
    setSyncWarning(null);

    try {
      const data = await fetchGitHubProfile(username);
      const isSameUser =
        config.username.trim().toLowerCase() === data.username.trim().toLowerCase();
      commitConfig((prev) => mergeGitHubSyncIntoConfig(prev, data));
      setSyncSuccess(`Synced @${data.username} (${data.tracks.length} tracks loaded).`);
      if (data.contributionsAvailable === false || data.contributions?.available === false) {
        setSyncWarning(
          isSameUser
            ? 'GitHub contribution history was unavailable, so your previous activity stats were kept. You can also hide the activity card or edit values manually.'
            : 'GitHub contribution history was unavailable, so activity counts were set to 0 instead of estimated. You can hide the activity card or enter values manually.'
        );
      }
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? err.message
          : 'Network error while contacting GitHub sync service.'
      );
    } finally {
      setSyncing(false);
    }
  };

  const handleHideActivityCards = () => {
    commitConfig((prev) => {
      const cardFiles = Object.keys(TEMPLATE_REGISTRY[prev.templateId].svgMeta);
      const activityFiles = cardFiles.filter((file) => inferEditorTabForCard(file) === 'activity');
      if (activityFiles.length === 0) return prev;
      const nextHidden = { ...(prev.hiddenCards || {}) };
      activityFiles.forEach((file) => {
        nextHidden[file] = true;
      });
      return {
        ...prev,
        hiddenCards: nextHidden,
      };
    });
    setSyncWarning(null);
  };

  const handleCopyMarkdown = async () => {
    const ok = await copyTextToClipboard(markdown);
    if (ok) {
      setCopiedMarkdown(true);
      setActionError(null);
      window.setTimeout(() => setCopiedMarkdown(false), 1800);
    } else {
      setActionError('Clipboard access was blocked. Open the Markdown tab to copy manually.');
    }
  };

  const handleDownloadZip = async () => {
    if (downloadingZip) return;
    setDownloadingZip(true);
    setActionError(null);
    try {
      const { downloadTemplateZip } = await import('./export/bundle');
      await downloadTemplateZip(config);
    } catch {
      setActionError('Could not build the ZIP bundle. Try exporting individual files from SVG Files.');
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleResetDefault = () => {
    commitConfig((prev) => ({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: prev.templateId,
    }));
    setSyncError(null);
    setSyncSuccess(null);
    setSyncWarning(null);
    clearSavedConfig();
  };

  const handleReorderCard = (fromFilename: string, toFilename: string) => {
    if (fromFilename === toFilename) return;
    commitConfig((prev) => {
      const defaultKeys = Object.keys(TEMPLATE_REGISTRY[prev.templateId].svgMeta);
      const currentOrder = getOrderedCardFilenames(prev, defaultKeys);
      const fromIdx = currentOrder.indexOf(fromFilename);
      const toIdx = currentOrder.indexOf(toFilename);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const nextOrder = [...currentOrder];
      const [moved] = nextOrder.splice(fromIdx, 1);
      nextOrder.splice(toIdx, 0, moved);
      return {
        ...prev,
        cardOrder: {
          ...(prev.cardOrder || {}),
          [prev.templateId]: nextOrder,
        },
      };
    });
  };

  const handleMoveCard = (filename: string, delta: -1 | 1) => {
    commitConfig((prev) => {
      const defaultKeys = Object.keys(TEMPLATE_REGISTRY[prev.templateId].svgMeta);
      const currentOrder = getOrderedCardFilenames(prev, defaultKeys);
      const idx = currentOrder.indexOf(filename);
      if (idx === -1) return prev;

      // Skip past hidden cards so Up/Down always swaps with the adjacent visible card
      let target = idx + delta;
      while (
        target >= 0 &&
        target < currentOrder.length &&
        !isCardVisible(prev, currentOrder[target])
      ) {
        target += delta;
      }
      if (target < 0 || target >= currentOrder.length) return prev;

      const nextOrder = [...currentOrder];
      const [moved] = nextOrder.splice(idx, 1);
      nextOrder.splice(target, 0, moved);
      return {
        ...prev,
        cardOrder: {
          ...(prev.cardOrder || {}),
          [prev.templateId]: nextOrder,
        },
      };
    });
  };

  const handleHideCard = (filename: string) => {
    commitConfig((prev) => ({
      ...prev,
      hiddenCards: {
        ...(prev.hiddenCards || {}),
        [filename]: true,
      },
      ...(prev.templateId === 'mixtape' && filename === 'spine.svg' ? { showSpine: false } : {}),
    }));
  };

  const handleShowAllCards = () => {
    commitConfig((prev) => {
      const defaultKeys = Object.keys(TEMPLATE_REGISTRY[prev.templateId].svgMeta);
      const nextHidden = { ...(prev.hiddenCards || {}) };
      defaultKeys.forEach((f) => delete nextHidden[f]);
      return {
        ...prev,
        hiddenCards: nextHidden,
        ...(prev.templateId === 'mixtape' ? { showSpine: true } : {}),
      };
    });
  };

  const handleDownloadCard = (filename: string) => {
    const svg = activeSvgs[filename];
    if (svg) {
      downloadSingleSvg(filename, svg);
    }
  };

  const handleExportCardPng = async (filename: string, background: PngBackground) => {
    const svg = activeSvgs[filename];
    if (!svg) return;
    setActionError(null);
    try {
      await downloadSvgAsPng(filename, svg, background, 2);
    } catch {
      setActionError('Could not render that card to PNG. Try exporting the vector SVG instead.');
    }
  };

  const switchMobilePane = (pane: 'editor' | 'canvas') => {
    setMobilePane(pane);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleChangeView = (nextView: WorkspaceView) => {
    setView(nextView);
    switchMobilePane('canvas');
  };

  const handleSelectTabFromPreview = (tab: EditorTab) => {
    setActiveTab(tab);
    switchMobilePane('editor');
  };

  const canvasLabel =
    view === 'preview'
      ? 'Live Preview'
      : view === 'markdown'
        ? 'Markdown'
        : view === 'svgs'
          ? 'SVG Files'
          : 'Auto-Update';

  const handleToggleUiTheme = (origin?: WipeOrigin) => {
    const next = uiTheme === 'dark' ? 'light' : 'dark';
    runThemeInkWipe(() => {
      setUiTheme(next);
      setGithubBackdrop(next);
    }, origin);
  };

  return (
    <div className="min-h-[100svh] overflow-x-clip flex flex-col bg-[#f6f6f4] text-[#171717] dark:bg-[#111110] dark:text-[#f0f0ec] transition-colors">
      <StudioHeader
        view={view}
        onChangeView={handleChangeView}
        downloadingZip={downloadingZip}
        onDownloadZip={handleDownloadZip}
        uiTheme={uiTheme}
        onToggleUiTheme={handleToggleUiTheme}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      {(storageWarning || actionError) && (
        <div
          role={actionError ? 'alert' : 'status'}
          className={`flex items-center justify-between gap-3 px-3.5 sm:px-6 py-2 border-b text-xs ${
            actionError ? 'status-error' : 'status-warning'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="leading-snug wrap-url">
              {actionError ? (
                <>
                  <strong className="font-semibold">Action required:</strong> {actionError}
                </>
              ) : (
                <>
                  <strong className="font-semibold">Storage full:</strong> Browser storage is full
                  (often caused by a large custom font or avatar). Export your preset JSON or ZIP so
                  changes are not lost on refresh.
                </>
              )}
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => {
              if (actionError) setActionError(null);
              else setStorageWarning(false);
            }}
            className="p-1 rounded hover:bg-[#1f1e1a]/8 dark:hover:bg-[#f0f0ec]/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile / Tablet Pane Switcher (Customize vs Preview/Export) */}
      <div className="lg:hidden sticky top-[93px] md:top-[56px] z-20 px-3.5 py-2 border-b border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#111110]">
        <div className="relative grid grid-cols-2 rounded-md border border-[#e2e2dd] bg-[#ecece8] p-0.5 dark:border-[#2a2a26] dark:bg-[#171715]">
          <span
            aria-hidden="true"
            className="layout-glide pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-[4px] bg-white dark:bg-[#262622] shadow-2xs"
            style={{
              transform: mobilePane === 'canvas' ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)',
            }}
          />
          <button
            type="button"
            onClick={() => switchMobilePane('editor')}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-[4px] py-1.5 px-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mobilePane === 'editor'
                ? 'text-[#171717] dark:text-[#f0f0ec]'
                : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
            Customize
          </button>
          <button
            type="button"
            onClick={() => switchMobilePane('canvas')}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-[4px] py-1.5 px-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mobilePane === 'canvas'
                ? 'text-[#171717] dark:text-[#f0f0ec]'
                : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
            }`}
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            {canvasLabel}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        <div
          className={`${mobilePane === 'editor' ? 'block anim-view-enter' : 'hidden'} lg:block lg:animate-none lg:shrink-0`}
        >
          <InspectorPanel
            config={config}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onReplaceFavorites={replaceFavorites}
            onOpenGallery={() => setGalleryOpen(true)}
            onChange={setConfig}
            onCommitChange={commitConfig}
            onSyncGitHub={handleSyncGitHub}
            syncing={syncing}
            syncError={syncError}
            syncSuccess={syncSuccess}
            syncWarning={syncWarning}
            onHideActivityCards={handleHideActivityCards}
            onResetDefault={handleResetDefault}
          />
        </div>

        <main
          className={`${
            mobilePane === 'canvas' ? 'block anim-view-enter' : 'hidden'
          } lg:block lg:animate-none flex-1 min-w-0 px-3 py-4 sm:px-6 sm:py-6 lg:px-7 lg:py-7 overflow-x-hidden`}
        >
          <div
            key={renderedView}
            className={viewPhase === 'exit' ? 'anim-view-exit' : 'anim-view-enter'}
          >
            {renderedView === 'preview' && (
              <ReadmePreview
                config={config}
                activeSvgs={activeSvgs}
                linkButtons={linkButtons}
                darkSvgs={darkSvgs}
                lightSvgs={lightSvgs}
                darkLinkButtons={darkLinkButtons}
                lightLinkButtons={lightLinkButtons}
                splitPreview={splitPreview}
                onToggleSplitPreview={() => setSplitPreview((prev) => !prev)}
                onEnableAdaptive={() =>
                  commitConfig((prev) => ({ ...prev, adaptiveColorScheme: true }))
                }
                githubBackdrop={githubBackdrop}
                onToggleBackdrop={setGithubBackdrop}
                onCopyMarkdown={handleCopyMarkdown}
                copiedMarkdown={copiedMarkdown}
                onSwitchToCode={() => handleChangeView('markdown')}
                onSelectTab={handleSelectTabFromPreview}
                onReorderCard={handleReorderCard}
                onMoveCard={handleMoveCard}
                onHideCard={handleHideCard}
                onShowAllCards={handleShowAllCards}
                onDownloadCard={handleDownloadCard}
                onDownloadCardPng={handleExportCardPng}
              />
            )}

            {renderedView === 'markdown' && (
              <Suspense fallback={<ViewLoadingFallback />}>
                <MarkdownExportView
                  config={config}
                  markdown={markdown}
                  onCopyMarkdown={handleCopyMarkdown}
                  copiedMarkdown={copiedMarkdown}
                  onDownloadZip={handleDownloadZip}
                />
              </Suspense>
            )}

            {renderedView === 'svgs' && (
              <Suspense fallback={<ViewLoadingFallback />}>
                <SvgFilesView
                  config={config}
                  activeSvgs={activeSvgs}
                  linkButtons={linkButtons}
                  githubBackdrop={githubBackdrop}
                  onToggleBackdrop={setGithubBackdrop}
                />
              </Suspense>
            )}

            {renderedView === 'workflow' && (
              <Suspense fallback={<ViewLoadingFallback />}>
                <WorkflowView
                  config={config}
                  onChange={setConfig}
                  onDownloadZip={handleDownloadZip}
                />
              </Suspense>
            )}
          </div>
        </main>
      </div>

      <StudioFooter />

      {galleryPresence.rendered && (
        <Suspense fallback={null}>
          <ThemeGalleryModal
            open={galleryOpen}
            phase={galleryPresence.phase}
            config={config}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectTemplate={(templateId) => commitConfig((prev) => ({ ...prev, templateId }))}
            onClose={() => setGalleryOpen(false)}
          />
        </Suspense>
      )}

      {commandPresence.rendered && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            phase={commandPresence.phase}
            selectedTemplateId={config.templateId}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectTemplate={(templateId) => commitConfig((prev) => ({ ...prev, templateId }))}
            onChangeView={handleChangeView}
            onSelectTab={handleSelectTabFromPreview}
            onOpenGallery={() => setGalleryOpen(true)}
            onUndo={undo}
            onRedo={redo}
            canUndo={canUndo}
            canRedo={canRedo}
            splitPreview={splitPreview}
            onToggleSplitPreview={() => setSplitPreview((prev) => !prev)}
            uiTheme={uiTheme}
            onToggleUiTheme={handleToggleUiTheme}
            onCopyMarkdown={handleCopyMarkdown}
            onDownloadZip={handleDownloadZip}
            onResetDefault={handleResetDefault}
            onClose={() => setCommandOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
