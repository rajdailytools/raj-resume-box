import { useEffect, useState } from 'react';

const COUNTRY_PREF_KEY = 'rajresumebox-preferred-country';

export interface CountryPreference {
  slug: string;
  paperSize: 'A4' | 'US Letter';
  language: string;
  dateFormat: string;
  remember: boolean;
}

export function useCountryPreference() {
  const [preference, setPreference] = useState<CountryPreference | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(COUNTRY_PREF_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as CountryPreference;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<CountryPreference | null>).detail;
      setPreference(detail);
    };
    window.addEventListener('rajresumebox-country-updated', onSync);
    return () => window.removeEventListener('rajresumebox-country-updated', onSync);
  }, []);

  const savePreference = (next: CountryPreference) => {
    setPreference(next);
    try {
      if (next.remember) {
        localStorage.setItem(COUNTRY_PREF_KEY, JSON.stringify(next));
      } else {
        localStorage.removeItem(COUNTRY_PREF_KEY);
      }
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('rajresumebox-country-updated', { detail: next }));
  };

  const clearPreference = () => {
    setPreference(null);
    try {
      localStorage.removeItem(COUNTRY_PREF_KEY);
    } catch {
      // Ignore
    }
    window.dispatchEvent(new CustomEvent('rajresumebox-country-updated', { detail: null }));
  };

  return { preference, savePreference, clearPreference };
}
