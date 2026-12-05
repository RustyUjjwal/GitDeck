import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderArchive } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';
import { GeneratedHoloBundle } from '../lib/holoSvgGenerators';
import { GeneratedMetroBundle } from '../lib/metroSvgGenerators';
import { GeneratedSolarBundle } from '../lib/solarSvgGenerators';
import { downloadSingleSvg } from '../lib/markdownGenerator';

interface MarkdownViewProps {
  config: MixtapeConfig;
  markdown: string;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
  onDownloadZip: () => void;
}

export const MarkdownExportView: React.FC<MarkdownViewProps> = ({
  config,
  markdown,
  onCopyMarkdown,
  copiedMarkdown,
  onDownloadZip,
}) => {
  const username = config.username || 'your-username';
  const assetFolder =
    config.templateId === 'solar'
      ? 'solar/'
      : config.templateId === 'metro'
      ? 'metro/'
      : config.templateId === 'holo'
      ? 'holo/'
      : 'mixtape/';

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-6">
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-800 bg-[#161b22]">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
            <FileCode2 className="h-4 w-4 text-sky-400" />
            <span>README.md</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Markdown
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onDownloadZip}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
            >
              <FolderArchive className="h-3.5 w-3.5" />
              Download ZIP Bundle
            </button>
          </div>
        </div>

        <pre className="p-5 overflow-x-auto font-mono text-xs leading-6 text-slate-200">
          <code>{markdown}</code>
        </pre>
      </div>

      {/* Concise 3-step GitHub Deployment Instructions */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1117] p-6">
        <h2 className="text-base font-semibold text-slate-100">
          Publish to Your GitHub Profile in 3 Steps
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Everything in the ZIP archive is self-contained—your animations and embedded avatar work natively on GitHub with zero external servers.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">01. Create Profile Repo</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Create a public repository on GitHub named{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                {username}/{username}
              </code>{' '}
              initialized with a README.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">02. Upload Bundle Files</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Unzip the downloaded archive and drop{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                README.md
              </code>{' '}
              plus the{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                {assetFolder}
              </code>{' '}
              folder into the root of your repository.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-400">03. Commit & View Live</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Commit the changes and open{' '}
              <code className="text-slate-100 bg-slate-800/80 px-1.5 py-0.5 rounded text-xs">
                github.com/{username}
              </code>{' '}
              to see your live animated profile README.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SvgFilesViewProps {
  config: MixtapeConfig;
  mixtapeSvgs: GeneratedSvgBundle;
  holoSvgs: GeneratedHoloBundle;
  metroSvgs: GeneratedMetroBundle;
  solarSvgs: GeneratedSolarBundle;
}

const MIXTAPE_META: Record<keyof GeneratedSvgBundle, { title: string; subtitle: string }> = {
  'cassette-hero.svg': {
    title: 'Cassette Deck & Tracklist',
    subtitle: 'Equal spinning reels, owner cover photo, Now Playing progress bar, and animated visualizer',
  },
  'liner-notes.svg': {
    title: 'Liner Notes',
    subtitle: 'Display name, bio, inline profile stats, and embedded circular avatar',
  },
  'tracks.svg': {
    title: 'Side B — The Tracks',
    subtitle: 'Featured repository tracklist with descriptions, pixel covers, and stars',
  },
  'spine.svg': {
    title: 'Cassette Spine Ticker',
    subtitle: 'Dark horizontal track chain strip between Side B and Genres',
  },
  'genres.svg': {
    title: 'Genres — Language Mix',
    subtitle: 'Segmented multi-color VU-meter blocks showing top language shares',
  },
  'equalizer.svg': {
    title: 'Equalizer — 26 Weeks',
    subtitle: 'Animated 26-column stacked LED brick equalizer paired with streak readouts',
  },
};

const HOLO_META: Record<keyof GeneratedHoloBundle, { title: string; subtitle: string }> = {
  'holo-hero.svg': {
    title: 'Holographic Trading Card',
    subtitle: 'Prismatic foil card with subtle to-and-fro tilt, owner artwork, PWR moves, and 2x2 collector stats',
  },
  'holo-profile.svg': {
    title: 'Collector Card Bio',
    subtitle: 'Display name, bio, inline stats strip, and framed square holographic avatar',
  },
  'holo-cards.svg': {
    title: 'Repository Cards 01–04',
    subtitle: '2x2 grid of holographic-bordered repository cards with descriptions and languages',
  },
  'holo-powers.svg': {
    title: 'Powers — Language Bars',
    subtitle: 'Vibrant holographic gradient language bars with tabular percentages',
  },
  'holo-season.svg': {
    title: 'Season — 26 Weeks Heatmap',
    subtitle: 'Glowing 26x7 holographic contribution matrix with streak and annual readouts',
  },
};

const METRO_META: Record<keyof GeneratedMetroBundle, { title: string; subtitle: string }> = {
  'metro-hero.svg': {
    title: 'Commit Metro Transit Map',
    subtitle: 'Subway network radiating from your central avatar hub with live animated trains and project stations',
  },
  'metro-interchange.svg': {
    title: 'Interchange Bio Card',
    subtitle: 'Transit-striped profile header with bio, stats, and blue-ringed circular avatar',
  },
  'metro-stations.svg': {
    title: 'Stations 01–04 Grid',
    subtitle: '2x2 transit station cards color-coded by each repository language line',
  },
  'metro-lines.svg': {
    title: 'Lines — Language Network',
    subtitle: 'Color-coded subway line bars with line codes and percentage shares',
  },
  'metro-timetable.svg': {
    title: 'Timetable — 26 Weeks',
    subtitle: '26x7 transit-blue activity heatmap with Running Now, Longest Service, and Trips This Year',
  },
};

const SOLAR_META: Record<keyof GeneratedSolarBundle, { title: string; subtitle: string }> = {
  'solar-hero.svg': {
    title: 'Solar System Orrery',
    subtitle: 'Glowing sun avatar surrounded by orbiting language planets, project moons, and twinkling stars',
  },
  'solar-sun.svg': {
    title: 'The Sun — Profile Card',
    subtitle: 'Deep-space bio header with stats strip and golden corona-ringed circular avatar',
  },
  'solar-moons.svg': {
    title: 'Moons 01–04 Grid',
    subtitle: '2x2 cosmic grid of featured repository moons with descriptions, stars, and language dots',
  },
  'solar-planets.svg': {
    title: 'Planets — Language Mix',
    subtitle: 'Glowing planetary dot markers and gradient orbit bars showing top language shares',
  },
  'solar-orbit-log.svg': {
    title: 'Orbit Log — 26 Weeks',
    subtitle: 'Cosmic blue-to-gold 26x7 contribution calendar with Days in Orbit, Longest Orbit, and Revolutions',
  },
};

export const SvgFilesView: React.FC<SvgFilesViewProps> = ({
  config,
  mixtapeSvgs,
  holoSvgs,
  metroSvgs,
  solarSvgs,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const folder =
    config.templateId === 'solar'
      ? 'solar'
      : config.templateId === 'metro'
      ? 'metro'
      : config.templateId === 'holo'
      ? 'holo'
      : 'mixtape';

  const handleCopySvg = async (filename: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedKey(filename);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const items: Array<{ filename: string; content: string; title: string; subtitle: string }> =
    config.templateId === 'solar'
      ? (Object.keys(solarSvgs) as Array<keyof GeneratedSolarBundle>).map((filename) => ({
          filename,
          content: solarSvgs[filename],
          title: SOLAR_META[filename].title,
          subtitle: SOLAR_META[filename].subtitle,
        }))
      : config.templateId === 'metro'
      ? (Object.keys(metroSvgs) as Array<keyof GeneratedMetroBundle>).map((filename) => ({
          filename,
          content: metroSvgs[filename],
          title: METRO_META[filename].title,
          subtitle: METRO_META[filename].subtitle,
        }))
      : config.templateId === 'holo'
      ? (Object.keys(holoSvgs) as Array<keyof GeneratedHoloBundle>).map((filename) => ({
          filename,
          content: holoSvgs[filename],
          title: HOLO_META[filename].title,
          subtitle: HOLO_META[filename].subtitle,
        }))
      : (Object.keys(mixtapeSvgs) as Array<keyof GeneratedSvgBundle>)
          .filter((k) => k !== 'spine.svg' || config.showSpine)
          .map((filename) => ({
            filename,
            content: mixtapeSvgs[filename],
            title: MIXTAPE_META[filename].title,
            subtitle: MIXTAPE_META[filename].subtitle,
          }));

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5">
      {items.map(({ filename, content, title, subtitle }) => {
        const sizeKb = (new Blob([content]).size / 1024).toFixed(1);
        const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(content)}`;

        return (
          <div
            key={filename}
            className="rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-[#161b22]">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-100">
                    {folder}/{filename}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {sizeKb} KB
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg(filename, content)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {copiedKey === filename ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy SVG
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => downloadSingleSvg(filename, content)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#21262d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#0a0d12]">
              <img
                src={dataUri}
                alt={title}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
