import { useEffect, useState } from 'react';

const FAVORITES_KEY = 'rajresumebox-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === FAVORITES_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) setFavorites(parsed);
        } catch {
          // Ignore malformed storage values
        }
      }
    };

    const onCustomSync = (e: Event) => {
      const detail = (e as CustomEvent<string[]>).detail;
      if (Array.isArray(detail)) setFavorites(detail);
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('rajresumebox-favorites-updated', onCustomSync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('rajresumebox-favorites-updated', onCustomSync);
    };
  }, [favorites]);

  const toggleFavorite = (slug: string) => {
    setFavorites((prev) => {
      const next = prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      window.dispatchEvent(new CustomEvent('rajresumebox-favorites-updated', { detail: next }));
      return next;
    });
  };

  const isFavorite = (slug: string) => favorites.includes(slug);

  const clearFavorites = () => {
    setFavorites([]);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([]));
    } catch {
      // Ignore
    }
    window.dispatchEvent(new CustomEvent('rajresumebox-favorites-updated', { detail: [] }));
  };

  return { favorites, count: favorites.length, toggleFavorite, isFavorite, clearFavorites };
}
