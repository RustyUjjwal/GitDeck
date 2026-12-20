import React, { useRef, useState } from 'react';
import { Check, Download, Link2, Upload } from 'lucide-react';
import {
  encodeConfigToShareUrl,
  formatSocialLinks,
  isCardVisible,
  sanitizeConfig,
} from '../../config/defaults';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { downloadTextFile } from '../../export/download';
import { MixtapeConfig } from '../../types/studio';
import { copyTextToClipboard } from '../../utils/clipboard';
import { ResetConfirmButton } from './ResetConfirmButton';
import { SnapshotsSection } from './SnapshotsSection';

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
    const url = encodeConfigToShareUrl(config);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedShareUrl(true);
      setFeedback({ kind: 'ok', text: 'Share link copied to clipboard.' });
      window.setTimeout(() => setCopiedShareUrl(false), 2000);
    } else {
      setFeedback({ kind: 'err', text: 'Could not copy link to clipboard.' });
    }
  };

  const handleExportPresetJson = () => {
    downloadTextFile(
      `${config.username || 'profile'}-preset.json`,
      `${JSON.stringify(config, null, 2)}\n`,
      'application/json;charset=utf-8'
    );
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
          <h3 className="text-xs font-semibold text-[#171717] dark:text-[#f0f0ec]">
            Shareable Link
          </h3>
          <p className="mt-1 text-[11px] text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
            Generate a URL containing your theme, profile details, social links, and visible cards.
            Opening the link loads your exact studio setup.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#171717] bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#fafaf8] hover:bg-[#2c2c2a] dark:border-[#f0f0ec] dark:bg-[#f0f0ec] dark:text-[#111110] dark:hover:bg-white transition-colors cursor-pointer"
        >
          {copiedShareUrl ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-700" />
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

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <SnapshotsSection
          config={config}
          onLoadSnapshot={(loaded) => onChange(() => loaded)}
        />
      </div>

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2.5">
        <div>
          <h3 className="text-xs font-semibold text-[#171717] dark:text-[#f0f0ec]">
            Config JSON &amp; Repo Restore
          </h3>
          <p className="mt-1 text-[11px] text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
            Export your full setup or import a saved preset /{' '}
            <code className="text-[#171717] dark:text-[#f0f0ec]">studio-config.json</code> from your
            GitHub profile repo to edit and re-export without starting over.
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
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Config
          </button>
        </div>

        {feedback && (
          <p
            className={`text-[11px] leading-relaxed ${
              feedback.kind === 'err'
                ? 'text-rose-700 dark:text-rose-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2">
        <span className="block text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          Current Snapshot
        </span>
        <dl className="divide-y divide-[#e2e2dd] dark:divide-[#2a2a26] text-xs">
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Active Theme</dt>
            <dd className="font-medium text-[#171717] dark:text-[#f0f0ec]">{templateDef.label}</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Visible Cards</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {visibleCards} / {totalCards}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Social Links</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {socialCount}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-[#6b6b66] dark:text-[#8c8c85]">Repositories</dt>
            <dd className="font-mono text-[#171717] dark:text-[#f0f0ec] tabular-nums">
              {config.tracks.length}
            </dd>
          </div>
        </dl>
      </div>

      <div className="pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <ResetConfirmButton onConfirm={onResetDefault} showIcon />
      </div>
    </div>
  );
};
