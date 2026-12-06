import { useEffect, useMemo, useState } from 'react';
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

  return (
    <div className="min-h-screen flex flex-col bg-[#080b10] text-slate-100">
      <StudioHeader
        view={view}
        onChangeView={setView}
        downloadingZip={downloadingZip}
        onDownloadZip={handleDownloadZip}
      />

      <div className="flex-1 flex flex-col lg:flex-row">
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

        <main className="flex-1 lg:h-[calc(100vh-57px)] lg:overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          {view === 'preview' && (
            <ReadmePreview
              config={config}
              activeSvgs={activeSvgs}
              linkButtons={linkButtons}
              githubBackdrop={githubBackdrop}
              onToggleBackdrop={setGithubBackdrop}
              onCopyMarkdown={handleCopyMarkdown}
              copiedMarkdown={copiedMarkdown}
              onSwitchToCode={() => setView('markdown')}
              onSelectTab={setActiveTab}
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
