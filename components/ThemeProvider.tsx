'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeMode } from '@/lib/types';

const ThemeContext = createContext<{ theme: ThemeMode; toggle: () => void }>({ theme: 'light', toggle: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('light');
  useEffect(() => {
    const saved = localStorage.getItem('cc-theme') as ThemeMode | null;
    if (saved) { setTheme(saved); document.documentElement.setAttribute('data-theme', saved); }
  }, []);
  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cc-theme', next);
  };
  return <ThemeContext.Provider value={{ theme, toggle }}><div data-theme={theme}>{children}</div></ThemeContext.Provider>;
}
export const useTheme = () => useContext(ThemeContext);
