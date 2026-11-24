export type Locale = "es" | "en";

export const LOCALE_STORAGE_KEY = "ronan-locale";

export function resolveInitialLocale(
  stored: string | null | undefined
): Locale {
  if (stored === "es" || stored === "en") {
    return stored;
  }
  return "es";
}

export function getNextLocale(current: Locale): Locale {
  return current === "es" ? "en" : "es";
}
