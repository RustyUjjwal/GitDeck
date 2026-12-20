import { useCallback, useEffect, useState } from 'react';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { ReadmeTemplateId } from '../types/studio';

const FAVORITES_STORAGE_KEY = 'gitdeck_favorite_themes';

function readInitialFavorites(): ReadmeTemplateId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<ReadmeTemplateId>();
    const valid: ReadmeTemplateId[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && item in TEMPLATE_REGISTRY) {
        const id = item as ReadmeTemplateId;
        if (!seen.has(id)) {
          seen.add(id);
          valid.push(id);
        }
      }
    }
    return valid;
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

  const isFavorite = useCallback(
    (id: ReadmeTemplateId) => favoriteIds.includes(id),
    [favoriteIds]
  );

  return {
    favoriteIds,
    toggleFavorite,
    isFavorite,
  };
}
