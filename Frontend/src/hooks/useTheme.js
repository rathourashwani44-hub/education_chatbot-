import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'gec-theme';

const readTheme = () =>
  typeof document !== 'undefined' &&
  document.documentElement.getAttribute('data-bs-theme') === 'dark'
    ? 'dark'
    : 'light';

export default function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#001219' : '#fffffa');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* storage unavailable - ignore */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle };
}
