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

export function useUiTheme() {
  const [uiTheme, setUiTheme] = useState<UiTheme>(readInitialUiTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', uiTheme === 'dark');
    root.style.colorScheme = uiTheme;
    try {
      window.localStorage.setItem(STORAGE_KEY, uiTheme);
    } catch {
      // Ignore storage write errors
    }
  }, [uiTheme]);

  const toggleUiTheme = useCallback(() => {
    setUiTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { uiTheme, setUiTheme, toggleUiTheme };
}
