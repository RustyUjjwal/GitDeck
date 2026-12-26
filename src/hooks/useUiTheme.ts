import { useCallback, useEffect, useState } from 'react';

export type UiTheme = 'dark' | 'light';

const STORAGE_KEY = 'gitdeck_ui_theme';

function readInitialUiTheme(): UiTheme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Storage may be unavailable in restricted contexts
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyThemeToDocument(theme: UiTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors
  }
}

export function useUiTheme() {
  const [uiTheme, setUiThemeState] = useState<UiTheme>(readInitialUiTheme);

  useEffect(() => {
    applyThemeToDocument(uiTheme);
  }, [uiTheme]);

  const setUiTheme = useCallback((next: UiTheme) => {
    applyThemeToDocument(next);
    setUiThemeState(next);
  }, []);

  const toggleUiTheme = useCallback(() => {
    setUiThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { uiTheme, setUiTheme, toggleUiTheme };
}
