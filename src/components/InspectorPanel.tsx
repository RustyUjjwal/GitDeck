import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Disc3,
  AlertCircle,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CIRCUIT_STYLE_PRESETS,
  CircuitStyleId,
  LANGUAGE_COLOR_MAP,
  MixtapeConfig,
  ReadmeTemplateId,
  THEME_PRESETS,
  ThemePresetId,
} from '../types/mixtape';

type EditorTab = 'profile' | 'tracks' | 'genres' | 'activity' | 'style';

interface TemplateUiMeta {
  tabs: { id: EditorTab; label: string }[];
  bioLabel: string;
  avatarLabel: string;
  avatarHelp: string;
  showTapeEdition: boolean;
  showYearsActive: boolean;
  showLocationRole: boolean;
  showAvatar: boolean;
  showWeeklyCurve: boolean;
  tracksHint: string;
  addTrackLabel: string;
  trackPrefix: string;
  showNowSpinning: boolean;
  addGenreLabel: string;
  streakLabel: string;
  longestLabel: string;
  totalLabel: string;
  curveLabel: string;
  motionLabel: string;
}

const TEMPLATE_UI_META: Record<ReadmeTemplateId, TemplateUiMeta> = {
  mixtape: {
    tabs: [
      { id: 'profile', label: 'Profile' },
      { id: 'tracks', label: 'Tracks' },
      { id: 'genres', label: 'Genres' },
      { id: 'activity', label: 'Activity' },
      { id: 'style', label: 'Style' },
    ],
    bioLabel: 'Bio / Liner Notes',
    avatarLabel: 'Cassette & Liner Notes Avatar',
    avatarHelp:
      'Embedded directly as base64 inside your cassette and liner notes SVGs so GitHub always displays it cleanly.',
    showTapeEdition: true,
    showYearsActive: true,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 8 appear on the Cassette Deck; top 6 appear in Side B.',
    addTrackLabel: 'Add Track',
    trackPrefix: '',
    showNowSpinning: true,
    addGenreLabel: 'Add Language',
    streakLabel: 'On Repeat',
    longestLabel: 'Longest Play',
    totalLabel: 'Plays / Year',
    curveLabel: '52-Week Equalizer Curve',
    motionLabel: 'Animate spinning cassette reels',
  },
  holo: {
    tabs: [
      { id: 'profile', label: 'Collector' },
      { id: 'tracks', label: 'Cards' },
      { id: 'genres', label: 'Powers' },
      { id: 'activity', label: 'Season' },
    ],
    bioLabel: 'Collector Bio',
    avatarLabel: 'Collector Card Artwork',
    avatarHelp:
      'Embedded directly as base64 inside your holographic trading card and collector bio SVGs.',
    showTapeEdition: false,
    showYearsActive: true,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 4 repositories appear in the Card 01–04 holographic grid.',
    addTrackLabel: 'Add Card',
    trackPrefix: 'CARD ',
    showNowSpinning: false,
    addGenreLabel: 'Add Power',
    streakLabel: 'Current Streak',
    longestLabel: 'Best Streak',
    totalLabel: 'Contributions',
    curveLabel: '52-Week Season Curve',
    motionLabel: 'Animate card tilt, foil shimmer & peak glow',
  },
  metro: {
    tabs: [
      { id: 'profile', label: 'Interchange' },
      { id: 'tracks', label: 'Stations' },
      { id: 'genres', label: 'Lines' },
      { id: 'activity', label: 'Timetable' },
    ],
    bioLabel: 'Interchange Bio',
    avatarLabel: 'Interchange Hub Avatar',
    avatarHelp:
      'Embedded directly as base64 inside your central metro hub and interchange card SVGs.',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 8 appear as stops on the Metro Map; top 4 appear in Station 01–04.',
    addTrackLabel: 'Add Station',
    trackPrefix: 'STATION ',
    showNowSpinning: false,
    addGenreLabel: 'Add Line',
    streakLabel: 'Running Now',
    longestLabel: 'Longest Service',
    totalLabel: 'Trips / Year',
    curveLabel: '52-Week Timetable Curve',
    motionLabel: 'Animate moving metro trains & timetable pulses',
  },
  solar: {
    tabs: [
      { id: 'profile', label: 'The Sun' },
      { id: 'tracks', label: 'Moons' },
      { id: 'genres', label: 'Planets' },
      { id: 'activity', label: 'Orbit Log' },
    ],
    bioLabel: 'Solar Bio',
    avatarLabel: 'Sun Center Avatar',
    avatarHelp:
      'Embedded directly as base64 inside your central sun avatar and profile card SVGs.',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 5 orbit as moons in the Solar System; top 4 appear in Moon 01–04.',
    addTrackLabel: 'Add Moon',
    trackPrefix: 'MOON ',
    showNowSpinning: false,
    addGenreLabel: 'Add Planet',
    streakLabel: 'Days in Orbit',
    longestLabel: 'Longest Orbit',
    totalLabel: 'Revolutions',
    curveLabel: '52-Week Orbit Curve',
    motionLabel: 'Animate orbiting planets, moons & twinkling stars',
  },
  galaxy: {
    tabs: [
      { id: 'profile', label: 'Galaxy' },
      { id: 'tracks', label: 'Stars' },
      { id: 'genres', label: 'Arms' },
      { id: 'activity', label: 'Stats' },
    ],
    bioLabel: 'Subtitle / Tagline',
    avatarLabel: 'Avatar',
    avatarHelp: '',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: false,
    showAvatar: false,
    showWeeklyCurve: false,
    tracksHint: 'Top 8 plot as stars in the galaxy; top 4 appear in Brightest Stars.',
    addTrackLabel: 'Add Star',
    trackPrefix: 'STAR ',
    showNowSpinning: false,
    addGenreLabel: 'Add Arm',
    streakLabel: 'Current Streak',
    longestLabel: 'Longest Streak',
    totalLabel: 'Yearly Contribs',
    curveLabel: '52-Week Activity Curve',
    motionLabel: 'Animate spiral galaxy rotation & star twinkle',
  },
  pixel: {
    tabs: [
      { id: 'profile', label: 'Room' },
      { id: 'tracks', label: 'Projects' },
      { id: 'genres', label: 'Shelf' },
      { id: 'activity', label: 'Activity' },
    ],
    bioLabel: 'About Bio',
    avatarLabel: 'Pixel Studio Avatar',
    avatarHelp:
      'Embedded directly as base64 inside your crisp white-framed Pixel Studio About card.',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 4 projects appear with unique 8x8 pixel-art sprites in > PROJECTS.',
    addTrackLabel: 'Add Project',
    trackPrefix: 'PRJ ',
    showNowSpinning: false,
    addGenreLabel: 'Add Book',
    streakLabel: 'Current Streak',
    longestLabel: 'Best Streak',
    totalLabel: 'This Year',
    curveLabel: '52-Week Pixel Activity Curve',
    motionLabel: 'Animate scrolling TV commits, stars & cat tail',
  },
  signal: {
    tabs: [
      { id: 'profile', label: 'Identity' },
      { id: 'tracks', label: 'Projects' },
      { id: 'genres', label: 'Spectrum' },
      { id: 'activity', label: 'Energy' },
    ],
    bioLabel: 'Identity Bio',
    avatarLabel: 'Halftone Portrait Avatar',
    avatarHelp:
      'Embedded directly as base64 and rendered through a halftone dot-matrix blueprint screen in your Living Identity hero SVG.',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 4 appear in Constellation, Launch Sequence, and the 4-column table.',
    addTrackLabel: 'Add Node',
    trackPrefix: 'NODE ',
    showNowSpinning: false,
    addGenreLabel: 'Add Tool',
    streakLabel: 'Current Streak',
    longestLabel: 'Longest Streak',
    totalLabel: 'Contributions',
    curveLabel: '52-Week Contribution Energy',
    motionLabel: 'Animate blueprint scanner, rings & star energy',
  },
  circuit: {
    tabs: [
      { id: 'profile', label: 'Core' },
      { id: 'tracks', label: 'Modules' },
      { id: 'genres', label: 'Signal Bus' },
      { id: 'activity', label: 'Clock' },
      { id: 'style', label: 'Style' },
    ],
    bioLabel: 'System Bio',
    avatarLabel: 'Silicon Die Avatar',
    avatarHelp:
      'Embedded directly as base64 inside your chamfered Processor Core silicon die SVG.',
    showTapeEdition: false,
    showYearsActive: false,
    showLocationRole: true,
    showAvatar: true,
    showWeeklyCurve: true,
    tracksHint: 'Top 6 wire directly to the hero circuit endpoints; top 4 mount as IC chips below.',
    addTrackLabel: 'Add Module',
    trackPrefix: 'MOD-',
    showNowSpinning: false,
    addGenreLabel: 'Add Bus',
    streakLabel: 'Current Streak',
    longestLabel: 'Peak Streak',
    totalLabel: 'Annual Cycles',
    curveLabel: '52-Week Clock Signal',
    motionLabel: 'Animate PCB traces, laptop code & signal pulses',
  },
};

interface InspectorPanelProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onSyncGitHub: (username: string) => Promise<void>;
  syncing: boolean;
  syncError: string | null;
  syncSuccess: string | null;
  onResetDefault: () => void;
}

const INPUT_CLASS =
  'w-full rounded-md border border-slate-700/80 bg-[#11151d] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors';

const LABEL_CLASS = 'block text-xs font-medium text-slate-400 mb-1.5';

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  config,
  onChange,
  onSyncGitHub,
  syncing,
  syncError,
  syncSuccess,
  onResetDefault,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [syncInput, setSyncInput] = useState(config.username);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSyncSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syncInput.trim() || syncing) return;
    onSyncGitHub(syncInput.trim());
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const result = reader.result;
        onChange((prev) => ({ ...prev, avatarDataUri: result }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const uiMeta = TEMPLATE_UI_META[config.templateId];
  const tabs = uiMeta.tabs;
  const effectiveTab: EditorTab = tabs.some((t) => t.id === activeTab)
    ? activeTab
    : tabs[0].id;

  const moveTrack = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.tracks.length) return;
    onChange((prev) => {
      const next = [...prev.tracks];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      let nextNowPlaying = prev.nowPlayingIndex;
      if (prev.nowPlayingIndex === index) nextNowPlaying = target;
      else if (prev.nowPlayingIndex === target) nextNowPlaying = index;
      return { ...prev, tracks: next, nowPlayingIndex: nextNowPlaying };
    });
  };

  const addTrack = () => {
    onChange((prev) => ({
      ...prev,
      tracks: [
        ...prev.tracks,
        {
          id: `track-${Date.now()}`,
          name: 'new-repository',
          description: 'Short description of your repository',
          stars: 0,
          language: 'TypeScript',
          languageColor: '#3178c6',
          url: `https://github.com/${prev.username}/new-repository`,
        },
      ],
    }));
  };

  const normalizeGenres = () => {
    onChange((prev) => {
      const total = prev.genres.reduce((s, g) => s + Math.max(0, g.percent), 0);
      if (total <= 0) return prev;
      const scaled = prev.genres.map((g) => ({
        ...g,
        percent: Math.max(1, Math.round((g.percent / total) * 100)),
      }));
      return { ...prev, genres: scaled };
    });
  };

  const applyBarPreset = (pattern: 'steady' | 'ramp' | 'peaks') => {
    const next = Array.from({ length: 52 }, (_, i) => {
      if (pattern === 'steady') return Math.max(1, Math.round(4 + Math.sin(i * 0.45) * 3));
      if (pattern === 'ramp') return Math.round(((i + 2) / 52) * 10 + ((i * 7) % 3));
      return i % 5 === 0 ? 11 : i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 1;
    });
    onChange((prev) => ({ ...prev, weeklyBars: next }));
  };

  return (
    <aside className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800/90 bg-[#0d1117] lg:w-[400px] xl:w-[420px] shrink-0 lg:h-[calc(100vh-57px)]">
      {/* GitHub Sync Header Block */}
      <div className="p-4 border-b border-slate-800/80">
        <label htmlFor="gh-sync-input" className="block text-xs font-semibold text-slate-300 mb-2">
          Sync Live GitHub Profile
        </label>
        <form onSubmit={handleSyncSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-500">
              @
            </span>
            <input
              id="gh-sync-input"
              type="text"
              value={syncInput}
              onChange={(e) => setSyncInput(e.target.value)}
              placeholder="GitHub username"
              className="w-full rounded-md border border-slate-700/80 bg-[#11151d] pl-7 pr-3 py-2 text-sm font-mono text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
          <button
            type="submit"
            disabled={syncing || !syncInput.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {syncing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Syncing
              </>
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5" />
                Sync
              </>
            )}
          </button>
        </form>

        {syncError && (
          <div className="mt-2.5 flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-xs text-rose-300">
            <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <span>{syncError}</span>
          </div>
        )}
        {syncSuccess && !syncError && (
          <div className="mt-2.5 flex items-start gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <span>{syncSuccess}</span>
          </div>
        )}
      </div>

      {/* README Template Selector */}
      <div className="px-4 py-3 border-b border-slate-800/80">
        <span className="block text-xs font-semibold text-slate-300 mb-2">
          README Template
        </span>
        <div
          role="radiogroup"
          aria-label="Choose README template"
          className="grid grid-cols-2 gap-1.5 rounded-lg bg-[#141923] p-1"
        >
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'mixtape'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'mixtape' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'mixtape'
                ? 'bg-sky-500 text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mixtape
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'holo'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'holo' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'holo'
                ? 'bg-fuchsia-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Holo Card
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'metro'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'metro' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'metro'
                ? 'bg-blue-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Metro
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'solar'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'solar' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'solar'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Solar System
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'galaxy'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'galaxy' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'galaxy'
                ? 'bg-indigo-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Repo Galaxy
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'pixel'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'pixel' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'pixel'
                ? 'bg-emerald-500 text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Pixel Studio
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'signal'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'signal' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'signal'
                ? 'bg-blue-400 text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Living Signal
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={config.templateId === 'circuit'}
            onClick={() => onChange((prev) => ({ ...prev, templateId: 'circuit' }))}
            className={`rounded-md py-2 px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              config.templateId === 'circuit'
                ? 'bg-[#42e8e0] text-slate-950 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Cyber Circuit
          </button>
        </div>
      </div>

      {/* Editor Section Tabs */}
      <div className="px-4 pt-3 pb-2 border-b border-slate-800/80">
        <div
          role="tablist"
          aria-label="Template editor sections"
          className={`grid gap-1 rounded-lg bg-[#141923] p-1 ${
            tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {tabs.map((tab) => {
            const active = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md py-1.5 px-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-slate-800 text-slate-100 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Editor Fields */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {effectiveTab === 'profile' && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLASS} htmlFor="field-name">
                  Display Name
                </label>
                <input
                  id="field-name"
                  type="text"
                  value={config.displayName}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, displayName: e.target.value }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="field-username">
                  GitHub Handle
                </label>
                <input
                  id="field-username"
                  type="text"
                  value={config.username}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, username: e.target.value }))
                  }
                  className={`${INPUT_CLASS} font-mono`}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLASS} htmlFor="field-bio">
                {uiMeta.bioLabel}
              </label>
              <textarea
                id="field-bio"
                rows={2}
                value={config.bio}
                onChange={(e) => onChange((prev) => ({ ...prev, bio: e.target.value }))}
                className={`${INPUT_CLASS} resize-none`}
              />
            </div>

            {uiMeta.showTapeEdition ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-edition">
                      Cassette Label Tag
                    </label>
                    <input
                      id="field-edition"
                      type="text"
                      value={config.tapeEdition}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, tapeEdition: e.target.value }))
                      }
                      className={`${INPUT_CLASS} font-mono`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-location">
                      Location
                    </label>
                    <input
                      id="field-location"
                      type="text"
                      value={config.location}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, location: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-role">
                      Role / Status
                    </label>
                    <input
                      id="field-role"
                      type="text"
                      value={config.role}
                      onChange={(e) => onChange((prev) => ({ ...prev, role: e.target.value }))}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-website">
                      Website URL
                    </label>
                    <input
                      id="field-website"
                      type="url"
                      value={config.website}
                      placeholder="https://..."
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, website: e.target.value }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {uiMeta.showLocationRole && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS} htmlFor="field-location">
                        Location
                      </label>
                      <input
                        id="field-location"
                        type="text"
                        value={config.location}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, location: e.target.value }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS} htmlFor="field-role">
                        Role / Status
                      </label>
                      <input
                        id="field-role"
                        type="text"
                        value={config.role}
                        onChange={(e) => onChange((prev) => ({ ...prev, role: e.target.value }))}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className={LABEL_CLASS} htmlFor="field-website">
                    Website URL
                  </label>
                  <input
                    id="field-website"
                    type="url"
                    value={config.website}
                    placeholder="https://..."
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, website: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </>
            )}

            <div className="pt-2 border-t border-slate-800/80">
              <span className="block text-xs font-medium text-slate-400 mb-2">
                Profile Stats
              </span>
              <div
                className={`grid gap-3 ${
                  uiMeta.showYearsActive || config.templateId === 'pixel'
                    ? 'grid-cols-2'
                    : 'grid-cols-3'
                }`}
              >
                <div>
                  <label className={LABEL_CLASS} htmlFor="field-followers">
                    Followers
                  </label>
                  <input
                    id="field-followers"
                    type="number"
                    min={0}
                    value={config.followers}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        followers: Math.max(0, parseInt(e.target.value, 10) || 0),
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="field-repos">
                    Repositories
                  </label>
                  <input
                    id="field-repos"
                    type="number"
                    min={0}
                    value={config.repoCount}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        repoCount: Math.max(0, parseInt(e.target.value, 10) || 0),
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="field-stars">
                    Total Stars
                  </label>
                  <input
                    id="field-stars"
                    type="number"
                    min={0}
                    value={config.totalStars}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        totalStars: Math.max(0, parseInt(e.target.value, 10) || 0),
                      }))
                    }
                    className={`${INPUT_CLASS} font-mono tabular-nums`}
                  />
                </div>
                {uiMeta.showYearsActive && (
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-years">
                      Years on GitHub
                    </label>
                    <input
                      id="field-years"
                      type="number"
                      min={1}
                      max={25}
                      value={config.yearsActive}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          yearsActive: Math.max(1, parseInt(e.target.value, 10) || 1),
                        }))
                      }
                      className={`${INPUT_CLASS} font-mono tabular-nums`}
                    />
                  </div>
                )}
                {config.templateId === 'pixel' && (
                  <div>
                    <label className={LABEL_CLASS} htmlFor="field-prs">
                      Pull Requests
                    </label>
                    <input
                      id="field-prs"
                      type="number"
                      min={0}
                      value={config.pullRequests ?? 0}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          pullRequests: Math.max(0, parseInt(e.target.value, 10) || 0),
                        }))
                      }
                      className={`${INPUT_CLASS} font-mono tabular-nums`}
                    />
                  </div>
                )}
              </div>
            </div>

            {config.templateId === 'pixel' && (
              <div className="pt-2 border-t border-slate-800/80">
                <label className={LABEL_CLASS} htmlFor="field-recent-commits">
                  Monitor Commit Feed (one per line)
                </label>
                <textarea
                  id="field-recent-commits"
                  rows={4}
                  value={(config.recentCommits || []).join('\n')}
                  onChange={(e) => {
                    const lines = e.target.value.split('\n');
                    onChange((prev) => ({ ...prev, recentCommits: lines }));
                  }}
                  placeholder="repo: feat: add new feature"
                  className={`${INPUT_CLASS} font-mono text-xs leading-relaxed resize-y`}
                />
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Continuously scrolls on the pixel TV monitor. Syncing your GitHub profile above loads your latest real public commits.
                </p>
              </div>
            )}

            {uiMeta.showAvatar && (
              <div className="pt-2 border-t border-slate-800/80">
                <span className="block text-xs font-medium text-slate-400 mb-2">
                  {uiMeta.avatarLabel}
                </span>
                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload Image
                  </button>
                  {config.avatarDataUri && (
                    <button
                      type="button"
                      onClick={() => onChange((prev) => ({ ...prev, avatarDataUri: '' }))}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-xs text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">{uiMeta.avatarHelp}</p>
              </div>
            )}

            {config.templateId !== 'mixtape' && config.templateId !== 'circuit' && (
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
                  <span className="text-xs text-slate-300">{uiMeta.motionLabel}</span>
                  <input
                    type="checkbox"
                    checked={config.animateReels}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
                    }
                    className="h-4 w-4 accent-sky-500 rounded cursor-pointer"
                  />
                </label>

                <button
                  type="button"
                  onClick={onResetDefault}
                  className="w-full rounded-md border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  Reset to Default Template
                </button>
              </div>
            )}
          </>
        )}

        {effectiveTab === 'tracks' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-400">{uiMeta.tracksHint}</p>
              <button
                type="button"
                onClick={addTrack}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#141923] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                {uiMeta.addTrackLabel}
              </button>
            </div>

            {config.tracks.map((track, idx) => {
              const isPlaying = uiMeta.showNowSpinning && idx === config.nowPlayingIndex;
              return (
                <div
                  key={track.id}
                  className={`rounded-lg border p-3 space-y-2.5 transition-colors ${
                    isPlaying
                      ? 'border-amber-500/40 bg-amber-500/[0.04]'
                      : 'border-slate-800 bg-[#11151d]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        {uiMeta.trackPrefix}
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {uiMeta.showNowSpinning && (
                        <button
                          type="button"
                          onClick={() =>
                            onChange((prev) => ({ ...prev, nowPlayingIndex: idx }))
                          }
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                            isPlaying
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                          }`}
                        >
                          <Disc3 className="h-3 w-3" />
                          {isPlaying ? 'Now Spinning' : 'Set Spinning'}
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Move track up"
                        disabled={idx === 0}
                        onClick={() => moveTrack(idx, -1)}
                        className="p-1 text-slate-400 hover:text-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move track down"
                        disabled={idx === config.tracks.length - 1}
                        onClick={() => moveTrack(idx, 1)}
                        className="p-1 text-slate-400 hover:text-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete track"
                        disabled={config.tracks.length <= 1}
                        onClick={() =>
                          onChange((prev) => {
                            const next = prev.tracks.filter((_, i) => i !== idx);
                            return {
                              ...prev,
                              tracks: next,
                              nowPlayingIndex: Math.min(
                                prev.nowPlayingIndex,
                                Math.max(0, next.length - 1)
                              ),
                            };
                          })
                        }
                        className="p-1 text-slate-400 hover:text-rose-400 disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={track.name}
                    placeholder="Repository name"
                    onChange={(e) => {
                      const val = e.target.value;
                      onChange((prev) => ({
                        ...prev,
                        tracks: prev.tracks.map((t, i) =>
                          i === idx ? { ...t, name: val } : t
                        ),
                      }));
                    }}
                    className={`${INPUT_CLASS} py-1.5 text-xs font-semibold`}
                  />

                  <input
                    type="text"
                    value={track.description}
                    placeholder="Short description"
                    onChange={(e) => {
                      const val = e.target.value;
                      onChange((prev) => ({
                        ...prev,
                        tracks: prev.tracks.map((t, i) =>
                          i === idx ? { ...t, description: val } : t
                        ),
                      }));
                    }}
                    className={`${INPUT_CLASS} py-1.5 text-xs`}
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <select
                        value={track.language}
                        onChange={(e) => {
                          const lang = e.target.value;
                          const color = LANGUAGE_COLOR_MAP[lang] || '#8b949e';
                          onChange((prev) => ({
                            ...prev,
                            tracks: prev.tracks.map((t, i) =>
                              i === idx ? { ...t, language: lang, languageColor: color } : t
                            ),
                          }));
                        }}
                        className={`${INPUT_CLASS} py-1.5 text-xs`}
                      >
                        {Object.keys(LANGUAGE_COLOR_MAP).map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                        {!LANGUAGE_COLOR_MAP[track.language] && (
                          <option value={track.language}>{track.language}</option>
                        )}
                      </select>
                    </div>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-amber-400">
                        ★
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={track.stars}
                        onChange={(e) => {
                          const stars = Math.max(0, parseInt(e.target.value, 10) || 0);
                          onChange((prev) => ({
                            ...prev,
                            tracks: prev.tracks.map((t, i) =>
                              i === idx ? { ...t, stars } : t
                            ),
                          }));
                        }}
                        className={`${INPUT_CLASS} py-1.5 pl-6 text-xs font-mono tabular-nums`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {effectiveTab === 'genres' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={normalizeGenres}
                className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
              >
                Normalize to 100%
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    genres: [
                      ...prev.genres,
                      { name: 'Python', percent: 10, color: '#3572a5' },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#141923] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {uiMeta.addGenreLabel}
              </button>
            </div>

            {config.genres.map((genre, idx) => (
              <div
                key={`${genre.name}-${idx}`}
                className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#11151d]/70 p-2.5"
              >
                <input
                  type="color"
                  aria-label={`${genre.name} color`}
                  value={genre.color}
                  onChange={(e) => {
                    const color = e.target.value;
                    onChange((prev) => ({
                      ...prev,
                      genres: prev.genres.map((g, i) =>
                        i === idx ? { ...g, color } : g
                      ),
                    }));
                  }}
                  className="h-7 w-7 shrink-0 cursor-pointer rounded border border-slate-700 bg-transparent p-0.5"
                />
                <input
                  type="text"
                  value={genre.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    onChange((prev) => ({
                      ...prev,
                      genres: prev.genres.map((g, i) =>
                        i === idx
                          ? {
                              ...g,
                              name,
                              color: LANGUAGE_COLOR_MAP[name] || g.color,
                            }
                          : g
                      ),
                    }));
                  }}
                  className={`${INPUT_CLASS} py-1.5 text-xs flex-1`}
                />
                <div className="relative w-20 shrink-0">
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={genre.percent}
                    onChange={(e) => {
                      const percent = Math.min(
                        100,
                        Math.max(1, parseInt(e.target.value, 10) || 1)
                      );
                      onChange((prev) => ({
                        ...prev,
                        genres: prev.genres.map((g, i) =>
                          i === idx ? { ...g, percent } : g
                        ),
                      }));
                    }}
                    className={`${INPUT_CLASS} py-1.5 pr-6 text-xs font-mono tabular-nums`}
                  />
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                    %
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Remove language"
                  disabled={config.genres.length <= 1}
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      genres: prev.genres.filter((_, i) => i !== idx),
                    }))
                  }
                  className="p-1.5 text-slate-400 hover:text-rose-400 disabled:opacity-30 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {effectiveTab === 'activity' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className={LABEL_CLASS} htmlFor="field-streak">
                  {uiMeta.streakLabel}
                </label>
                <input
                  id="field-streak"
                  type="number"
                  min={0}
                  value={config.currentStreak}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      currentStreak: Math.max(0, parseInt(e.target.value, 10) || 0),
                    }))
                  }
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="field-longest">
                  {uiMeta.longestLabel}
                </label>
                <input
                  id="field-longest"
                  type="number"
                  min={0}
                  value={config.longestStreak}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      longestStreak: Math.max(0, parseInt(e.target.value, 10) || 0),
                    }))
                  }
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="field-total">
                  {uiMeta.totalLabel}
                </label>
                <input
                  id="field-total"
                  type="number"
                  min={0}
                  value={config.totalContributions}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      totalContributions: Math.max(0, parseInt(e.target.value, 10) || 0),
                    }))
                  }
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>
            </div>

            {uiMeta.showWeeklyCurve && (
              <div className="pt-2 border-t border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    {uiMeta.curveLabel}
                  </span>
                  <div className="flex items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => applyBarPreset('ramp')}
                      className="text-sky-400 hover:text-sky-300 cursor-pointer"
                    >
                      Rising
                    </button>
                    <span className="text-slate-600">·</span>
                    <button
                      type="button"
                      onClick={() => applyBarPreset('steady')}
                      className="text-sky-400 hover:text-sky-300 cursor-pointer"
                    >
                      Steady
                    </button>
                    <span className="text-slate-600">·</span>
                    <button
                      type="button"
                      onClick={() => applyBarPreset('peaks')}
                      className="text-sky-400 hover:text-sky-300 cursor-pointer"
                    >
                      Spikes
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500">
                  Click any week bar below to cycle its intensity, or sync your GitHub username above to pull your real 52-week calendar.
                </p>

                <div className="flex items-end gap-[2px] h-20 rounded-lg border border-slate-800 bg-[#11151d] p-2">
                  {config.weeklyBars.map((val, i) => {
                    const maxVal = Math.max(1, ...config.weeklyBars);
                    const pct = Math.max(8, Math.round((val / maxVal) * 100));
                    return (
                      <button
                        key={i}
                        type="button"
                        title={`Week ${i + 1}: ${val}`}
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            weeklyBars: prev.weeklyBars.map((v, idx) =>
                              idx === i ? (v >= 10 ? 0 : v + 3) : v
                            ),
                          }))
                        }
                        className="flex-1 h-full flex items-end group cursor-pointer"
                      >
                        <span
                          style={{ height: `${pct}%` }}
                          className="w-full rounded-t-[1px] bg-sky-400/75 group-hover:bg-amber-400 transition-colors"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {effectiveTab === 'style' && config.templateId === 'mixtape' && (
          <div className="space-y-4">
            <div>
              <span className="block text-xs font-medium text-slate-400 mb-2">
                Cassette Stock & Palette
              </span>
              <div className="space-y-2">
                {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((id) => {
                  const preset = THEME_PRESETS[id];
                  const selected = config.themeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChange((prev) => ({ ...prev, themeId: id }))}
                      className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-sky-500 bg-sky-500/10'
                          : 'border-slate-800 bg-[#11151d]/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-100">
                          {preset.label}
                        </span>
                        <div className="flex items-center gap-1">
                          <span
                            className="h-3 w-3 rounded-xs border border-black/30"
                            style={{ backgroundColor: preset.cardPaper }}
                          />
                          <span
                            className="h-3 w-3 rounded-xs border border-black/30"
                            style={{ backgroundColor: preset.headerBand }}
                          />
                          <span
                            className="h-3 w-3 rounded-xs border border-black/30"
                            style={{ backgroundColor: preset.barFill }}
                          />
                          <span
                            className="h-3 w-3 rounded-xs border border-black/30"
                            style={{ backgroundColor: preset.stripe1 }}
                          />
                        </div>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
              <span className="block text-xs font-medium text-slate-400">
                SVG Motion & Cards
              </span>

              <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
                <span className="text-xs text-slate-300">Animate spinning cassette reels</span>
                <input
                  type="checkbox"
                  checked={config.animateReels}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
                  }
                  className="h-4 w-4 accent-sky-500 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
                <span className="text-xs text-slate-300">Show dark tracklist spine bar</span>
                <input
                  type="checkbox"
                  checked={config.showSpine}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, showSpine: e.target.checked }))
                  }
                  className="h-4 w-4 accent-sky-500 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
                <span className="text-xs text-slate-300">Animate scrolling spine ticker</span>
                <input
                  type="checkbox"
                  disabled={!config.showSpine}
                  checked={config.animateSpine}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, animateSpine: e.target.checked }))
                  }
                  className="h-4 w-4 accent-sky-500 rounded cursor-pointer disabled:opacity-40"
                />
              </label>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={onResetDefault}
                className="w-full rounded-md border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                Reset to Original Reference Template
              </button>
            </div>
          </div>
        )}

        {effectiveTab === 'style' && config.templateId === 'circuit' && (
          <div className="space-y-4">
            <div>
              <span className="block text-xs font-medium text-slate-400 mb-2">
                Cyber Circuit Card Style
              </span>
              <div className="space-y-2">
                {(Object.keys(CIRCUIT_STYLE_PRESETS) as CircuitStyleId[]).map((id) => {
                  const preset = CIRCUIT_STYLE_PRESETS[id];
                  const selected = (config.circuitStyleId || 'cyberpunk') === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChange((prev) => ({ ...prev, circuitStyleId: id }))}
                      className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        selected
                          ? id === 'cyberpunk'
                            ? 'border-fuchsia-500 bg-fuchsia-500/10'
                            : 'border-[#42e8e0] bg-[#42e8e0]/10'
                          : 'border-slate-800 bg-[#11151d]/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-100">
                          {preset.label}
                        </span>
                        <div className="flex items-center gap-1">
                          {preset.swatches.map((swatch, i) => (
                            <span
                              key={`${id}-${i}`}
                              className="h-3 w-3 rounded-xs border border-white/15"
                              style={{ backgroundColor: swatch }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
              <span className="block text-xs font-medium text-slate-400">
                Circuit Motion
              </span>

              <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{uiMeta.motionLabel}</span>
                <input
                  type="checkbox"
                  checked={config.animateReels}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#42e8e0] rounded cursor-pointer"
                />
              </label>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={onResetDefault}
                className="w-full rounded-md border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                Reset to Default Template
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
