import {
  type ReactNode,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

import { storage } from '@/services/storage/localStorage';

import { ThemeContext } from './theme.context';
import type { Theme } from './theme.types';
import {
  applyTheme,
  readTheme,
  resolveTheme,
  subscribeToSystemTheme,
  THEME_STORAGE_KEY,
} from './theme.utils';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setSelectedTheme] = useState(readTheme);

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (theme === 'system') {
        return subscribeToSystemTheme(onChange);
      }

      return () => {};
    },
    [theme],
  );
  const resolvedTheme = useSyncExternalStore(subscribe, () => resolveTheme(theme));

  useLayoutEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    setSelectedTheme(nextTheme);
    return storage.set(THEME_STORAGE_KEY, nextTheme);
  }, []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}
