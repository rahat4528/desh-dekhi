import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'dd_theme';
const LEGACY_THEME_KEY = 'jk_theme';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    if (value === 'light' || value === 'dark') return value;

    const legacy = window.localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'light' || legacy === 'dark') {
      window.localStorage.setItem(THEME_KEY, legacy);
      window.localStorage.removeItem(LEGACY_THEME_KEY);
      return legacy;
    }
    return null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(storedTheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    if (meta) meta.content = storedTheme;
    document.documentElement.dataset.theme = storedTheme;
  } else {
    if (meta) meta.content = 'light dark';
    delete document.documentElement.dataset.theme;
  }
}

export function useTheme() {
  const [storedTheme, setStoredTheme] = useState(() => readStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const resolvedTheme = storedTheme ?? systemTheme;

  useEffect(() => {
    applyThemeToDocument(storedTheme);
  }, [storedTheme]);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function handleChange(event) {
      setSystemTheme(event.matches ? 'dark' : 'light');
    }

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === THEME_KEY) {
        setStoredTheme(readStoredTheme());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemTheme();

    try {
      if (target === currentSystem) {
        window.localStorage.removeItem(THEME_KEY);
        setStoredTheme(null);
      } else {
        window.localStorage.setItem(THEME_KEY, target);
        setStoredTheme(target);
      }
    } catch {
      setStoredTheme(target);
    }
  }, [resolvedTheme]);

  return { theme: resolvedTheme, toggleTheme };
}
