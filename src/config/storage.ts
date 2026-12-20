import { MixtapeConfig } from '../types/studio';
import { DEFAULT_MIXTAPE_CONFIG, STORAGE_KEY } from './defaultConfig';
import { sanitizeConfig } from './sanitize';

export function encodeConfigToShareUrl(config: MixtapeConfig): string {
  const {
    avatarDataUri: _omitAvatar,
    valorantFontDataUri: _omitFont,
    customFonts: _omitCustomFonts,
    ...shareable
  } = config;
  const json = JSON.stringify(shareable);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  const base64Url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#preset=${base64Url}`;
}

export function decodeConfigFromHash(hash: string): MixtapeConfig | null {
  try {
    const match = hash.match(/preset=([A-Za-z0-9_-]+)/);
    if (!match) return null;
    const base64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed: unknown = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return sanitizeConfig(parsed as Partial<MixtapeConfig>);
  } catch {
    return null;
  }
}

export function loadInitialConfig(): MixtapeConfig {
  try {
    if (typeof window !== 'undefined' && window.location.hash.includes('preset=')) {
      const fromHash = decodeConfigFromHash(window.location.hash);
      if (fromHash) return fromHash;
    }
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
