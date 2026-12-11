"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  Check,
  Filter,
  Flame,
  Megaphone,
  Repeat,
  ShoppingBag,
} from "lucide-react";
import { SITE_CONFIG } from "@/src/data/site-content";
import type { TechStackCategory } from "@/src/data/site-content";
import { getDictionary } from "@/src/data/translations";
import {
  OPERATIONAL_CORRIDORS,
  OPERATIONAL_PINS,
  WORLD_COUNTRY_PATHS,
  WORLD_MAP_VIEWBOX,
} from "@/src/data/world-map-paths";
import { useLanguage } from "./LanguageProvider";

/**
 * Hero 3-card showcase reusing the signature fanned editorial layout:
 * - Left tilted card: Revenue Growth levers
 * - Center focal card: Ronan Lavorato personal portrait + executive positioning
 * - Right tilted card: Target B2B company profile ($100K+)
 */
export function HeroFannedCards() {
  const { locale } = useLanguage();
  const { hero } = getDictionary(locale);

  return (
    <div className="relative mx-auto mt-10 md:mt-12 max-w-[960px] px-2 sm:px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-4 md:gap-0">
        {/* Left tilted card */}
        <div className="hidden md:block translate-y-6 translate-x-5 -rotate-5 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-2 z-10 text-left">
          <div className="rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
              {hero.leftCard.kicker}
            </span>
            <div className="mt-1 font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
              {hero.leftCard.title}
            </div>
            <ul className="mt-3.5 space-y-2">
              {hero.leftCard.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#3F3F46] dark:text-[#C5CAD8]"
                >
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/25 text-[#165DFF] dark:text-[#5B92FF] shrink-0">
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Center primary portrait card */}
        <div className="relative z-20 mx-auto w-full max-w-[300px] transition-transform duration-300 hover:-translate-y-1.5">
          <div className="overflow-hidden rounded-3xl bg-white dark:bg-[#1A1F2C] p-2.5 shadow-[0_24px_60px_rgba(10,37,80,0.22)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-black/5 dark:border-white/12">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/4.6] bg-[#F5F5F7] dark:bg-[#141720]">
              <img
                src={SITE_CONFIG.portraitImage}
                alt={`${SITE_CONFIG.founderName} — ${SITE_CONFIG.brandName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-8 pb-3.5 text-left text-white">
                <div className="font-display text-2xl leading-none font-normal">
                  {SITE_CONFIG.founderName}
                </div>
                <div className="mt-1 text-[11px] font-medium text-white/90">
                  {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}
                </div>
              </div>
            </div>
            <div className="px-2 pt-2.5 pb-1 text-center text-[11px] font-medium text-[#52525B] dark:text-[#C5CAD8]">
              {hero.centerCard.scope}
            </div>
          </div>
        </div>

        {/* Right tilted card */}
        <div className="hidden md:block translate-y-6 -translate-x-5 rotate-5 transition-transform duration-300 hover:-translate-y-1 hover:rotate-2 z-10 text-left">
          <div className="rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                {hero.rightCard.kicker}
              </span>
              <span className="rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#165DFF] dark:text-[#8BB3FF] tabular-nums">
                {hero.rightCard.highlight}
              </span>
            </div>
            <div className="mt-1 font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
              {hero.rightCard.title}
            </div>
            <ul className="mt-3.5 space-y-2">
              {hero.rightCard.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#3F3F46] dark:text-[#C5CAD8]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#165DFF] dark:bg-[#5B92FF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const TECH_CATEGORY_ICONS: Record<TechStackCategory["id"], typeof BarChart3> = {
  analytics: BarChart3,
  ecommerce: ShoppingBag,
  advertising: Megaphone,
  retention: Repeat,
  funnel: Filter,
  mindset: Flame,
};

/**
 * Clean original vector marks for known tools where recognizable, falling back
 * to a subtle accent dot so the block remains executive rather than cluttered.
 */
function ToolBrandMark({ name }: { name: string }) {
  const key = name.toLowerCase();
  if (key.includes("sheets") || key.includes("looker") || key.includes("google")) {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <circle cx="12" cy="12" r="9" fill="none" stroke="#165DFF" strokeWidth="2.4" />
        <path d="M12 7v5l3.5 2" stroke="#165DFF" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes("meta")) {
    return (
      <svg width="13" height="12" viewBox="0 0 24 16" fill="none" aria-hidden="true" className="shrink-0">
        <path
          d="M4.8 13C2.6 13 1.5 11.2 1.5 8.9C1.5 5.6 3.8 3 6.5 3C8.5 3 10.1 4.4 12 7.2C13.9 4.4 15.5 3 17.5 3C20.2 3 22.5 5.6 22.5 8.9C22.5 11.2 21.4 13 19.2 13C17.4 13 15.9 11.7 14.1 9L12 5.9L9.9 9C8.1 11.7 6.6 13 4.8 13Z"
          stroke="#165DFF"
          strokeWidth="2.1"
        />
      </svg>
    );
  }
  if (key.includes("vercel")) {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 opacity-80">
        <path d="M12 3L23 21H1L12 3Z" />
      </svg>
    );
  }
  if (key.includes("react") || key.includes("next")) {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="12" cy="12" r="2.3" fill="#165DFF" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="#165DFF" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" stroke="#165DFF" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" stroke="#165DFF" strokeWidth="1.6" />
      </svg>
    );
  }
  if (key.includes("supabase")) {
    return (
      <svg width="11" height="12" viewBox="0 0 24 24" fill="#165DFF" aria-hidden="true" className="shrink-0">
        <path d="M13.5 2L4 14h7.5l-1 8L20 10h-7.5l1-8z" />
      </svg>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="w-1.5 h-1.5 rounded-full bg-[#165DFF] dark:bg-[#5B92FF] shrink-0"
    />
  );
}

export function TechStackGrid({
  categories,
}: {
  categories: TechStackCategory[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {categories.map((group) => {
        const Icon = TECH_CATEGORY_ICONS[group.id];

        if (group.isChallengeCard) {
          return (
            <div
              key={group.id}
              className="rounded-[22px] bg-[#131313] dark:bg-[#165DFF] p-6 border border-[#131313] dark:border-[#4B87FF]/40 flex flex-col justify-between text-white shadow-[0_18px_40px_rgba(19,19,19,0.14)]"
            >
              <div>
                <h4 className="font-display italic text-[24px] sm:text-[26px] leading-[1.14] font-normal text-white">
                  &ldquo;{group.category}&rdquo;
                </h4>
                <p className="mt-3 text-xs leading-relaxed text-white/85">
                  {group.role}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-white/15">
                <Link
                  href="/#evaluacion"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#93C5FD] dark:hover:text-white/85 transition-colors"
                >
                  <span>{group.tools[0]}</span>
                </Link>
              </div>
            </div>
          );
        }

        return (
          <div
            key={group.id}
            className="rounded-[22px] bg-white dark:bg-[#1A1F2C] p-5 sm:p-6 border border-black/5 dark:border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF] shrink-0">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h4 className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
                  {group.category}
                </h4>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                {group.role}
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-black/5 dark:border-white/8 flex flex-wrap gap-1.5">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] dark:bg-[#121621] px-2.5 py-1 text-[11.5px] font-medium text-[#131313] dark:text-[#E4E7EE] border border-black/5 dark:border-white/8"
                >
                  <ToolBrandMark name={tool} />
                  <span>{tool}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Real Natural Earth I cartographic world map highlighting the 11 countries
 * with operational presence, giving visual prominence to the Americas & Spain
 * while keeping the rest of the world visible as international context.
 */
export function GlobalMarketsMapCard() {
  const { locale } = useLanguage();
  const { mapCard } = getDictionary(locale).expansion;
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const activePin = OPERATIONAL_PINS.find((pin) => pin.code === selectedCode);

  return (
    <div className="rounded-[28px] bg-white dark:bg-[#141720] p-6 sm:p-8 shadow-[0_24px_60px_rgba(10,37,80,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] border border-black/5 dark:border-white/10">
      {/* Recognizable Natural Earth I World Map */}
      <div
        className="relative rounded-2xl bg-[#F7F8FA] dark:bg-[#0F131D] border border-black/5 dark:border-white/8 px-2 py-3 sm:px-4 sm:py-5 overflow-hidden select-none"
        onMouseLeave={() => setSelectedCode(null)}
      >
        <svg
          viewBox={`0 0 ${WORLD_MAP_VIEWBOX.width} ${WORLD_MAP_VIEWBOX.height}`}
          className="w-full h-auto block"
          role="img"
          aria-label={mapCard.statLabel}
        >
          {/* Country boundaries (Natural Earth 1:110m) */}
          <g strokeLinejoin="round" strokeLinecap="round">
            {WORLD_COUNTRY_PATHS.map((country) => {
              const isOperational = Boolean(country.activeCode);
              const isSelected =
                isOperational && country.activeCode === selectedCode;

              if (isOperational) {
                return (
                  <path
                    key={country.id}
                    d={country.d}
                    onMouseEnter={() => setSelectedCode(country.activeCode)}
                    onClick={() =>
                      setSelectedCode((prev) =>
                        prev === country.activeCode ? null : country.activeCode
                      )
                    }
                    className={`cursor-pointer transition-colors duration-200 stroke-[0.75] ${
                      isSelected
                        ? "fill-[#BBD4FF] stroke-[#5C90FF] dark:fill-[#284D94] dark:stroke-[#6EA0FF]"
                        : "fill-[#D6E5FF] stroke-[#93B8FF] dark:fill-[#1D3566] dark:stroke-[#3A68C2]"
                    }`}
                  />
                );
              }

              return (
                <path
                  key={country.id}
                  d={country.d}
                  className={
                    country.focal
                      ? "fill-[#E1E5EE] stroke-[#F7F8FA] dark:fill-[#21283A] dark:stroke-[#0F131D] stroke-[0.65]"
                      : "fill-[#ECEEF3] stroke-[#F7F8FA] dark:fill-[#181E2C] dark:stroke-[#0F131D] stroke-[0.55]"
                  }
                />
              );
            })}
          </g>

          {/* Subtle spherical corridors across Americas & Spain */}
          <g fill="none" className="pointer-events-none">
            {OPERATIONAL_CORRIDORS.map((corridor) => {
              const highlighted =
                selectedCode === corridor.from || selectedCode === corridor.to;
              return (
                <path
                  key={corridor.id}
                  d={corridor.d}
                  stroke="#165DFF"
                  strokeWidth={highlighted ? 1.25 : 0.85}
                  strokeOpacity={highlighted ? 0.52 : 0.18}
                  className="transition-opacity duration-200"
                />
              );
            })}
          </g>

          {/* Elegant blue operational markers */}
          <g>
            {OPERATIONAL_PINS.map((pin) => {
              const isSelected = selectedCode === pin.code;
              const label = locale === "es" ? pin.nameEs : pin.nameEn;

              return (
                <g
                  key={pin.code}
                  tabIndex={0}
                  role="button"
                  aria-label={label}
                  onMouseEnter={() => setSelectedCode(pin.code)}
                  onFocus={() => setSelectedCode(pin.code)}
                  onBlur={() => setSelectedCode(null)}
                  onClick={() =>
                    setSelectedCode((prev) =>
                      prev === pin.code ? null : pin.code
                    )
                  }
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Touch / hover hit area */}
                  <circle cx={pin.x} cy={pin.y} r={11} fill="transparent" />
                  {/* Subtle halo */}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={isSelected ? 7.5 : 5}
                    fill="#165DFF"
                    opacity={isSelected ? 0.25 : 0.14}
                    className="transition-all duration-200"
                  />
                  {/* Core marker */}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={isSelected ? 4 : 3}
                    fill="#165DFF"
                    stroke="#FFFFFF"
                    strokeWidth={1.25}
                    className="transition-all duration-200"
                  />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Floating tooltip on hover / tap */}
        {activePin && (
          <div
            style={{
              left: `${(activePin.x / WORLD_MAP_VIEWBOX.width) * 100}%`,
              top: `${(activePin.y / WORLD_MAP_VIEWBOX.height) * 100}%`,
            }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+12px)] z-20 inline-flex items-center gap-1.5 rounded-full bg-[#131313] dark:bg-white px-3 py-1 text-xs font-medium text-white dark:text-[#0B0D12] shadow-md whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4B87FF] dark:bg-[#165DFF]" />
            <span>{locale === "es" ? activePin.nameEs : activePin.nameEn}</span>
          </div>
        )}
      </div>

      {/* Simplified executive bottom strip */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="md:border-r border-black/8 dark:border-white/10 pr-4">
          <div className="font-display text-5xl font-normal text-[#165DFF] dark:text-[#5B92FF] leading-none tabular-nums">
            {mapCard.statValue}
          </div>
          <div className="mt-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A7B8]">
            {mapCard.statLabel}
          </div>
        </div>
        {mapCard.regions.map((reg) => (
          <div
            key={reg.name}
            className="rounded-2xl bg-[#F7F7F7] dark:bg-[#1A1F2C] px-4 py-3.5 border border-black/5 dark:border-white/8"
          >
            <div className="text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
              {reg.name}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              {reg.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
