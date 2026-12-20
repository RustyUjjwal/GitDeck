import { MixtapeConfig } from '../types/studio';
import { DEFAULT_MIXTAPE_CONFIG, STORAGE_KEY } from './defaultConfig';
import { sanitizeConfig } from './sanitize';

export function loadInitialConfig(): MixtapeConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MIXTAPE_CONFIG;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return DEFAULT_MIXTAPE_CONFIG;
    }
    return sanitizeConfig(parsed as Partial<MixtapeConfig>);
  } catch {
    return DEFAULT_MIXTAPE_CONFIG;
  }
}

export function saveConfig(config: MixtapeConfig): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function clearSavedConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
