import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderArchive } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';
import { GeneratedHoloBundle } from '../lib/holoSvgGenerators';
import { GeneratedMetroBundle } from '../lib/metroSvgGenerators';
import { GeneratedSolarBundle } from '../lib/solarSvgGenerators';
import { GeneratedGalaxyBundle } from '../lib/galaxySvgGenerators';
import { GeneratedPixelBundle } from '../lib/pixelSvgGenerators';
import { GeneratedSignalBundle } from '../lib/signalSvgGenerators';
import { GeneratedCircuitBundle } from '../lib/circuitSvgGenerators';
import { GeneratedLinkButtonsBundle } from '../lib/linkButtonSvgGenerator';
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
    config.templateId === 'circuit'
      ? 'circuit/'
      : config.templateId === 'signal'
      ? 'signal/'
      : config.templateId === 'pixel'
      ? 'pixel/'
      : config.templateId === 'galaxy'
      ? 'galaxy/'
      : config.templateId === 'solar'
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
  galaxySvgs: GeneratedGalaxyBundle;
  pixelSvgs: GeneratedPixelBundle;
  signalSvgs: GeneratedSignalBundle;
  circuitSvgs: GeneratedCircuitBundle;
  linkButtons: GeneratedLinkButtonsBundle;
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

const GALAXY_META: Record<keyof GeneratedGalaxyBundle, { title: string; subtitle: string }> = {
  'galaxy-hero.svg': {
    title: 'Repo Galaxy Map',
    subtitle: 'Animated spiral galaxy with language arms and repository stars sized by star count',
  },
  'galaxy-projects.svg': {
    title: 'Brightest Stars — Projects List',
    subtitle: '2x2 aurora-lit terminal cards with language donut gauges, topic tags, and star counts',
  },
  'galaxy-elements.svg': {
    title: 'Elements — Language Stack',
    subtitle: 'Repository-weighted technology breakdown inside a glowing cosmic frame',
  },
  'galaxy-transmission.svg': {
    title: 'Transmission — Signal Pill',
    subtitle: 'Centered luminous GitHub contact badge inside an aurora nebula card',
  },
};

const PIXEL_META: Record<keyof GeneratedPixelBundle, { title: string; subtitle: string }> = {
  'pixel-hero.svg': {
    title: 'Pixel Studio Room',
    subtitle: 'Cozy pixel room with continuously scrolling commit monitor, language bookshelf, trophies, and cat',
  },
  'pixel-about.svg': {
    title: 'About Card (> ABOUT)',
    subtitle: 'Retro terminal bio card with metadata strip and white-framed pixel avatar',
  },
  'pixel-stats.svg': {
    title: '4-Column Pixel KPIs',
    subtitle: 'Commits, Pull Requests, Stars, and Best Streak in chunky monospace numerals',
  },
  'pixel-projects.svg': {
    title: 'Projects Grid (> PROJECTS)',
    subtitle: '2x2 repository cards paired with unique 8x8 symmetric pixel-art sprites and star counts',
  },
  'pixel-activity.svg': {
    title: 'Activity Heatmap (> ACTIVITY)',
    subtitle: '26x7 retro phosphor-green pixel activity grid with streak and annual readouts',
  },
};

const SIGNAL_META: Record<keyof GeneratedSignalBundle, { title: string; subtitle: string }> = {
  'signal-hero.svg': {
    title: 'Living Identity Hero Blueprint',
    subtitle: 'Midnight blueprint grid with halftone dot-matrix portrait, rotating radar rings, scanner beam, and 4 KPIs',
  },
  'signal-focus.svg': {
    title: 'Current Focus (01–03)',
    subtitle: 'Numbered focus queue highlighting your top three languages and active direction',
  },
  'signal-spectrum.svg': {
    title: 'Technology Spectrum',
    subtitle: '4-column tool stack with crisp language badges, public code percentages, and hairline bars',
  },
  'signal-constellation.svg': {
    title: 'Project Constellation',
    subtitle: 'Orbital repository nodes connected by dotted telemetry curves with rotating rings',
  },
  'signal-sequence.svg': {
    title: 'Project Launch Sequence',
    subtitle: 'Alternating above/below launch timeline with an animated traveling signal pulse',
  },
  'signal-momentum.svg': {
    title: 'Profile Signal — Momentum',
    subtitle: '4-column telemetry readout with pulsing radar nodes and dotted rails',
  },
  'signal-energy.svg': {
    title: 'Contribution Energy Matrix',
    subtitle: '52x7 circular star-dot calendar scaled by daily radius and luminous signal intensity',
  },
  'signal-channel.svg': {
    title: 'Open Channel Contact Card',
    subtitle: 'GitHub & Website telemetry rows paired with a rotating orbital radar emblem',
  },
};

const CIRCUIT_META: Record<keyof GeneratedCircuitBundle, { title: string; subtitle: string }> = {
  'circuit-hero.svg': {
    title: 'Cyber Circuit Isometric Hero',
    subtitle: 'Your animated isometric circuit board & laptop SVG framed in a dark PCB HUD with live handle & telemetry',
  },
  'circuit-core.svg': {
    title: 'Processor Core (// PROCESSOR CORE)',
    subtitle: 'Microchip identity package with IC pins, bio, 4-cell hardware registers, and chamfered silicon die avatar',
  },
  'circuit-modules.svg': {
    title: 'Mounted Modules (MOD-01–04)',
    subtitle: '2x2 surface-mount repository chips wired to a central cyan data bus with animated signal packet',
  },
  'circuit-bus.svg': {
    title: 'Signal Bus — Languages',
    subtitle: 'Glowing cyan PCB trace bars terminating in circular solder via pads with percentage readouts',
  },
  'circuit-pulse.svg': {
    title: 'Clock Signal — 26 Weeks',
    subtitle: '26x7 cyan-phosphor via matrix paired with Current Streak, Peak Streak, and Annual Cycles counters',
  },
};

export const SvgFilesView: React.FC<SvgFilesViewProps> = ({
  config,
  mixtapeSvgs,
  holoSvgs,
  metroSvgs,
  solarSvgs,
  galaxySvgs,
  pixelSvgs,
  signalSvgs,
  circuitSvgs,
  linkButtons,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const folder =
    config.templateId === 'circuit'
      ? 'circuit'
      : config.templateId === 'signal'
      ? 'signal'
      : config.templateId === 'pixel'
      ? 'pixel'
      : config.templateId === 'galaxy'
      ? 'galaxy'
      : config.templateId === 'solar'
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

  const baseItems: Array<{
    filename: string;
    content: string;
    title: string;
    subtitle: string;
    compact?: boolean;
  }> =
    config.templateId === 'circuit'
      ? (Object.keys(circuitSvgs) as Array<keyof GeneratedCircuitBundle>).map((filename) => ({
          filename,
          content: circuitSvgs[filename],
          title: CIRCUIT_META[filename].title,
          subtitle: CIRCUIT_META[filename].subtitle,
        }))
      : config.templateId === 'signal'
      ? (Object.keys(signalSvgs) as Array<keyof GeneratedSignalBundle>).map((filename) => ({
          filename,
          content: signalSvgs[filename],
          title: SIGNAL_META[filename].title,
          subtitle: SIGNAL_META[filename].subtitle,
        }))
      : config.templateId === 'pixel'
      ? (Object.keys(pixelSvgs) as Array<keyof GeneratedPixelBundle>).map((filename) => ({
          filename,
          content: pixelSvgs[filename],
          title: PIXEL_META[filename].title,
          subtitle: PIXEL_META[filename].subtitle,
        }))
      : config.templateId === 'galaxy'
      ? (Object.keys(galaxySvgs) as Array<keyof GeneratedGalaxyBundle>).map((filename) => ({
          filename,
          content: galaxySvgs[filename],
          title: GALAXY_META[filename].title,
          subtitle: GALAXY_META[filename].subtitle,
        }))
      : config.templateId === 'solar'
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

  const items = [
    ...baseItems,
    {
      filename: 'link-github.svg',
      content: linkButtons['link-github.svg'],
      title: 'GitHub Link Button',
      subtitle: 'Theme-matched clickable SVG button linking to your GitHub profile',
      compact: true,
    },
    ...(config.website.trim()
      ? [
          {
            filename: 'link-website.svg',
            content: linkButtons['link-website.svg'],
            title: 'Website Link Button',
            subtitle: 'Theme-matched clickable SVG button linking to your website',
            compact: true,
          },
        ]
      : []),
  ];

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5">
      {items.map(({ filename, content, title, subtitle, compact }) => {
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
                className={compact ? 'h-9 w-auto block' : 'w-full h-auto block'}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
