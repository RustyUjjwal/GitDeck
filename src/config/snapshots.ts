import { MixtapeConfig, ReadmeTemplateId } from '../types/studio';
import { sanitizeConfig } from './sanitize';

const SNAPSHOTS_STORAGE_KEY = 'gitdeck_saved_snapshots';
export const MAX_SNAPSHOTS = 20;

export interface SavedSnapshot {
  id: string;
  name: string;
  templateId: ReadmeTemplateId;
  savedAt: string;
  config: MixtapeConfig;
}

export function sanitizeSnapshots(raw: unknown): SavedSnapshot[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: SavedSnapshot[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const item = entry as Partial<SavedSnapshot>;
    if (
      typeof item.id !== 'string' ||
      !item.id.trim() ||
      typeof item.name !== 'string' ||
      !item.config ||
      typeof item.config !== 'object' ||
      Array.isArray(item.config)
    ) {
      continue;
    }
    const id = item.id.trim().slice(0, 120);
    if (seen.has(id)) continue;
    seen.add(id);
    const config = sanitizeConfig(item.config);
    valid.push({
      id,
      name: item.name.trim().slice(0, 60) || 'Untitled snapshot',
      templateId: config.templateId,
      savedAt:
        typeof item.savedAt === 'string' && !Number.isNaN(new Date(item.savedAt).getTime())
          ? item.savedAt
          : new Date().toISOString(),
      config,
    });
    if (valid.length >= MAX_SNAPSHOTS) break;
  }
  return valid;
}

export function loadSnapshots(): SavedSnapshot[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SNAPSHOTS_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeSnapshots(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveSnapshots(snapshots: SavedSnapshot[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(
      SNAPSHOTS_STORAGE_KEY,
      JSON.stringify(snapshots.slice(0, MAX_SNAPSHOTS))
    );
    return true;
  } catch {
    return false;
  }
}

export function createSnapshot(name: string, config: MixtapeConfig): SavedSnapshot {
  const cleanName = name.trim().slice(0, 60) || 'Untitled snapshot';
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `snap_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    name: cleanName,
    templateId: config.templateId,
    savedAt: new Date().toISOString(),
    config: sanitizeConfig(config),
  };
}

export function formatSnapshotTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}
