import type { ResumeData } from './types';

const STORAGE_PREFIX = 'rajresumebox-intl-builder-v1';

export function getDraftKey(country: string, preset: string): string {
  return `${STORAGE_PREFIX}:${country}:${preset}`;
}

export function saveResumeDraft(key: string, data: ResumeData): boolean {
  try {
    const payload = {
      savedAt: new Date().toISOString(),
      data,
    };
    localStorage.setItem(key, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export interface StoredDraftEnvelope {
  savedAt: string;
  data: ResumeData;
}

export function loadResumeDraft(key: string): StoredDraftEnvelope | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredDraftEnvelope;
    if (!parsed || typeof parsed !== 'object' || !parsed.data || !parsed.data.personal) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearResumeDraft(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function listSavedDraftKeys(): Array<{ key: string; label: string; savedAt: string }> {
  const results: Array<{ key: string; label: string; savedAt: string }> = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(STORAGE_PREFIX)) continue;
      const envelope = loadResumeDraft(k);
      if (!envelope) continue;
      const name = envelope.data.personal.fullName || 'Untitled Resume';
      const country = envelope.data.settings.country.toUpperCase();
      results.push({
        key: k,
        label: `${name} (${country} · ${envelope.data.settings.preset})`,
        savedAt: envelope.savedAt,
      });
    }
  } catch {
    // Ignore errors
  }
  return results.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
}
