import { Language, SavedCalculationRecord, ThemeMode } from '../types';

const LANG_KEY = 'appLanguage';
const THEME_KEY = 'faraid_theme_mode';
const HISTORY_KEY = 'faraid_calculation_history_v1';
const MAX_HISTORY_ITEMS = 25;

export const isStorageAvailable = (): boolean => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const testKey = '__faraid_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

export const getSavedLanguage = (): Language | null => {
  if (!isStorageAvailable()) return null;
  try {
    const val = window.localStorage.getItem(LANG_KEY);
    if (val === 'en' || val === 'ml' || val === 'ta' || val === 'ar') {
      return val;
    }
    return null;
  } catch {
    return null;
  }
};

export const saveLanguage = (lang: Language): boolean => {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(LANG_KEY, lang);
    return true;
  } catch {
    return false;
  }
};

export const getSavedTheme = (): ThemeMode => {
  if (!isStorageAvailable()) return 'light';
  try {
    const val = window.localStorage.getItem(THEME_KEY);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

export const saveTheme = (theme: ThemeMode): boolean => {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
    return true;
  } catch {
    return false;
  }
};

export const getCalculationHistory = (): SavedCalculationRecord[] => {
  if (!isStorageAvailable()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedCalculationRecord =>
        Boolean(item && typeof item.id === 'string' && Array.isArray(item.heirs) && (item.deceasedGender === 'Male' || item.deceasedGender === 'Female'))
    );
  } catch {
    return [];
  }
};

export const saveCalculationToHistory = (record: SavedCalculationRecord): { ok: boolean; records: SavedCalculationRecord[] } => {
  if (!isStorageAvailable()) {
    return { ok: false, records: [] };
  }
  try {
    const existing = getCalculationHistory();
    const updated = [record, ...existing.filter(item => item.id !== record.id)].slice(0, MAX_HISTORY_ITEMS);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return { ok: true, records: updated };
  } catch {
    return { ok: false, records: getCalculationHistory() };
  }
};

export const deleteHistoryEntry = (id: string): SavedCalculationRecord[] => {
  if (!isStorageAvailable()) return [];
  try {
    const updated = getCalculationHistory().filter(item => item.id !== id);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return getCalculationHistory();
  }
};

export const clearCalculationHistory = (): boolean => {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    return true;
  } catch {
    return false;
  }
};
