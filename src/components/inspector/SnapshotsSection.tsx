import React, { useState } from 'react';
import { BookmarkPlus, Check, RefreshCw, Trash2 } from 'lucide-react';
import {
  createSnapshot,
  formatSnapshotTimestamp,
  MAX_SNAPSHOTS,
  SavedSnapshot,
  saveSnapshots,
} from '../../config/snapshots';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { THEME_SWATCHES } from '../../config/themeCatalog';
import { isCardVisible } from '../../config/defaults';
import { MixtapeConfig } from '../../types/studio';
import { INPUT_CLASS } from './styles';

interface SnapshotsSectionProps {
  config: MixtapeConfig;
  snapshots: SavedSnapshot[];
  onChangeSnapshots: (next: SavedSnapshot[]) => void;
  onLoadSnapshot: (config: MixtapeConfig) => void;
}

export const SnapshotsSection: React.FC<SnapshotsSectionProps> = ({
  config,
  snapshots,
  onChangeSnapshots,
  onLoadSnapshot,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const persist = (next: SavedSnapshot[], okText: string) => {
    const saved = saveSnapshots(next);
    if (saved) {
      onChangeSnapshots(next);
      setNotice({ kind: 'ok', text: okText });
    } else {
      setNotice({
        kind: 'err',
        text: 'Browser storage is full. Delete an older snapshot or remove large custom fonts first.',
      });
    }
  };

  const handleSaveNew = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultLabel = `${TEMPLATE_REGISTRY[config.templateId].label} · ${
      config.username || 'profile'
    }`;
    const snap = createSnapshot(nameInput.trim() || defaultLabel, config);
    const next = [snap, ...snapshots].slice(0, MAX_SNAPSHOTS);
    const saved = saveSnapshots(next);
    if (saved) {
      onChangeSnapshots(next);
      setNameInput('');
      setNotice({ kind: 'ok', text: `Saved “${snap.name}”.` });
    } else {
      setNotice({
        kind: 'err',
        text: 'Browser storage is full. Delete an older snapshot or remove large custom fonts first.',
      });
    }
  };

  const handleOverwrite = (id: string, name: string) => {
    const updated = snapshots.map((snap) =>
      snap.id === id ? createSnapshot(name, config) : snap
    );
    // Keep stable ID so confirmation/focus stays coherent
    const stable = updated.map((snap, idx) =>
      snapshots[idx].id === id ? { ...snap, id } : snap
    );
    persist(stable, `Updated “${name}” with current setup.`);
  };

  const handleDelete = (id: string, name: string) => {
    const next = snapshots.filter((snap) => snap.id !== id);
    setConfirmDeleteId(null);
    persist(next, `Deleted “${name}”.`);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-[#171717] dark:text-[#f0f0ec]">
          Saved Snapshots
        </h3>
        <span className="font-mono text-[11px] text-[#6b6b66] dark:text-[#8c8c85] tabular-nums">
          {snapshots.length}/{MAX_SNAPSHOTS}
        </span>
      </div>

      <form onSubmit={handleSaveNew} className="flex items-center gap-1.5">
        <input
          type="text"
          value={nameInput}
          maxLength={60}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Snapshot name (optional)"
          className={`${INPUT_CLASS} py-1.5 text-xs`}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#171717] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#171717] hover:text-[#fafaf8] dark:border-[#52524a] dark:bg-[#232320] dark:text-[#f0f0ec] dark:hover:bg-[#f0f0ec] dark:hover:text-[#111110] transition-colors shrink-0 cursor-pointer"
        >
          <BookmarkPlus className="h-3.5 w-3.5" />
          Save
        </button>
      </form>

      {notice && (
        <p
          role={notice.kind === 'err' ? 'alert' : 'status'}
          className={`text-[11px] leading-relaxed wrap-url ${
            notice.kind === 'err' ? 'status-error-text' : 'status-success-text'
          }`}
        >
          <strong className="font-semibold">
            {notice.kind === 'err' ? 'Snapshot error:' : 'Saved:'}
          </strong>{' '}
          {notice.text}
        </p>
      )}

      {snapshots.length === 0 ? (
        <p className="rounded-md border border-dashed border-[#d6d6d0] px-3 py-3 text-[11px] text-[#6b6b66] dark:border-[#30302b] dark:text-[#8c8c85]">
          Save local checkpoints of your favorite theme setups to compare and switch back anytime.
        </p>
      ) : (
        <ul className="divide-y divide-[#e2e2dd] rounded-md border border-[#e2e2dd] bg-white dark:divide-[#2a2a26] dark:border-[#2a2a26] dark:bg-[#1a1a17]">
          {snapshots.map((snap) => {
            const def = TEMPLATE_REGISTRY[snap.templateId];
            const total = Object.keys(def.svgMeta).length;
            const visible = Object.keys(def.svgMeta).filter((f) =>
              isCardVisible(snap.config, f)
            ).length;
            const confirming = confirmDeleteId === snap.id;

            return (
              <li key={snap.id} className="px-3 py-2.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-white/15"
                        style={{ backgroundColor: THEME_SWATCHES[snap.templateId] }}
                      />
                      <span className="text-xs font-medium text-[#171717] dark:text-[#f0f0ec] truncate">
                        {snap.name}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#6b6b66] dark:text-[#8c8c85] truncate">
                      {def.label} · {visible}/{total} cards
                      {snap.savedAt ? ` · ${formatSnapshotTimestamp(snap.savedAt)}` : ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onLoadSnapshot(snap.config);
                      setNotice({ kind: 'ok', text: `Loaded “${snap.name}”.` });
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded border border-[#d6d6d0] bg-[#fafaf8] px-2 py-1 text-[11px] font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#34342e] dark:bg-[#232320] dark:text-[#f0f0ec] dark:hover:bg-[#2c2c27] transition-colors cursor-pointer"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    title="Overwrite with current setup"
                    aria-label={`Overwrite ${snap.name}`}
                    onClick={() => handleOverwrite(snap.id, snap.name)}
                    className="inline-flex items-center justify-center rounded border border-[#d6d6d0] bg-white p-1 text-[#6b6b66] hover:text-[#171717] hover:bg-[#efefeb] dark:border-[#34342e] dark:bg-[#1c1c1a] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </button>
                  {confirming ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(snap.id, snap.name)}
                      className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2 py-1 text-[11px] font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-300 transition-colors cursor-pointer"
                    >
                      <Check className="h-3 w-3" />
                      Confirm
                    </button>
                  ) : (
                    <button
                      type="button"
                      title="Delete snapshot"
                      aria-label={`Delete ${snap.name}`}
                      onClick={() => setConfirmDeleteId(snap.id)}
                      className="inline-flex items-center justify-center rounded border border-[#d6d6d0] bg-white p-1 text-[#6b6b66] hover:text-rose-600 hover:border-rose-300 dark:border-[#34342e] dark:bg-[#1c1c1a] dark:text-[#8c8c85] dark:hover:text-rose-400 dark:hover:border-rose-500/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
