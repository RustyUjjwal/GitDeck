import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderArchive } from 'lucide-react';
import { MixtapeConfig } from '../types/mixtape';
import { GeneratedSvgBundle } from '../lib/svgGenerators';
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
          Everything in the ZIP archive is self-contained—your animated spinning cassette reels and embedded avatar work natively on GitHub with zero external servers.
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
                mixtape/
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
              to see your live animated cassette README.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SvgFilesViewProps {
  svgs: GeneratedSvgBundle;
  showSpine: boolean;
}

const SVG_META: Record<keyof GeneratedSvgBundle, { title: string; subtitle: string }> = {
  'cassette-hero.svg': {
    title: 'Cassette Deck & Tracklist',
    subtitle: 'Animated spinning reels, C-90 label, Now Spinning indicator, and bottom spectrum',
  },
  'liner-notes.svg': {
    title: 'Side A — Liner Notes',
    subtitle: 'Display name, bio, inline profile stats, and embedded circular avatar',
  },
  'tracks.svg': {
    title: 'Side B — The Tracks',
    subtitle: 'Featured repository tracklist with descriptions, language dots, and stars',
  },
  'spine.svg': {
    title: 'Cassette Spine Ticker',
    subtitle: 'Dark horizontal track chain strip between Side B and Genres',
  },
  'genres.svg': {
    title: 'Genres — Language Mix',
    subtitle: 'Retro amber VU-meter bars showing top language shares',
  },
  'equalizer.svg': {
    title: 'Equalizer — 52 Weeks',
    subtitle: '52-week contribution bar graph paired with streak and total plays readouts',
  },
};

export const SvgFilesView: React.FC<SvgFilesViewProps> = ({ svgs, showSpine }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopySvg = async (filename: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedKey(filename);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const entries = (Object.keys(svgs) as Array<keyof GeneratedSvgBundle>).filter(
    (k) => k !== 'spine.svg' || showSpine
  );

  return (
    <div className="w-full max-w-[920px] mx-auto space-y-5">
      {entries.map((filename) => {
        const content = svgs[filename];
        const meta = SVG_META[filename];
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
                    mixtape/{filename}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {sizeKb} KB
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{meta.subtitle}</p>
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
                alt={meta.title}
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
