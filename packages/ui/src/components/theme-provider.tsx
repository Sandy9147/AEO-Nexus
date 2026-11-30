'use client';

import * as React from 'react';

export type Theme = 'dark' | 'light' | 'system';

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
  enableSystem?: boolean;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'dark' | 'light';
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'aeo_nexus_theme',
  enableSystem = true,
}: ThemeProviderProps) {
  // Guaranteed consistent server/client hydration state
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = React.useState<'dark' | 'light'>('light');
  const [mounted, setMounted] = React.useState(false);

  // Apply theme to DOM documentElement
  const applyTheme = React.useCallback(
    (targetTheme: Theme) => {
      if (typeof window === 'undefined') return;

      const root = window.document.documentElement;
      let active: 'dark' | 'light' = 'light';

      if (targetTheme === 'system' && enableSystem) {
        active = getSystemTheme();
      } else if (targetTheme === 'dark') {
        active = 'dark';
      } else {
        active = 'light';
      }

      root.classList.remove('light', 'dark');
      root.classList.add(active);
      root.setAttribute('data-theme', active);
      root.style.colorScheme = active;
      setResolvedTheme(active);
    },
    [enableSystem],
  );

  // Client hydration and localStorage reading
  React.useEffect(() => {
    let initialTheme = defaultTheme;

    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === 'dark' || stored === 'light' || stored === 'system') {
        initialTheme = stored;
      }
    } catch {
      // Graceful fallback when localStorage is blocked or unavailable
    }

    setThemeState(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);
  }, [defaultTheme, storageKey, applyTheme]);

  // Respond to theme changes after mount
  React.useEffect(() => {
    if (!mounted) return;
    applyTheme(theme);
  }, [theme, mounted, applyTheme]);

  // Media query listener for OS changes when in 'system' mode
  React.useEffect(() => {
    if (typeof window === 'undefined' || theme !== 'system' || !enableSystem) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      applyTheme('system');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMediaChange);
      return () => mediaQuery.removeEventListener('change', handleMediaChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleMediaChange);
      return () => mediaQuery.removeListener(handleMediaChange);
    }
  }, [theme, enableSystem, applyTheme]);

  // Cross-tab synchronization
  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorage = (e: StorageEvent) => {
      if (e.key !== storageKey) return;
      const newTheme = e.newValue;
      if (newTheme === 'dark' || newTheme === 'light' || newTheme === 'system') {
        setThemeState(newTheme);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [storageKey]);

  const setTheme = React.useCallback(
    (newTheme: Theme) => {
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {
        // Handle blocked/quota storage errors gracefully
      }
      setThemeState(newTheme);
    },
    [storageKey],
  );

  const value = React.useMemo(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
    }),
    [theme, setTheme, resolvedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextType {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export interface ThemeScriptProps {
  storageKey?: string;
  defaultTheme?: Theme;
  nonce?: string;
}

/**
 * Inline script to be injected into <head> to eliminate initial theme flash.
 * Executes synchronously before browser paint to prevent FOUT (Flash of Unstyled Theme).
 *
 * Content Security Policy (CSP) Compliance:
 * - If strict CSP is enabled (`script-src 'nonce-...'`), pass the request nonce via the `nonce` prop.
 * - If sha256 whitelisting is used, add the calculated hash of this static IIFE to `script-src`.
 * - Values for `storageKey` and `defaultTheme` are safely JSON-serialized to prevent script injection.
 * - Stored localStorage values are strictly validated against 'light' | 'dark' | 'system'.
 */
export function ThemeScript({
  storageKey = 'aeo_nexus_theme',
  defaultTheme = 'system',
  nonce,
}: ThemeScriptProps) {
  // Safely JSON-serialize parameters to prevent any script-injection vulnerabilities
  const serializedKey = JSON.stringify(storageKey);
  const serializedDefault = JSON.stringify(defaultTheme);

  const code = `(function() {
    try {
      var key = ${serializedKey};
      var def = ${serializedDefault};
      var stored = localStorage.getItem(key);
      var validThemes = ['dark', 'light', 'system'];
      var theme = (stored && validThemes.indexOf(stored) !== -1) ? stored : def;
      var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(isDark ? 'dark' : 'light');
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
      root.style.colorScheme = isDark ? 'dark' : 'light';
    } catch (e) {}
  })();`;

  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: code }} />;
}
