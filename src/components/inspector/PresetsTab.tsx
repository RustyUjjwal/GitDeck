import React, { useRef, useState } from 'react';
import { Check, Download, Link2, RotateCcw, Upload } from 'lucide-react';
import {
  encodeConfigToShareUrl,
  formatSocialLinks,
  isCardVisible,
  sanitizeConfig,
} from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig } from '../../types/studio';

interface PresetsTabProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onResetDefault: () => void;
}

export const PresetsTab: React.FC<PresetsTabProps> = ({
  config,
  onChange,
  onResetDefault,
}) => {
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const templateDef = TEMPLATE_REGISTRY[config.templateId];
  const totalCards = Object.keys(templateDef.svgMeta).length;
  const visibleCards = Object.keys(templateDef.svgMeta).filter((filename) =>
    isCardVisible(config, filename)
  ).length;
  const socialCount = formatSocialLinks(config).length;

  const handleCopyShareUrl = async () => {
    try {
      const url = encodeConfigToShareUrl(config);
      await navigator.clipboard.writeText(url);
      setCopiedShareUrl(true);
      setFeedback({ kind: 'ok', text: 'Share link copied to clipboard.' });
      window.setTimeout(() => setCopiedShareUrl(false), 2000);
    } catch {
      setFeedback({ kind: 'err', text: 'Could not copy link to clipboard.' });
    }
  };

  const handleExportPresetJson = () => {
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.username || 'profile'}-preset.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setFeedback({ kind: 'ok', text: 'Preset JSON file downloaded.' });
  };

  const handleImportPresetJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '')) as Partial<MixtapeConfig>;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Invalid JSON structure');
        }
        const loaded = sanitizeConfig(parsed);
        onChange(() => loaded);
        setFeedback({ kind: 'ok', text: `Loaded preset for ${loaded.displayName}.` });
      } catch {
        setFeedback({
          kind: 'err',
          text: 'Invalid preset file. Please choose a valid JSON export.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <div>
          <h3 className="text-xs font-semibold text-slate-200">Shareable Link</h3>
          <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
            Generate a URL containing your theme, profile details, social links, and visible cards.
            Opening the link loads your exact studio setup.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3.5 py-2.5 text-xs font-medium text-sky-200 hover:bg-sky-500/20 hover:border-sky-400/60 transition-colors cursor-pointer"
        >
          {copiedShareUrl ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Copied Share Link
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" />
              Copy Share Link
            </>
          )}
        </button>
      </div>

      <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
        <div>
          <h3 className="text-xs font-semibold text-slate-200">Config JSON &amp; Repo Restore</h3>
          <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
            Export your full setup or import a saved preset /{' '}
            <code className="text-slate-200">studio-config.json</code> from your GitHub profile repo
            to edit and re-export without starting over.
          </p>
        </div>

        <input
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportPresetJson}
          className="hidden"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExportPresetJson}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Config
          </button>
        </div>

        {feedback && (
          <p
            className={`text-[11px] leading-relaxed ${
              feedback.kind === 'err' ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-slate-800/80 space-y-2">
        <span className="block text-xs font-medium text-slate-400">Current Snapshot</span>
        <dl className="rounded-lg border border-slate-800/80 bg-[#10141c] divide-y divide-slate-800/70 text-xs">
          <div className="flex items-center justify-between px-3 py-2">
            <dt className="text-slate-400">Active Theme</dt>
            <dd className="font-medium text-slate-200">{templateDef.label}</dd>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <dt className="text-slate-400">Visible Cards</dt>
            <dd className="font-mono text-slate-200 tabular-nums">
              {visibleCards} / {totalCards}
            </dd>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <dt className="text-slate-400">Social Links</dt>
            <dd className="font-mono text-slate-200 tabular-nums">{socialCount}</dd>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <dt className="text-slate-400">Repositories</dt>
            <dd className="font-mono text-slate-200 tabular-nums">{config.tracks.length}</dd>
          </div>
        </dl>
      </div>

      <div className="pt-4 border-t border-slate-800/80">
        <button
          type="button"
          onClick={onResetDefault}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#141923] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset to Default Template
        </button>
      </div>
    </div>
  );
};
