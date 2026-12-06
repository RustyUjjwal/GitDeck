import { useEffect, useMemo, useState } from 'react';
import { Eye, SlidersHorizontal } from 'lucide-react';
import { MarkdownExportView } from './components/export/MarkdownExportView';
import { SvgFilesView } from './components/export/SvgFilesView';
import { WorkflowView } from './components/export/WorkflowView';
import { InspectorPanel } from './components/inspector/InspectorPanel';
import { ThemeGalleryModal } from './components/inspector/ThemeGalleryModal';
import { StudioHeader } from './components/layout/StudioHeader';
import { ReadmePreview } from './components/preview/ReadmePreview';
import { getConfigForColorScheme } from './config/adaptiveTheme';
import {
  clearSavedConfig,
  decodeConfigFromHash,
  DEFAULT_MIXTAPE_CONFIG,
  getOrderedCardFilenames,
  loadInitialConfig,
  saveConfig,
} from './config/defaults';
import { TEMPLATE_REGISTRY } from './config/templates';
import { downloadSingleSvg, downloadTemplateZip } from './export/bundle';
import { generateReadmeMarkdown } from './export/markdown';
import { fetchGitHubProfile, mergeGitHubSyncIntoConfig } from './services/githubClient';
import { generateActiveTemplateSvgs, generateThemeLinkButtons } from './templates';
import { EditorTab, MixtapeConfig, WorkspaceView } from './types/studio';

export default function App() {
  const [config, setConfig] = useState<MixtapeConfig>(loadInitialConfig);
  const [view, setView] = useState<WorkspaceView>('preview');
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [githubBackdrop, setGithubBackdrop] = useState<'dark' | 'light'>('dark');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'editor' | 'canvas'>('canvas');

  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncSuccess, setSyncSuccess] = useState<string | null>(null);

  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);

  useEffect(() => {
    saveConfig(config);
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

  const activeSvgs = useMemo(
    () => generateActiveTemplateSvgs(effectivePreviewConfig),
    [effectivePreviewConfig]
  );
  const linkButtons = useMemo(
    () => generateThemeLinkButtons(effectivePreviewConfig),
    [effectivePreviewConfig]
  );
  const markdown = useMemo(() => generateReadmeMarkdown(config), [config]);

  const handleSyncGitHub = async (username: string) => {
    setSyncing(true);
    setSyncError(null);
    setSyncSuccess(null);

    try {
      const data = await fetchGitHubProfile(username);
      setConfig((prev) => mergeGitHubSyncIntoConfig(prev, data));
      setSyncSuccess(`Synced @${data.username} (${data.tracks.length} tracks loaded).`);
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

  const handleCopyMarkdown = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopiedMarkdown(true);
    window.setTimeout(() => setCopiedMarkdown(false), 1800);
  };

  const handleDownloadZip = async () => {
    if (downloadingZip) return;
    setDownloadingZip(true);
    try {
      await downloadTemplateZip(config);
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
      const target = idx + delta;
      if (idx === -1 || target < 0 || target >= currentOrder.length) return prev;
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

  const handleChangeView = (nextView: WorkspaceView) => {
    setView(nextView);
    setMobilePane('canvas');
  };

  const handleSelectTabFromPreview = (tab: EditorTab) => {
    setActiveTab(tab);
    setMobilePane('editor');
  };

  const canvasLabel =
    view === 'preview'
      ? 'Live Preview'
      : view === 'markdown'
        ? 'Markdown'
        : view === 'svgs'
          ? 'SVG Files'
          : 'Auto-Update';

  return (
    <div className="min-h-screen flex flex-col bg-[#080b10] text-slate-100">
      <StudioHeader
        view={view}
        onChangeView={handleChangeView}
        downloadingZip={downloadingZip}
        onDownloadZip={handleDownloadZip}
      />

      {/* Mobile / Tablet Pane Switcher (Customize vs Preview/Export) */}
      <div className="lg:hidden sticky top-[93px] md:top-[57px] z-20 px-3.5 py-2 border-b border-slate-800/80 bg-[#0a0e15]/95 backdrop-blur-xs">
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-800 bg-[#0d1117] p-1">
          <button
            type="button"
            onClick={() => setMobilePane('editor')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              mobilePane === 'editor'
                ? 'bg-slate-800 text-slate-100 shadow-2xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Customize
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('canvas')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              mobilePane === 'canvas'
                ? 'bg-slate-800 text-slate-100 shadow-2xs'
                : 'text-slate-400 hover:text-slate-200'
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
            onResetDefault={handleResetDefault}
          />
        </div>

        <main
          className={`${
            mobilePane === 'canvas' ? 'block' : 'hidden'
          } lg:block flex-1 lg:h-[calc(100vh-57px)] lg:overflow-y-auto px-3 py-4 sm:px-6 sm:py-7 lg:px-8 lg:py-8`}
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
            <MarkdownExportView
              config={config}
              markdown={markdown}
              onCopyMarkdown={handleCopyMarkdown}
              copiedMarkdown={copiedMarkdown}
              onDownloadZip={handleDownloadZip}
            />
          )}

          {view === 'svgs' && (
            <SvgFilesView
              config={config}
              activeSvgs={activeSvgs}
              linkButtons={linkButtons}
              githubBackdrop={githubBackdrop}
              onToggleBackdrop={setGithubBackdrop}
            />
          )}

          {view === 'workflow' && (
            <WorkflowView
              config={config}
              onChange={setConfig}
              onDownloadZip={handleDownloadZip}
            />
          )}
        </main>
      </div>

      <ThemeGalleryModal
        open={galleryOpen}
        config={config}
        onSelectTemplate={(templateId) => setConfig((prev) => ({ ...prev, templateId }))}
        onClose={() => setGalleryOpen(false)}
      />
    </div>
  );
}
