export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemePalette = 'teal' | 'forest' | 'terracotta';
export interface ThemePreferences { mode: ThemeMode; palette: ThemePalette; corners: 'rounded' | 'crisp'; reducedMotion: boolean }
export const THEME_STORAGE_KEY = 'caremedic.appearance.v1';
export const DEFAULT_THEME: ThemePreferences = { mode: 'system', palette: 'teal', corners: 'rounded', reducedMotion: false };
export function normalizeTheme(value: unknown): ThemePreferences {
 const item = value && typeof value === 'object' ? value as Record<string, unknown> : {};
 return { mode: ['light', 'dark', 'system'].includes(String(item.mode)) ? item.mode as ThemeMode : 'system', palette: ['teal', 'forest', 'terracotta'].includes(String(item.palette)) ? item.palette as ThemePalette : 'teal', corners: item.corners === 'crisp' ? 'crisp' : 'rounded', reducedMotion: item.reducedMotion === true };
}
export function readTheme(): ThemePreferences {
 try { return normalizeTheme(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) || 'null')); }
 catch { return { ...DEFAULT_THEME }; }
}
export function saveTheme(preferences: ThemePreferences): boolean {
 try { localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(preferences)); return true; }
 catch { return false; }
}
