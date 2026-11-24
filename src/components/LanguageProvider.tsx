"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  getNextLocale,
  LOCALE_STORAGE_KEY,
  resolveInitialLocale,
  type Locale,
} from "@/src/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  mounted: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyDocumentLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
}

function persistLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage failures in sandboxed or restricted iframes
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [mounted, setMounted] = useState(false);
  const localeRef = useRef<Locale>("es");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      stored = null;
    }

    const initial = resolveInitialLocale(stored);
    localeRef.current = initial;
    setLocaleState(initial);
    applyDocumentLocale(initial);
    setMounted(true);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    localeRef.current = next;
    setLocaleState(next);
    applyDocumentLocale(next);
    persistLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    const next = getNextLocale(localeRef.current);
    localeRef.current = next;
    setLocaleState(next);
    applyDocumentLocale(next);
    persistLocale(next);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ locale, mounted, setLocale, toggleLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
