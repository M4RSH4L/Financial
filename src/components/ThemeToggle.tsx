"use client";

import { Moon, Sun } from "lucide-react";
import { getDictionary } from "@/src/data/translations";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const { locale } = useLanguage();
  const { themeToggle } = getDictionary(locale);
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? themeToggle.toLight : themeToggle.toDark}
      title={isDark ? themeToggle.toLight : themeToggle.toDark}
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-between w-[62px] h-9 rounded-full p-1 bg-[#F2F3F6] dark:bg-[#1E2433] border border-black/8 dark:border-white/12 transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
    >
      {/* Sliding active indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 w-7 h-7 rounded-full bg-white dark:bg-[#165DFF] shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark ? "translate-x-[26px]" : "translate-x-0"
        }`}
      />

      {/* Sun icon */}
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center justify-center w-7 h-7 transition-colors duration-200 ${
          !isDark ? "text-amber-500" : "text-[#8A91A5]"
        }`}
      >
        <Sun size={14} strokeWidth={2.2} />
      </span>

      {/* Moon icon */}
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center justify-center w-7 h-7 transition-colors duration-200 ${
          isDark ? "text-white" : "text-[#71717A]"
        }`}
      >
        <Moon size={14} strokeWidth={2.2} />
      </span>
    </button>
  );
}
