import { storage } from '@/services/storage/localStorage';

import type { ResolvedTheme, Theme } from './theme.types';

export const THEME_STORAGE_KEY = 'orbit:theme';
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export function readTheme(): Theme {
  const result = storage.get(THEME_STORAGE_KEY);

  if (result.success) {
    const value = result.data;

    if (value === 'light' || value === 'dark' || value === 'system') {
      return value;
    }
  }

  return 'system';
}

export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme !== 'system') {
    return theme;
  }

  return window.matchMedia?.(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

export function subscribeToSystemTheme(onChange: () => void) {
  const mediaQuery = window.matchMedia?.(DARK_SCHEME_QUERY);

  mediaQuery?.addEventListener('change', onChange);

  return () => mediaQuery?.removeEventListener('change', onChange);
}

export function applyTheme(resolvedTheme: ResolvedTheme) {
  const root = document.documentElement;

  root.classList.toggle('dark', resolvedTheme === 'dark');
  root.style.colorScheme = resolvedTheme;

  const background = getComputedStyle(root).getPropertyValue('--background').trim();

  if (background) {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background);
  }
}
