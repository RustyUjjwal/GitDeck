import { useEffect, useMemo, useState } from 'react';
import { MarkdownExportView } from './components/export/MarkdownExportView';
import { SvgFilesView } from './components/export/SvgFilesView';
import { WorkflowView } from './components/export/WorkflowView';
import { InspectorPanel } from './components/inspector/InspectorPanel';
import { StudioHeader } from './components/layout/StudioHeader';
import { ReadmePreview } from './components/preview/ReadmePreview';
import {
  clearSavedConfig,
  decodeConfigFromHash,
  DEFAULT_MIXTAPE_CONFIG,
  loadInitialConfig,
  saveConfig,
} from './config/defaults';
import { downloadTemplateZip } from './export/bundle';
import { generateReadmeMarkdown } from './export/markdown';
import { fetchGitHubProfile, mergeGitHubSyncIntoConfig } from './services/githubClient';
import { generateActiveTemplateSvgs, generateThemeLinkButtons } from './templates';
import { MixtapeConfig, WorkspaceView } from './types/studio';

export default function App() {
  const [config, setConfig] = useState<MixtapeConfig>(loadInitialConfig);
  const [view, setView] = useState<WorkspaceView>('preview');
  const [githubBackdrop, setGithubBackdrop] = useState<'dark' | 'light'>('dark');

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

  const activeSvgs = useMemo(() => generateActiveTemplateSvgs(config), [config]);
  const linkButtons = useMemo(() => generateThemeLinkButtons(config), [config]);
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
    </div>
  );
}
