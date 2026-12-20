import { useCallback, useEffect, useState } from 'react';
import { sanitizeFavoriteIds } from '../config/backup';
import { ReadmeTemplateId } from '../types/studio';

const FAVORITES_STORAGE_KEY = 'gitdeck_favorite_themes';

function readInitialFavorites(): ReadmeTemplateId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeFavoriteIds(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function useFavoriteThemes() {
  const [favoriteIds, setFavoriteIds] = useState<ReadmeTemplateId[]>(readInitialFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage write errors
    }
  }, [favoriteIds]);

  const toggleFavorite = useCallback((id: ReadmeTemplateId) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  }, []);

  const replaceFavorites = useCallback((next: ReadmeTemplateId[]) => {
    setFavoriteIds(sanitizeFavoriteIds(next));
  }, []);

  return {
    favoriteIds,
    toggleFavorite,
    replaceFavorites,
  };
}
