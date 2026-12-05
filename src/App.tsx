import { useEffect, useMemo, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { DEFAULT_MIXTAPE_CONFIG, MixtapeConfig, ReadmeTemplateId } from './types/mixtape';
import { generateAllSvgs } from './lib/svgGenerators';
import { generateAllHoloSvgs } from './lib/holoSvgGenerators';
import { generateAllMetroSvgs } from './lib/metroSvgGenerators';
import { generateAllSolarSvgs } from './lib/solarSvgGenerators';
import { generateAllGalaxySvgs } from './lib/galaxySvgGenerators';
import { generateAllPixelSvgs } from './lib/pixelSvgGenerators';
import { generateAllSignalSvgs } from './lib/signalSvgGenerators';
import { generateAllCircuitSvgs } from './lib/circuitSvgGenerators';
import { generateThemeLinkButtons } from './lib/linkButtonSvgGenerator';
import { downloadMixtapeZip, generateReadmeMarkdown } from './lib/markdownGenerator';
import { InspectorPanel } from './components/InspectorPanel';
import { ReadmePreview } from './components/ReadmePreview';
import { MarkdownExportView, SvgFilesView } from './components/ExportViews';

type WorkspaceView = 'preview' | 'markdown' | 'svgs';

const STORAGE_KEY = 'mixtape-readme-studio-v2';

function parseTemplateId(val: unknown): ReadmeTemplateId {
  if (
    val === 'holo' ||
    val === 'metro' ||
    val === 'solar' ||
    val === 'galaxy' ||
    val === 'pixel' ||
    val === 'signal' ||
    val === 'circuit' ||
    val === 'mixtape'
  )
    return val;
  return 'mixtape';
}

function loadInitialConfig(): MixtapeConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MIXTAPE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<MixtapeConfig>;
    return {
      ...DEFAULT_MIXTAPE_CONFIG,
      ...parsed,
      templateId: parseTemplateId(parsed.templateId),
      tracks:
        Array.isArray(parsed.tracks) && parsed.tracks.length > 0
          ? parsed.tracks
          : DEFAULT_MIXTAPE_CONFIG.tracks,
      genres:
        Array.isArray(parsed.genres) && parsed.genres.length > 0
          ? parsed.genres
          : DEFAULT_MIXTAPE_CONFIG.genres,
      weeklyBars:
        Array.isArray(parsed.weeklyBars) && parsed.weeklyBars.length === 52
          ? parsed.weeklyBars
          : DEFAULT_MIXTAPE_CONFIG.weeklyBars,
      recentCommits:
        Array.isArray(parsed.recentCommits) && parsed.recentCommits.length > 0
          ? parsed.recentCommits
          : DEFAULT_MIXTAPE_CONFIG.recentCommits,
      pullRequests:
        typeof parsed.pullRequests === 'number'
          ? parsed.pullRequests
          : DEFAULT_MIXTAPE_CONFIG.pullRequests,
      circuitStyleId:
        parsed.circuitStyleId === 'obsidian' || parsed.circuitStyleId === 'cyberpunk'
          ? parsed.circuitStyleId
          : DEFAULT_MIXTAPE_CONFIG.circuitStyleId,
    };
  } catch {
    return DEFAULT_MIXTAPE_CONFIG;
  }
}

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues when large custom avatar data URIs are set
    }
  }, [config]);

  const mixtapeSvgs = useMemo(() => generateAllSvgs(config), [config]);
  const holoSvgs = useMemo(() => generateAllHoloSvgs(config), [config]);
  const metroSvgs = useMemo(() => generateAllMetroSvgs(config), [config]);
  const solarSvgs = useMemo(() => generateAllSolarSvgs(config), [config]);
  const galaxySvgs = useMemo(() => generateAllGalaxySvgs(config), [config]);
  const pixelSvgs = useMemo(() => generateAllPixelSvgs(config), [config]);
  const signalSvgs = useMemo(() => generateAllSignalSvgs(config), [config]);
  const circuitSvgs = useMemo(() => generateAllCircuitSvgs(config), [config]);
  const linkButtons = useMemo(() => generateThemeLinkButtons(config), [config]);
  const markdown = useMemo(() => generateReadmeMarkdown(config), [config]);

  const handleSyncGitHub = async (username: string) => {
    setSyncing(true);
    setSyncError(null);
    setSyncSuccess(null);

    try {
      const res = await fetch(`/api/github/${encodeURIComponent(username)}`);
      const data = await res.json();
      if (!res.ok) {
        setSyncError(data.error || 'Could not sync GitHub profile.');
        return;
      }

      setConfig((prev) => ({
        ...prev,
        username: data.username,
        displayName: data.displayName,
        bio: data.bio,
        location: data.location,
        role: data.role,
        website: data.website || `https://github.com/${data.username}`,
        followers: data.followers,
        repoCount: data.repoCount,
        totalStars: data.totalStars,
        yearsActive: data.yearsActive,
        pullRequests:
          typeof data.pullRequests === 'number' ? data.pullRequests : prev.pullRequests,
        recentCommits:
          Array.isArray(data.recentCommits) && data.recentCommits.length > 0
            ? data.recentCommits
            : prev.recentCommits,
        avatarDataUri: data.avatarDataUri || '',
        nowPlayingIndex: 0,
        tracks: data.tracks.length > 0 ? data.tracks : prev.tracks,
        genres: data.genres.length > 0 ? data.genres : prev.genres,
        currentStreak: data.contributions?.currentStreak ?? prev.currentStreak,
        longestStreak: data.contributions?.longestStreak ?? prev.longestStreak,
        totalContributions: data.contributions?.totalContributions ?? prev.totalContributions,
        weeklyBars:
          Array.isArray(data.contributions?.weeklyBars) &&
          data.contributions.weeklyBars.length === 52
            ? data.contributions.weeklyBars
            : prev.weeklyBars,
      }));

      setSyncSuccess(`Synced @${data.username} (${data.tracks.length} tracks loaded).`);
    } catch {
      setSyncError('Network error while contacting GitHub sync service.');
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
      await downloadMixtapeZip(config);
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
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080b10] text-slate-100">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 h-[57px] border-b border-slate-800/90 bg-[#0d1117]/95 backdrop-blur-xs">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setView('preview');
          }}
          className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0"
        >
          Mixtape Studio
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium">
          {(
            [
              { id: 'preview', label: 'Preview' },
              { id: 'markdown', label: 'Markdown' },
              { id: 'svgs', label: 'SVG Files' },
            ] as const
          ).map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`relative py-4 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-slate-100' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-sky-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={downloadingZip}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {downloadingZip ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download Bundle
          </button>
        </div>
      </header>

      {/* Main 2-Column Studio Workspace */}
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
              mixtapeSvgs={mixtapeSvgs}
              holoSvgs={holoSvgs}
              metroSvgs={metroSvgs}
              solarSvgs={solarSvgs}
              galaxySvgs={galaxySvgs}
              pixelSvgs={pixelSvgs}
              signalSvgs={signalSvgs}
              circuitSvgs={circuitSvgs}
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
              mixtapeSvgs={mixtapeSvgs}
              holoSvgs={holoSvgs}
              metroSvgs={metroSvgs}
              solarSvgs={solarSvgs}
              galaxySvgs={galaxySvgs}
              pixelSvgs={pixelSvgs}
              signalSvgs={signalSvgs}
              circuitSvgs={circuitSvgs}
              linkButtons={linkButtons}
            />
          )}
        </main>
      </div>
    </div>
  );
}
