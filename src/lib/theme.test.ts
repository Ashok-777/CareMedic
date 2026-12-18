import { DEFAULT_THEME, normalizeTheme } from '@/lib/theme';
export interface ThemeTestResult { name: string; passed: true }
export function runThemeTests(): ThemeTestResult[] {
 const results: ThemeTestResult[] = [];
 const check = (name: string, condition: boolean) => { if (!condition) throw new Error(name); results.push({ name, passed: true }); };
 const invalid = normalizeTheme({ mode: 'invalid', palette: 'invalid', corners: 'invalid', reducedMotion: 'true' });
 check('Invalid stored preferences use safe defaults', JSON.stringify(invalid) === JSON.stringify(DEFAULT_THEME));
 check('Null preferences do not crash startup', normalizeTheme(null).mode === 'system');
 check('Dark preference is retained', normalizeTheme({ mode: 'dark' }).mode === 'dark');
 check('Light preference is retained', normalizeTheme({ mode: 'light' }).mode === 'light');
 check('System preference is retained', normalizeTheme({ mode: 'system' }).mode === 'system');
 check('Forest accent is retained', normalizeTheme({ palette: 'forest' }).palette === 'forest');
 check('Terracotta accent is retained', normalizeTheme({ palette: 'terracotta' }).palette === 'terracotta');
 check('Crisp panels are retained', normalizeTheme({ corners: 'crisp' }).corners === 'crisp');
 check('Reduced motion uses a strict boolean', normalizeTheme({ reducedMotion: true }).reducedMotion);
 check('Extra stored fields are discarded', !('secret' in normalizeTheme({ secret: 'not-a-setting' })));
 return results;
}
