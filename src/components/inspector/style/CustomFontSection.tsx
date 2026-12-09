import React, { useRef, useState } from 'react';
import { Type, Upload, X } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../../config/templates';
import { resolveActiveCustomFont } from '../../../templates/shared/customFont';
import {
  CustomFontConfig,
  CustomFontScope,
  MixtapeConfig,
  ReadmeTemplateId,
} from '../../../types/studio';
import { StudioSwitch } from '../../ui/StudioSwitch';

interface CustomFontSectionProps {
  config: MixtapeConfig;
  checkboxAccent: string;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const CustomFontSection: React.FC<CustomFontSectionProps> = ({
  config,
  checkboxAccent,
  onChange,
}) => {
  const [fontError, setFontError] = useState<string | null>(null);
  const fontInputRef = useRef<HTMLInputElement>(null);

  const templateDef = TEMPLATE_REGISTRY[config.templateId];
  const resolvedFont = resolveActiveCustomFont(config);
  const isValorant = config.templateId === 'valorant';
  const hasFont = Boolean(resolvedFont?.font.dataUri);
  const fontSizeKb = hasFont
    ? Math.max(1, Math.round(((resolvedFont?.font.dataUri.length || 0) * 3) / 4 / 1024))
    : 0;
  const scope: CustomFontScope = resolvedFont?.font.scope ?? 'display';
  const isShared = Boolean(resolvedFont?.isShared);
  const skipLinkButtons = Boolean(resolvedFont?.font.skipLinkButtons);
  const isLargeFont = fontSizeKb >= 300;

  const iconColorClass = isValorant ? 'text-[#e11d48] dark:text-[#ff4655]' : 'text-sky-600 dark:text-sky-400';
  const activeScopeClass = isValorant
    ? 'border-[#e11d48] bg-rose-50 text-rose-900 dark:border-[#ff4655] dark:bg-[#ff4655]/15 dark:text-white'
    : 'border-sky-500 bg-sky-50 text-sky-900 dark:bg-sky-500/15 dark:text-white';
  const uploadHoverClass = isValorant
    ? 'hover:border-[#e11d48]/70 dark:hover:border-[#ff4655]/70'
    : 'hover:border-sky-500/70 dark:hover:border-sky-400/70';

  const handleUploadCustomFont = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFontError(null);

    const lower = file.name.toLowerCase();
    const isSupportedExt =
      lower.endsWith('.ttf') ||
      lower.endsWith('.otf') ||
      lower.endsWith('.woff') ||
      lower.endsWith('.woff2');

    if (!isSupportedExt) {
      setFontError('Please upload a .ttf, .otf, .woff, or .woff2 font file.');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFontError('Font file must be under 2 MB so GitHub renders the SVGs cleanly.');
      e.target.value = '';
      return;
    }

    const mime = lower.endsWith('.woff2')
      ? 'font/woff2'
      : lower.endsWith('.woff')
        ? 'font/woff'
        : lower.endsWith('.otf')
          ? 'font/otf'
          : 'font/ttf';

    const reader = new FileReader();
    reader.onload = () => {
      const rawResult = String(reader.result || '');
      const commaIdx = rawResult.indexOf(',');
      if (commaIdx === -1) {
        setFontError('Could not read the selected font file.');
        return;
      }
      const base64 = rawResult.slice(commaIdx + 1);
      const normalizedUri = `data:${mime};base64,${base64}`;
      onChange((prev) => {
        const current = resolveActiveCustomFont(prev);
        const targetKey: ReadmeTemplateId | 'global' = current?.isShared
          ? 'global'
          : prev.templateId;
        const nextEntry: CustomFontConfig = {
          dataUri: normalizedUri,
          name: file.name,
          scope: current?.font.scope ?? 'display',
          skipLinkButtons:
            current?.font.skipLinkButtons ?? file.size >= 300 * 1024,
        };
        const nextCustomFonts = {
          ...(prev.customFonts || {}),
          [targetKey]: nextEntry,
        };
        return {
          ...prev,
          customFonts: nextCustomFonts,
          ...(targetKey === 'valorant'
            ? {
                valorantFontDataUri: normalizedUri,
                valorantFontName: file.name,
                valorantFontScope: nextEntry.scope,
              }
            : {}),
        };
      });
    };
    reader.onerror = () => {
      setFontError('Could not read the selected font file.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClearCustomFont = () => {
    setFontError(null);
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      const nextCustomFonts = { ...(prev.customFonts || {}) };
      if (current?.isShared) {
        delete nextCustomFonts.global;
      } else {
        delete nextCustomFonts[prev.templateId];
      }
      return {
        ...prev,
        customFonts: nextCustomFonts,
        ...(!current?.isShared && prev.templateId === 'valorant'
          ? { valorantFontDataUri: '', valorantFontName: '' }
          : {}),
      };
    });
  };

  const handleChangeFontScope = (nextScope: CustomFontScope) => {
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      if (!current) return prev;
      const targetKey: ReadmeTemplateId | 'global' = current.isShared
        ? 'global'
        : prev.templateId;
      const nextEntry: CustomFontConfig = {
        ...current.font,
        scope: nextScope,
      };
      return {
        ...prev,
        customFonts: {
          ...(prev.customFonts || {}),
          [targetKey]: nextEntry,
        },
        ...(targetKey === 'valorant' ? { valorantFontScope: nextScope } : {}),
      };
    });
  };

  const handleToggleApplyAllThemes = (applyAll: boolean) => {
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      if (!current) return prev;
      const nextCustomFonts = { ...(prev.customFonts || {}) };
      if (applyAll) {
        nextCustomFonts.global = { ...current.font };
        delete nextCustomFonts[prev.templateId];
        return {
          ...prev,
          customFonts: nextCustomFonts,
          ...(prev.templateId === 'valorant'
            ? { valorantFontDataUri: '', valorantFontName: '' }
            : {}),
        };
      }
      nextCustomFonts[prev.templateId] = { ...current.font };
      delete nextCustomFonts.global;
      return {
        ...prev,
        customFonts: nextCustomFonts,
        ...(prev.templateId === 'valorant'
          ? {
              valorantFontDataUri: current.font.dataUri,
              valorantFontName: current.font.name,
              valorantFontScope: current.font.scope,
            }
          : {}),
      };
    });
  };

  const handleToggleSkipLinkButtons = (skip: boolean) => {
    onChange((prev) => {
      const current = resolveActiveCustomFont(prev);
      if (!current) return prev;
      const targetKey: ReadmeTemplateId | 'global' = current.isShared
        ? 'global'
        : prev.templateId;
      return {
        ...prev,
        customFonts: {
          ...(prev.customFonts || {}),
          [targetKey]: {
            ...current.font,
            skipLinkButtons: skip,
          },
        },
      };
    });
  };

  return (
    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Type className={`h-3.5 w-3.5 ${iconColorClass}`} />
          Custom Font (.ttf)
        </span>
        {hasFont && (
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            {fontSizeKb} KB embedded
          </span>
        )}
      </div>

      <input
        ref={fontInputRef}
        type="file"
        accept=".ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2"
        onChange={handleUploadCustomFont}
        className="hidden"
      />

      {hasFont ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50/90 dark:border-slate-700/80 dark:bg-[#141923] p-2.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="block text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                {resolvedFont?.font.name || `Custom ${templateDef.label} Font`}
              </span>
              {isShared && (
                <span className="block text-[10px] text-sky-600 dark:text-sky-400/90">
                  Shared across all themes
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => fontInputRef.current?.click()}
                title={isShared ? 'Replace shared font across all themes' : 'Replace font'}
                className="rounded px-2 py-1 text-[11px] font-medium text-sky-700 hover:bg-slate-200/70 dark:text-sky-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={handleClearCustomFont}
                title={isShared ? 'Remove shared font from all themes' : 'Remove custom font'}
                aria-label={isShared ? 'Remove shared font from all themes' : 'Remove custom font'}
                className="rounded p-1 text-slate-400 hover:text-rose-600 hover:bg-slate-200/70 dark:hover:text-rose-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => handleChangeFontScope('display')}
              className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                scope === 'display'
                  ? activeScopeClass
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              Headings
            </button>
            <button
              type="button"
              onClick={() => handleChangeFontScope('all')}
              className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                scope === 'all'
                  ? activeScopeClass
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              Labels
            </button>
            <button
              type="button"
              onClick={() => handleChangeFontScope('full')}
              className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                scope === 'full'
                  ? activeScopeClass
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0d1117] dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              All Text
            </button>
          </div>

          <div className="pt-1.5 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2">
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[11px] text-slate-700 dark:text-slate-300">
                Apply to all themes
              </span>
              <StudioSwitch
                size="sm"
                checked={isShared}
                accentClass={checkboxAccent}
                onChange={handleToggleApplyAllThemes}
              />
            </label>

            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="text-[11px] text-slate-700 dark:text-slate-300">
                Skip embedding in link buttons
              </span>
              <StudioSwitch
                size="sm"
                checked={skipLinkButtons}
                accentClass={checkboxAccent}
                onChange={handleToggleSkipLinkButtons}
              />
            </label>
          </div>

          {isLargeFont && (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200/90 leading-relaxed">
              {skipLinkButtons
                ? `Large font (${fontSizeKb} KB) — link buttons stay lightweight without extra font copies.`
                : `Large font (${fontSizeKb} KB) embeds in every card and link button. Enable "Skip embedding in link buttons" to keep your repo faster on GitHub.`}
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fontInputRef.current?.click()}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/80 px-3 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#11151d]/80 dark:text-slate-200 ${uploadHoverClass} dark:hover:bg-[#161c27] transition-colors cursor-pointer`}
        >
          <Upload className={`h-3.5 w-3.5 ${iconColorClass}`} />
          Upload .ttf / .otf / .woff2 Font
        </button>
      )}

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        Embeds directly inside your {templateDef.label} SVGs &amp; GitHub Actions config so it
        renders on GitHub with no external hosting.
      </p>

      {fontError && <p className="text-[11px] text-rose-600 dark:text-rose-400">{fontError}</p>}
    </div>
  );
};
