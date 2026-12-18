import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { DEFAULT_THEME, THEME_STORAGE_KEY, readTheme, saveTheme, type ThemePreferences } from '@/lib/theme';
interface ThemeContextValue { preferences: ThemePreferences; effectiveMode: 'light' | 'dark'; update: (value: Partial<ThemePreferences>) => void; reset: () => void }
const ThemeContext = createContext<ThemeContextValue | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) {
 const [preferences, setPreferences] = useState(readTheme);
 const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
 const effectiveMode = preferences.mode === 'system' ? systemDark ? 'dark' : 'light' : preferences.mode;
 useEffect(() => {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const change = () => setSystemDark(query.matches);
  query.addEventListener('change', change);
  const storage = (event: StorageEvent) => { if (event.key === THEME_STORAGE_KEY || event.key === null) setPreferences(readTheme()); };
  window.addEventListener('storage', storage);
  return () => { query.removeEventListener('change', change); window.removeEventListener('storage', storage); };
 }, []);
 useEffect(() => {
  const root = document.documentElement;
  root.classList.toggle('dark', effectiveMode === 'dark');
  root.style.colorScheme = effectiveMode;
  root.dataset.palette = preferences.palette;
  root.dataset.corners = preferences.corners;
  root.dataset.motion = preferences.reducedMotion ? 'reduced' : 'full';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', `hsl(${getComputedStyle(root).getPropertyValue('--background').trim()})`);
 }, [preferences, effectiveMode]);
 const update = useCallback((value: Partial<ThemePreferences>) => {
  setPreferences(previous => { const next = { ...previous, ...value }; if (!saveTheme(next)) toast.error('Appearance applied for this session. Browser storage is unavailable.'); return next; });
 }, []);
 const reset = useCallback(() => { update({ ...DEFAULT_THEME }); toast.success('Appearance reset to system defaults.'); }, [update]);
 return <ThemeContext.Provider value={{ preferences, effectiveMode, update, reset }}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
 const value = useContext(ThemeContext);
 if (!value) throw new Error('useTheme requires ThemeProvider.');
 return value;
}
