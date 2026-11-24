"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getDictionary } from "@/src/data/translations";
import { CatalisLogo } from "./CatalisLogo";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";
import { RollingButton } from "./RollingButton";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { navigation } = getDictionary(locale);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPagesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setPagesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPagesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="mx-auto max-w-[920px] pointer-events-auto">
        <div className="flex items-center justify-between gap-3 md:gap-4 rounded-full bg-white/95 dark:bg-[#141720]/95 backdrop-blur-md border border-black/8 dark:border-white/10 shadow-[0_8px_30px_rgba(19,19,19,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] px-3 py-2 transition-colors duration-200">
          {/* Zone 1: Single-element brand mark */}
          <Link
            href="/"
            aria-label={navigation.homeAria}
            className="flex items-center shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
          >
            <CatalisLogo size={36} />
          </Link>

          {/* Zone 2: Desktop single-line navigation links + Pages dropdown */}
          <nav
            aria-label={navigation.primaryNavAria}
            className="hidden md:flex items-center gap-5 text-[13.5px] font-medium text-[#52525B] dark:text-[#A1A7B8]"
          >
            {navigation.primaryLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#131313] dark:hover:text-white ${
                    isActive
                      ? "text-[#131313] dark:text-white font-semibold"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setPagesOpen((prev) => !prev)}
                aria-expanded={pagesOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[13.5px] font-medium text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
              >
                <span>{navigation.pagesLabel}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    pagesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {pagesOpen && (
                <div
                  role="menu"
                  aria-label={navigation.allPagesAria}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-56 rounded-2xl bg-white dark:bg-[#1A1F2C] border border-black/8 dark:border-white/10 shadow-[0_20px_50px_rgba(19,19,19,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-2 z-50"
                >
                  <div className="grid grid-cols-1 gap-0.5">
                    {navigation.pagesMenu.map((pageLink) => (
                      <Link
                        key={pageLink.href}
                        href={pageLink.href}
                        role="menuitem"
                        onClick={() => setPagesOpen(false)}
                        className={`rounded-xl px-3.5 py-2 text-sm transition-colors duration-150 whitespace-nowrap ${
                          pathname === pageLink.href
                            ? "bg-[#F7F7F7] dark:bg-white/10 text-[#131313] dark:text-white font-semibold"
                            : "text-[#52525B] dark:text-[#A1A7B8] hover:bg-[#F7F7F7] dark:hover:bg-white/6 hover:text-[#131313] dark:hover:text-white"
                        }`}
                      >
                        {pageLink.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language Toggle + Sun/Moon Theme Switch + Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <ThemeToggle />
            <RollingButton
              label={navigation.cta.label}
              href={navigation.cta.href}
              size="sm"
              className="hidden sm:inline-flex"
            />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? navigation.closeMenu : navigation.openMenu
              }
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F7F7F7] dark:bg-[#1E2433] text-[#131313] dark:text-[#F4F5F8] hover:bg-[#EAEAEA] dark:hover:bg-[#283044] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-white dark:bg-[#141720] border border-black/8 dark:border-white/10 shadow-[0_20px_50px_rgba(19,19,19,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)] p-4">
            <nav
              aria-label={navigation.mobileNavAria}
              className="flex flex-col gap-1"
            >
              {navigation.pagesMenu.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-[#F7F7F7] dark:bg-white/10 text-[#131313] dark:text-white font-semibold"
                      : "text-[#52525B] dark:text-[#A1A7B8] hover:bg-[#F7F7F7] dark:hover:bg-white/6 hover:text-[#131313] dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-black/8 dark:border-white/10 sm:hidden">
              <RollingButton
                label={navigation.cta.label}
                href={navigation.cta.href}
                onClick={() => setMobileOpen(false)}
                size="md"
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
