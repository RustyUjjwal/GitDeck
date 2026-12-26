import React, { useEffect, useState } from 'react';
import { Palette, RotateCcw } from 'lucide-react';
import {
  CURATED_ACCENT_SWATCHES,
  HEX_COLOR_RE,
  resolveActiveAccentOverride,
} from '../../../templates/shared/accentOverride';
import { MixtapeConfig } from '../../../types/studio';
import { StudioColorSwatch } from '../../ui/StudioColorSwatch';
import { StudioSwitch } from '../../ui/StudioSwitch';

interface AccentOverrideSectionProps {
  config: MixtapeConfig;
  checkboxAccent: string;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const AccentOverrideSection: React.FC<AccentOverrideSectionProps> = ({
  config,
  checkboxAccent,
  onChange,
}) => {
  const resolvedAccent = resolveActiveAccentOverride(config);
  const activeColor = resolvedAccent?.color || null;
  const isShared = Boolean(resolvedAccent?.isShared);
  const [accentHexInput, setAccentHexInput] = useState<string>(activeColor || '');

  useEffect(() => {
    setAccentHexInput(activeColor || '');
  }, [activeColor, config.templateId]);

  const handleSetAccentColor = (hex: string, forceGlobal?: boolean) => {
    const normalized = hex.trim().toLowerCase();
    if (!HEX_COLOR_RE.test(normalized)) return;
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      const useGlobal = forceGlobal ?? Boolean(current?.isShared);
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (useGlobal) {
        nextOverrides.global = normalized;
        delete nextOverrides[prev.templateId];
      } else {
        nextOverrides[prev.templateId] = normalized;
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  const handleClearAccentColor = () => {
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (current?.isShared) {
        delete nextOverrides.global;
      } else {
        delete nextOverrides[prev.templateId];
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  const handleToggleAccentGlobal = (applyAll: boolean) => {
    onChange((prev) => {
      const current = resolveActiveAccentOverride(prev);
      if (!current) return prev;
      const nextOverrides = { ...(prev.accentOverrides || {}) };
      if (applyAll) {
        nextOverrides.global = current.color;
        delete nextOverrides[prev.templateId];
      } else {
        nextOverrides[prev.templateId] = current.color;
        delete nextOverrides.global;
      }
      return {
        ...prev,
        accentOverrides: nextOverrides,
      };
    });
  };

  return (
    <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          <Palette className="h-3.5 w-3.5 opacity-70" />
          Accent Color Override
        </span>
        {activeColor && (
          <button
            type="button"
            onClick={handleClearAccentColor}
            title={isShared ? 'Reset shared accent for all themes' : 'Reset accent for this theme'}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            {isShared ? 'Reset all' : 'Reset'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-8 gap-1.5">
        {CURATED_ACCENT_SWATCHES.map((swatch) => {
          const selected = activeColor === swatch.hex.toLowerCase();
          return (
            <button
              key={swatch.hex}
              type="button"
              title={`${swatch.label} (${swatch.hex})`}
              aria-label={`Set accent color to ${swatch.label}`}
              onClick={() => {
                setAccentHexInput(swatch.hex);
                handleSetAccentColor(swatch.hex);
              }}
              className={`h-6 w-full rounded-[4px] border transition-transform cursor-pointer ${
                selected
                  ? 'border-[#171717] ring-2 ring-[#171717]/30 dark:border-white dark:ring-white/30 scale-105'
                  : 'border-black/10 dark:border-white/15 hover:scale-105'
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <StudioColorSwatch
          size="md"
          ariaLabel="Pick custom accent color"
          value={activeColor || (HEX_COLOR_RE.test(accentHexInput) ? accentHexInput : '#38bdf8')}
          onChange={(hex) => {
            setAccentHexInput(hex);
            handleSetAccentColor(hex);
          }}
        />
        <input
          type="text"
          value={accentHexInput}
          placeholder="Theme default (e.g. #38bdf8)"
          maxLength={7}
          spellCheck={false}
          onChange={(e) => {
            const raw = e.target.value.trim();
            setAccentHexInput(raw);
            if (!raw) {
              handleClearAccentColor();
              return;
            }
            const withHash = raw.startsWith('#') ? raw : `#${raw}`;
            if (HEX_COLOR_RE.test(withHash)) {
              handleSetAccentColor(withHash);
            }
          }}
          className="flex-1 min-w-0 rounded-md border border-[#d6d6d0] bg-white px-2.5 py-1.5 font-mono text-xs text-[#171717] placeholder:text-[#96968e] hover:border-[#b9b9b1] focus:border-[#171717] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3f3f3a] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:placeholder:text-[#6f6f68] dark:hover:border-[#474740] dark:focus:border-[#b4b4aa] dark:focus:bg-[#1f1f1c] dark:focus-visible:outline-[#d4d4cc] transition-colors"
        />
      </div>

      {activeColor && (
        <div className="space-y-1 pt-0.5">
          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <span className="text-[11px] text-[#40403d] dark:text-[#c9c9c1]">
              Apply accent to all themes
            </span>
            <StudioSwitch
              size="sm"
              checked={isShared}
              accentClass={checkboxAccent}
              onChange={handleToggleAccentGlobal}
            />
          </label>
          {isShared && (
            <p className="text-[10px] text-[#6b6b66] dark:text-[#8c8c85]">
              Shared across all themes — turn off to customize this theme alone.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
