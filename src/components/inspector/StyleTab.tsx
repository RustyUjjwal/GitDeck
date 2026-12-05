import React from 'react';
import { CIRCUIT_STYLE_PRESETS, THEME_PRESETS } from '../../config/presets';
import {
  CircuitStyleId,
  MixtapeConfig,
  TemplateUiMeta,
  ThemePresetId,
} from '../../types/studio';

interface StyleTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onResetDefault: () => void;
}

export const StyleTab: React.FC<StyleTabProps> = ({
  config,
  uiMeta,
  onChange,
  onResetDefault,
}) => {
  if (config.templateId === 'circuit') {
    return (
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
                    <span className="text-xs font-semibold text-slate-100">{preset.label}</span>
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
          <span className="block text-xs font-medium text-slate-400">Circuit Motion</span>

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
    );
  }

  return (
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
                  <span className="text-xs font-semibold text-slate-100">{preset.label}</span>
                  <div className="flex items-center gap-1">
                    {[preset.cardPaper, preset.headerBand, preset.barFill, preset.stripe1].map(
                      (swatch, i) => (
                        <span
                          key={`${id}-${i}`}
                          className="h-3 w-3 rounded-xs border border-black/30"
                          style={{ backgroundColor: swatch }}
                        />
                      )
                    )}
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
        <span className="block text-xs font-medium text-slate-400">SVG Motion & Cards</span>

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
  );
};
