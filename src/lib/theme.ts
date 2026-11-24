export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "catalis-theme";

export function resolveInitialTheme(
  stored: string | null | undefined,
  _prefersDark?: boolean
): ThemeMode {
  if (stored === "dark" || stored === "light") {
    return stored;
  }
  return "light";
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === "dark" ? "light" : "dark";
}

/**
 * Inline script executed before React hydration to avoid flash of wrong theme.
 * Defaults natively to light mode unless the user explicitly saved a preference.
 */
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = window.localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = (stored === 'dark' || stored === 'light') ? stored : 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;
