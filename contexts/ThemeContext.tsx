'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export const THEMES = ['amber', 'green', 'mono'] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = 'accent-theme';

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

/**
 * Runs before hydration (see app/layout.tsx) so the saved accent paints on
 * the first frame instead of flashing the default one.
 */
export const themeBootScript = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(${JSON.stringify(
  THEMES,
)}.indexOf(t)>-1)document.documentElement.setAttribute('data-accent',t)}catch(e){}`;

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'amber',
  setTheme: () => {},
  cycleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('amber');

  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-accent');
    // Sync React state with the accent the boot script already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isTheme(saved)) setThemeState(saved);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute('data-accent', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode or storage disabled: the theme still applies for this visit.
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);
  }, [theme, setTheme]);

  return <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
