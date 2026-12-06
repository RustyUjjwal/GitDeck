import React from 'react';
import { isCardVisible } from '../../config/defaults';
import { THEME_PRESETS } from '../../config/presets';
import { MixtapeConfig, TemplateUiMeta, ThemePresetId } from '../../types/studio';
import { AccentOverrideSection } from './style/AccentOverrideSection';
import { AdaptiveSchemeSection } from './style/AdaptiveSchemeSection';
import { CardOrderSection } from './style/CardOrderSection';
import { CustomFontSection } from './style/CustomFontSection';
import { getDualStyleSpec } from './style/dualStyleSpec';
import { ValorantRankSection } from './style/ValorantRankSection';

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
  const dualSpec = getDualStyleSpec(config.templateId, config, onChange);
  const checkboxAccent = dualSpec?.accentCheckboxClass || 'accent-sky-500';

  if (dualSpec) {
    const keys = Object.keys(dualSpec.presets);
    return (
      <div className="space-y-4">
        <div>
          <span className="block text-xs font-medium text-slate-400 mb-2">
            {dualSpec.heading}
          </span>
          <div className="space-y-2">
            {keys.map((id, idx) => {
              const preset = dualSpec.presets[id];
              const selected = dualSpec.activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => dualSpec.onSelect(id)}
                  className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                    selected
                      ? dualSpec.selectedClasses[idx % dualSpec.selectedClasses.length]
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

        <ValorantRankSection config={config} onChange={onChange} />
        <AdaptiveSchemeSection
          config={config}
          checkboxAccent={checkboxAccent}
          onChange={onChange}
        />
        <AccentOverrideSection
          config={config}
          checkboxAccent={checkboxAccent}
          onChange={onChange}
        />
        <CustomFontSection
          config={config}
          checkboxAccent={checkboxAccent}
          onChange={onChange}
        />

        <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
          <span className="block text-xs font-medium text-slate-400">
            {dualSpec.motionHeading}
          </span>

          <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
            <span className="text-xs text-slate-300">{uiMeta.motionLabel}</span>
            <input
              type="checkbox"
              checked={config.animateReels}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, animateReels: e.target.checked }))
              }
              className={`h-4 w-4 ${dualSpec.accentCheckboxClass} rounded cursor-pointer`}
            />
          </label>
        </div>

        <CardOrderSection
          config={config}
          checkboxAccent={checkboxAccent}
          onChange={onChange}
        />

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
          Cassette Stock &amp; Palette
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

      <AdaptiveSchemeSection
        config={config}
        checkboxAccent={checkboxAccent}
        onChange={onChange}
      />
      <AccentOverrideSection
        config={config}
        checkboxAccent={checkboxAccent}
        onChange={onChange}
      />
      <CustomFontSection
        config={config}
        checkboxAccent={checkboxAccent}
        onChange={onChange}
      />

      <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
        <span className="block text-xs font-medium text-slate-400">SVG Motion</span>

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
          <span className="text-xs text-slate-300">Animate scrolling spine ticker</span>
          <input
            type="checkbox"
            disabled={!isCardVisible(config, 'spine.svg')}
            checked={config.animateSpine}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, animateSpine: e.target.checked }))
            }
            className="h-4 w-4 accent-sky-500 rounded cursor-pointer disabled:opacity-40"
          />
        </label>
      </div>

      <CardOrderSection
        config={config}
        checkboxAccent={checkboxAccent}
        onChange={onChange}
      />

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
