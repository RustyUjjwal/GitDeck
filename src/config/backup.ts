import { MixtapeConfig, ReadmeTemplateId } from '../types/studio';
import { sanitizeConfig } from './sanitize';
import { MAX_SNAPSHOTS, SavedSnapshot, sanitizeSnapshots } from './snapshots';
import { TEMPLATE_REGISTRY } from './templates';

const BACKUP_APP_ID = 'gitdeck';
const BACKUP_FORMAT_VERSION = 1;

interface StudioBackup {
  app: typeof BACKUP_APP_ID;
  version: typeof BACKUP_FORMAT_VERSION;
  exportedAt: string;
  config: MixtapeConfig;
  snapshots: SavedSnapshot[];
  favoriteIds: ReadmeTemplateId[];
}

interface ParsedBackupImport {
  kind: 'backup' | 'config';
  config: MixtapeConfig;
  snapshots?: SavedSnapshot[];
  favoriteIds?: ReadmeTemplateId[];
  exportedAt?: string;
}

const KNOWN_CONFIG_KEYS = new Set<string>([
  'templateId',
  'username',
  'displayName',
  'bio',
  'location',
  'role',
  'website',
  'tracks',
  'genres',
  'workflow',
  'themeId',
  'hiddenCards',
  'cardOrder',
  'weeklyBars',
  'recentCommits',
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function sanitizeFavoriteIds(raw: unknown): ReadmeTemplateId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<ReadmeTemplateId>();
  const valid: ReadmeTemplateId[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item in TEMPLATE_REGISTRY) {
      const id = item as ReadmeTemplateId;
      if (!seen.has(id)) {
        seen.add(id);
        valid.push(id);
      }
    }
  }
  return valid;
}

function createBackupPayload(
  config: MixtapeConfig,
  snapshots: SavedSnapshot[],
  favoriteIds: ReadmeTemplateId[]
): StudioBackup {
  return {
    app: BACKUP_APP_ID,
    version: BACKUP_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    config: sanitizeConfig(config),
    snapshots: sanitizeSnapshots(snapshots),
    favoriteIds: sanitizeFavoriteIds(favoriteIds),
  };
}

export function serializeBackupJson(
  config: MixtapeConfig,
  snapshots: SavedSnapshot[],
  favoriteIds: ReadmeTemplateId[]
): string {
  return `${JSON.stringify(createBackupPayload(config, snapshots, favoriteIds), null, 2)}\n`;
}

export function buildBackupFilename(username: string, date = new Date()): string {
  const safeUser =
    username
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || 'profile';
  const stamp = Number.isNaN(date.getTime()) ? 'export' : date.toISOString().slice(0, 10);
  return `gitdeck-backup-${safeUser}-${stamp}.json`;
}

export function parseBackupJson(rawText: string): ParsedBackupImport {
  if (!rawText || !rawText.trim()) {
    throw new Error('The selected file is empty.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Invalid JSON syntax. Please choose a valid GitDeck backup or config file.');
  }

  if (!isPlainObject(parsed)) {
    throw new Error('Invalid backup structure. Expected a JSON object.');
  }

  const isBackupEnvelope =
    isPlainObject(parsed.config) &&
    (parsed.app === BACKUP_APP_ID ||
      'snapshots' in parsed ||
      'favoriteIds' in parsed ||
      'version' in parsed);

  if (isBackupEnvelope) {
    const configObj = parsed.config as Partial<MixtapeConfig>;
    const config = sanitizeConfig(configObj);
    const hasSnapshots = Array.isArray(parsed.snapshots);
    const hasFavorites = Array.isArray(parsed.favoriteIds);
    return {
      kind: 'backup',
      config,
      snapshots: hasSnapshots ? sanitizeSnapshots(parsed.snapshots) : undefined,
      favoriteIds: hasFavorites ? sanitizeFavoriteIds(parsed.favoriteIds) : undefined,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : undefined,
    };
  }

  const hasKnownConfigKey = Object.keys(parsed).some((key) => KNOWN_CONFIG_KEYS.has(key));
  if (!hasKnownConfigKey) {
    throw new Error(
      'Unrecognized JSON file. Choose a GitDeck backup JSON or a studio-config.json export.'
    );
  }

  return {
    kind: 'config',
    config: sanitizeConfig(parsed as Partial<MixtapeConfig>),
  };
}

export function mergeSnapshots(
  existing: SavedSnapshot[],
  incoming: SavedSnapshot[]
): SavedSnapshot[] {
  const byId = new Map<string, SavedSnapshot>();
  for (const snap of incoming) {
    byId.set(snap.id, snap);
  }
  for (const snap of existing) {
    if (!byId.has(snap.id)) {
      byId.set(snap.id, snap);
    }
  }
  return Array.from(byId.values()).slice(0, MAX_SNAPSHOTS);
}

export function mergeFavoriteIds(
  existing: ReadmeTemplateId[],
  incoming: ReadmeTemplateId[]
): ReadmeTemplateId[] {
  const seen = new Set<ReadmeTemplateId>();
  const merged: ReadmeTemplateId[] = [];
  for (const id of [...incoming, ...existing]) {
    if (!seen.has(id)) {
      seen.add(id);
      merged.push(id);
    }
  }
  return merged;
}
