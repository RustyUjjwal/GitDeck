import React from 'react';
import { resolveValorantRank, VALORANT_RANK_LIST } from '../../../config/presets';
import { MixtapeConfig, ValorantRankId } from '../../../types/studio';

interface ValorantRankSectionProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
}

export const ValorantRankSection: React.FC<ValorantRankSectionProps> = ({ config, onChange }) => {
  if (config.templateId !== 'valorant') return null;

  const resolvedRank = resolveValorantRank(config);
  const currentRankId: ValorantRankId = config.valorantRankId || 'auto';
  const selectRank = (rankId: ValorantRankId) =>
    onChange((prev) => ({ ...prev, valorantRankId: rankId }));

  return (
    <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">Competitive Rank</span>
        <span
          className="text-[11px] font-mono font-semibold"
          style={{ color: resolvedRank.primary }}
        >
          {resolvedRank.title}
        </span>
      </div>

      <button
        type="button"
        onClick={() => selectRank('auto')}
        className={`w-full flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
          currentRankId === 'auto'
            ? 'border-sky-500/70 bg-sky-500/10 text-slate-100 font-semibold'
            : 'border-slate-800 bg-[#11151d]/70 text-slate-300 hover:border-slate-700'
        }`}
      >
        <span>Auto (by contributions)</span>
        <span className="font-mono text-[11px] text-slate-400">
          {currentRankId === 'auto' ? resolvedRank.label : 'Dynamic'}
        </span>
      </button>

      <div className="grid grid-cols-3 gap-1.5">
        {VALORANT_RANK_LIST.map((rank) => {
          const selected = currentRankId === rank.id;
          return (
            <button
              key={rank.id}
              type="button"
              onClick={() => selectRank(rank.id)}
              className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-left text-[11px] transition-colors cursor-pointer ${
                selected
                  ? 'bg-slate-800/90 text-white font-semibold'
                  : 'border-slate-800 bg-[#11151d]/70 text-slate-300 hover:border-slate-700 hover:text-slate-100'
              }`}
              style={
                selected
                  ? { borderColor: rank.primary, backgroundColor: `${rank.primary}1a` }
                  : undefined
              }
            >
              <span
                className="h-2.5 w-2.5 rounded-xs shrink-0 ring-1 ring-white/15"
                style={{ backgroundColor: rank.primary }}
              />
              <span className="truncate">{rank.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
