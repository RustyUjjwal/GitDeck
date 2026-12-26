import React, { useRef, useState } from 'react';
import { ArchiveRestore, Download, FileJson, Upload } from 'lucide-react';
import {
  buildBackupFilename,
  mergeFavoriteIds,
  mergeSnapshots,
  parseBackupJson,
  serializeBackupJson,
} from '../../config/backup';
import { SavedSnapshot, saveSnapshots } from '../../config/snapshots';
import { downloadTextFile } from '../../export/download';
import { MixtapeConfig, ReadmeTemplateId } from '../../types/studio';

interface BackupSectionProps {
  config: MixtapeConfig;
  snapshots: SavedSnapshot[];
  favoriteIds: ReadmeTemplateId[];
  onRestoreConfig: (config: MixtapeConfig) => void;
  onUpdateSnapshots: (snapshots: SavedSnapshot[]) => void;
  onReplaceFavorites: (ids: ReadmeTemplateId[]) => void;
}

const MAX_IMPORT_BYTES = 5 * 1024 * 1024;

export const BackupSection: React.FC<BackupSectionProps> = ({
  config,
  snapshots,
  favoriteIds,
  onRestoreConfig,
  onUpdateSnapshots,
  onReplaceFavorites,
}) => {
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportFullBackup = () => {
    const filename = buildBackupFilename(config.username || 'profile');
    const json = serializeBackupJson(config, snapshots, favoriteIds);
    downloadTextFile(filename, json, 'application/json;charset=utf-8');
    setFeedback({
      kind: 'ok',
      text: `Downloaded backup (${snapshots.length} ${
        snapshots.length === 1 ? 'snapshot' : 'snapshots'
      }, ${favoriteIds.length} ${favoriteIds.length === 1 ? 'favorite' : 'favorites'}).`,
    });
  };

  const handleExportConfigOnly = () => {
    downloadTextFile(
      `${config.username || 'profile'}-preset.json`,
      `${JSON.stringify(config, null, 2)}\n`,
      'application/json;charset=utf-8'
    );
    setFeedback({ kind: 'ok', text: 'Downloaded preset config JSON.' });
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_IMPORT_BYTES) {
      setFeedback({
        kind: 'err',
        text: 'File is too large (max 5 MB). Choose a valid GitDeck JSON backup.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setFeedback({
        kind: 'err',
        text: 'Could not read the selected file. Please try again.',
      });
    };
    reader.onload = () => {
      try {
        const parsed = parseBackupJson(String(reader.result || ''));
        onRestoreConfig(parsed.config);

        if (parsed.kind === 'config') {
          setFeedback({
            kind: 'ok',
            text: `Loaded config for ${parsed.config.displayName}.`,
          });
          return;
        }

        const parts: string[] = [`config for ${parsed.config.displayName}`];
        let storageWarning = false;

        if (parsed.snapshots !== undefined) {
          const nextSnapshots =
            importMode === 'replace'
              ? parsed.snapshots
              : mergeSnapshots(snapshots, parsed.snapshots);
          const saved = saveSnapshots(nextSnapshots);
          if (saved) {
            onUpdateSnapshots(nextSnapshots);
            parts.push(
              `${parsed.snapshots.length} ${
                parsed.snapshots.length === 1 ? 'snapshot' : 'snapshots'
              }`
            );
          } else {
            storageWarning = true;
          }
        }

        if (parsed.favoriteIds !== undefined) {
          const nextFavorites =
            importMode === 'replace'
              ? parsed.favoriteIds
              : mergeFavoriteIds(favoriteIds, parsed.favoriteIds);
          onReplaceFavorites(nextFavorites);
          parts.push(
            `${parsed.favoriteIds.length} ${
              parsed.favoriteIds.length === 1 ? 'favorite' : 'favorites'
            }`
          );
        }

        setFeedback({
          kind: storageWarning ? 'err' : 'ok',
          text: storageWarning
            ? `Restored config, but browser storage was full so snapshots could not be saved.`
            : `Restored ${parts.join(', ')}.`,
        });
      } catch (err) {
        setFeedback({
          kind: 'err',
          text:
            err instanceof Error
              ? err.message
              : 'Invalid backup file. Please choose a valid JSON export.',
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-xs font-semibold text-[#171717] dark:text-[#f0f0ec]">
          JSON Backup &amp; Restore
        </h3>
        <p className="mt-1 text-[11px] text-[#6b6b66] dark:text-[#8c8c85] leading-relaxed">
          Back up your active setup, saved snapshots, and favorite themes to a single JSON file.
          Importing also accepts a plain{' '}
          <code className="text-[#171717] dark:text-[#f0f0ec]">studio-config.json</code>.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-md border border-[#e2e2dd] bg-[#fafaf8] px-2.5 py-1.5 text-[11px] text-[#52524e] dark:border-[#2a2a26] dark:bg-[#1a1a17] dark:text-[#a8a8a0]">
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          <ArchiveRestore className="h-3.5 w-3.5 shrink-0 opacity-75" />
          <span className="truncate font-mono tabular-nums">
            {snapshots.length} snap · {favoriteIds.length} fav
          </span>
        </span>
        <div
          className="flex items-center gap-0.5 rounded-[4px] border border-[#e2e2dd] bg-[#efefeb] p-0.5 dark:border-[#30302b] dark:bg-[#111110] shrink-0"
          role="group"
          aria-label="Backup import mode"
        >
          {(['merge', 'replace'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setImportMode(mode)}
              aria-pressed={importMode === mode}
              className={`rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium capitalize transition-colors cursor-pointer ${
                importMode === mode
                  ? 'bg-white text-[#171717] shadow-2xs dark:bg-[#2c2c27] dark:text-[#f0f0ec]'
                  : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileSelected}
        className="hidden"
      />

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleExportFullBackup}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#171717] bg-[#171717] px-3 py-2 text-xs font-medium text-[#fafaf8] hover:bg-[#2c2c2a] dark:border-[#f0f0ec] dark:bg-[#f0f0ec] dark:text-[#111110] dark:hover:bg-white transition-colors cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Export Backup
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
        >
          <Upload className="h-3.5 w-3.5" />
          Import JSON
        </button>
      </div>

      <button
        type="button"
        onClick={handleExportConfigOnly}
        className="inline-flex items-center gap-1.5 text-[11px] text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec] transition-colors cursor-pointer"
      >
        <FileJson className="h-3.5 w-3.5" />
        Export active config only (preset JSON)
      </button>

      {feedback && (
        <p
          role={feedback.kind === 'err' ? 'alert' : 'status'}
          className={`text-[11px] leading-relaxed wrap-url ${
            feedback.kind === 'err' ? 'status-error-text' : 'status-success-text'
          }`}
        >
          <strong className="font-semibold">
            {feedback.kind === 'err' ? 'Backup error:' : 'Done:'}
          </strong>{' '}
          {feedback.text}
        </p>
      )}
    </div>
  );
};
