"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { locale, mounted, toggleLocale } = useLanguage();
  const isEnglish = mounted && locale === "en";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEnglish}
      aria-label={
        isEnglish ? "Cambiar idioma a Español" : "Switch language to English"
      }
      title={isEnglish ? "Cambiar a Español" : "Switch to English"}
      onClick={toggleLocale}
      className="relative inline-flex items-center justify-between w-[66px] h-9 rounded-full p-1 bg-[#F2F3F6] dark:bg-[#1E2433] border border-black/8 dark:border-white/12 transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
    >
      {/* Sliding active indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 w-[29px] h-7 rounded-full bg-white dark:bg-[#165DFF] shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isEnglish ? "translate-x-[29px]" : "translate-x-0"
        }`}
      />

      {/* ES label */}
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center justify-center w-[29px] h-7 text-[11px] font-semibold tracking-tight transition-colors duration-200 ${
          !isEnglish
            ? "text-[#131313] dark:text-white"
            : "text-[#71717A] dark:text-[#8A91A5]"
        }`}
      >
        ES
      </span>

      {/* EN label */}
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex items-center justify-center w-[29px] h-7 text-[11px] font-semibold tracking-tight transition-colors duration-200 ${
          isEnglish
            ? "text-[#131313] dark:text-white"
            : "text-[#71717A] dark:text-[#8A91A5]"
        }`}
      >
        EN
      </span>
    </button>
  );
}
