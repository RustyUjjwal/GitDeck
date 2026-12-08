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
  decodeConfigFromHash,
  DEFAULT_MIXTAPE_CONFIG,
  getOrderedCardFilenames,
  isCardVisible,
  loadInitialConfig,
  saveConfig,
} from './config/defaults';
import { TEMPLATE_REGISTRY } from './config/templates';
import { downloadSingleSvg } from './export/download';
import { generateReadmeMarkdown } from './export/markdown';
import { useUiTheme } from './hooks/useUiTheme';
import { fetchGitHubProfile, mergeGitHubSyncIntoConfig } from './services/githubClient';
import {
  generateCachedTemplateSvgs,
  loadTemplateGenerator,
} from './templates/asyncLoader';
import { generateThemeLinkButtons } from './templates/shared/linkButtons';
import { EditorTab, GeneratedSvgMap, MixtapeConfig, WorkspaceView } from './types/studio';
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

function ViewLoadingFallback() {
  return (
    <div className="w-full max-w-[920px] mx-auto py-12 flex items-center justify-center">
      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Loading view...</div>
    </div>
  );
}

export default function App() {
  const { uiTheme, toggleUiTheme } = useUiTheme();
  const [config, setConfig] = useState<MixtapeConfig>(loadInitialConfig);
  const [view, setView] = useState<WorkspaceView>('preview');
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [githubBackdrop, setGithubBackdrop] = useState<'dark' | 'light'>(uiTheme);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'editor' | 'canvas'>('canvas');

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
    const handleHashChange = () => {
      if (window.location.hash.includes('preset=')) {
        const fromHash = decodeConfigFromHash(window.location.hash);
        if (fromHash) {
          setConfig(fromHash);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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
      setConfig((prev) => mergeGitHubSyncIntoConfig(prev, data));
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
    setConfig((prev) => {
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
    setConfig((prev) => ({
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
    setConfig((prev) => {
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
    setConfig((prev) => {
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
    setConfig((prev) => ({
      ...prev,
      hiddenCards: {
        ...(prev.hiddenCards || {}),
        [filename]: true,
      },
      ...(prev.templateId === 'mixtape' && filename === 'spine.svg' ? { showSpine: false } : {}),
    }));
  };

  const handleShowAllCards = () => {
    setConfig((prev) => {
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

  const handleToggleUiTheme = () => {
    const next = uiTheme === 'dark' ? 'light' : 'dark';
    toggleUiTheme();
    setGithubBackdrop(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6fa] text-slate-900 dark:bg-[#080b10] dark:text-slate-100 transition-colors">
      <StudioHeader
        view={view}
        onChangeView={handleChangeView}
        downloadingZip={downloadingZip}
        onDownloadZip={handleDownloadZip}
        uiTheme={uiTheme}
        onToggleUiTheme={handleToggleUiTheme}
      />

      {(storageWarning || actionError) && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 px-3.5 sm:px-6 py-2 border-b text-xs ${
            actionError
              ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200'
              : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="leading-snug">
              {actionError ||
                'Browser storage is full (often caused by a large custom font or avatar). Export your preset JSON or ZIP so changes are not lost on refresh.'}
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => {
              if (actionError) setActionError(null);
              else setStorageWarning(false);
            }}
            className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile / Tablet Pane Switcher (Customize vs Preview/Export) */}
      <div className="lg:hidden sticky top-[93px] md:top-[57px] z-20 px-3.5 py-2 border-b border-slate-200/90 bg-white/95 dark:border-slate-800/80 dark:bg-[#0a0e15]/95 backdrop-blur-xs">
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#0d1117]">
          <button
            type="button"
            onClick={() => switchMobilePane('editor')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              mobilePane === 'editor'
                ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Customize
          </button>
          <button
            type="button"
            onClick={() => switchMobilePane('canvas')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              mobilePane === 'canvas'
                ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {canvasLabel}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        <div className={`${mobilePane === 'editor' ? 'block' : 'hidden'} lg:block lg:shrink-0`}>
          <InspectorPanel
            config={config}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            onOpenGallery={() => setGalleryOpen(true)}
            onChange={setConfig}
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
            mobilePane === 'canvas' ? 'block' : 'hidden'
          } lg:block flex-1 min-w-0 px-3 py-4 sm:px-6 sm:py-7 lg:px-8 lg:py-8`}
        >
          {view === 'preview' && (
            <ReadmePreview
              config={config}
              activeSvgs={activeSvgs}
              linkButtons={linkButtons}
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
            />
          )}

          {view === 'markdown' && (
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

          {view === 'svgs' && (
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

          {view === 'workflow' && (
            <Suspense fallback={<ViewLoadingFallback />}>
              <WorkflowView
                config={config}
                onChange={setConfig}
                onDownloadZip={handleDownloadZip}
              />
            </Suspense>
          )}
        </main>
      </div>

      <StudioFooter />

      {galleryOpen && (
        <Suspense fallback={null}>
          <ThemeGalleryModal
            open={galleryOpen}
            config={config}
            onSelectTemplate={(templateId) => setConfig((prev) => ({ ...prev, templateId }))}
            onClose={() => setGalleryOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
