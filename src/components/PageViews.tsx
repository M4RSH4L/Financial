"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Globe2,
} from "lucide-react";
import {
  GlobalMarketsMapCard,
  HeroFannedCards,
  TechStackGrid,
} from "@/src/components/AnalyticsWidgets";
import { AnimatedCounter } from "@/src/components/AnimatedCounter";
import { BlogCatalogClient } from "@/src/components/BlogCatalogClient";
import { BlogCard } from "@/src/components/BlogSection";
import { ContactForm } from "@/src/components/ContactForm";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { useLanguage } from "@/src/components/LanguageProvider";
import { PricingSection } from "@/src/components/PricingSection";
import { RollingButton } from "@/src/components/RollingButton";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { TestimonialsMarquee } from "@/src/components/TestimonialsMarquee";
import {
  SITE_CONFIG,
  type CaseExperienceItem,
  type ProblemItem,
} from "@/src/data/site-content";
import { getDictionary } from "@/src/data/translations";

function CaseStackTagLogo({ tag }: { tag: string }) {
  const key = tag.toLowerCase();
  if (key.includes("mercado libre")) {
    return (
      <img
        src="/images/cases/mercadolibre-logo.svg"
        alt=""
        aria-hidden="true"
        className="w-4 h-4 object-contain shrink-0"
      />
    );
  }
  if (key.includes("meta")) {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="#0866FF"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z" />
      </svg>
    );
  }
  if (key.includes("odoo")) {
    return (
      <span className="inline-flex items-center justify-center rounded bg-white px-1 py-0.5 shrink-0">
        <svg
          width="22"
          height="10"
          viewBox="0 7.5 24 9"
          fill="#714B67"
          aria-hidden="true"
        >
          <path d="M21.1002 15.7957c-1.6015 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2979 2.8998-2.8998 2.8998zm0-1.2c.9388.0006 1.7003-.7601 1.7008-1.6989.0004-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zm-6.0655 1.2c-1.6014 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2999 2.8998-2.8998 2.8998zm0-1.2c.9389.0006 1.7003-.7601 1.7008-1.6989.0005-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zM11.865 12.858c0 1.6199-1.2979 2.9378-2.8977 2.9378s-2.8998-1.314-2.8998-2.9358 1.1799-2.8597 2.8998-2.8597c.6359 0 1.2239.134 1.6998.484v-1.68a.6.6 0 0 1 1.2 0v4.0537h-.002zm-2.8977 1.7399c.9388.0005 1.7002-.7602 1.7007-1.699.0005-.9388-.7602-1.7003-1.699-1.7007h-.0017c-.9389.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699zm-6.0675 1.1979C1.2983 15.7957 0 14.4974 0 12.8959s1.2983-2.8997 2.8998-2.8997 2.8997 1.2982 2.8997 2.8997c0 1.5999-1.2999 2.8998-2.8997 2.8998zm0-1.2c.9388.0006 1.7002-.7601 1.7007-1.699.0005-.9387-.7602-1.7002-1.699-1.7006h-.0017c-.9388.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699z" />
        </svg>
      </span>
    );
  }
  if (key.includes("kommo")) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#3366FF] text-white text-[9px] font-bold leading-none shrink-0"
      >
        K
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="w-1.5 h-1.5 rounded-full bg-[#4B87FF] shrink-0"
    />
  );
}

function FeaturedWarehouseCaseCard({
  item,
  locale,
}: {
  item: ProblemItem;
  locale: "es" | "en";
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-[26px] bg-[#0B0E14] border border-white/12 shadow-[0_22px_50px_rgba(6,14,32,0.32)] isolate transform-gpu">
      {item.backdropPhoto && (
        <img
          src={item.backdropPhoto}
          alt={item.imageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-38 brightness-75 contrast-110 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      )}
      {/* Deep minimal matte overlay eliminating white skylight glare behind text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#090C12]/82 via-[#090C12]/72 to-[#090C12]/90"
      />

      <div className="relative z-10 p-6 sm:p-7 md:p-8 text-white">
        {/* Compact Header: Logo + Title + Minimal Brand Pills */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 shadow-sm shrink-0 flex items-center justify-center">
              <img
                src={item.image}
                alt={item.company}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8BB3FF]">
                {item.sector}
              </div>
              <h3 className="mt-0.5 font-display text-2xl sm:text-[32px] leading-tight font-normal text-white">
                {item.company}
              </h3>
            </div>
          </div>

          {item.stackTags && (
            <div className="flex flex-wrap items-center gap-2">
              {item.stackTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#121722]/90 border border-white/12 px-3 py-1 text-xs font-medium text-white/95"
                >
                  <CaseStackTagLogo tag={tag} />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Minimal 4-KPI Strip (high contrast, zero milky white boxes) */}
        {item.kpis && (
          <div className="mt-6 pt-5 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-white/12">
            {item.kpis.map((kpi, idx) => (
              <div
                key={kpi.value}
                className={idx > 0 ? "lg:pl-6" : "lg:pr-4"}
              >
                <div className="font-display text-2xl sm:text-[27px] leading-[1.08] font-normal text-white tabular-nums">
                  {kpi.value}
                </div>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-snug text-white/78">
                  {kpi.brand === "mercadolibre" && (
                    <img
                      src="/images/cases/mercadolibre-logo.svg"
                      alt="Mercado Libre"
                      className="w-4 h-4 mt-0.5 object-contain shrink-0"
                    />
                  )}
                  <span>{kpi.label}</span>
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Collapsible Narrative Section */}
        {expanded && (
          <div className="mt-5 pt-5 border-t border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-4">
              {item.headline && (
                <h4 className="font-display text-2xl leading-tight font-normal text-white">
                  {item.headline}
                </h4>
              )}
              {item.pillarsLine && (
                <div className="mt-3 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#8BB3FF]">
                  {item.pillarsLine}
                </div>
              )}
            </div>
            <div className="lg:col-span-8 space-y-2.5 text-sm leading-relaxed text-white/85">
              {item.paragraphs?.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {/* Minimal Footer Toggle Bar */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-white/65">
            {item.pillarsLine}
          </span>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0B0E14] hover:bg-white/90 px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>
              {expanded
                ? locale === "es"
                  ? "Ocultar detalle"
                  : "Hide details"
                : locale === "es"
                  ? "Ver desarrollo del caso"
                  : "View case details"}
            </span>
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

function KodlandBentoCard({ item }: { item: ProblemItem }) {
  return (
    <article className="group h-full flex flex-col justify-between rounded-[26px] bg-white dark:bg-[#141720] dark:border dark:border-white/10 p-5 sm:p-7 shadow-[0_18px_40px_rgba(10,37,80,0.1)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1">
      <div>
        {/* Brand Visual Banner with Scope Badge */}
        <div className="relative h-40 sm:h-44 w-full overflow-hidden rounded-[18px] bg-[#E8FF7A]">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {item.reachBadge && (
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#131313]/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
              <Globe2 size={12} aria-hidden="true" className="text-[#D9FF5B]" />
              <span>{item.reachBadge}</span>
            </div>
          )}
        </div>

        {/* Title & Positioning */}
        <div className="mt-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#165DFF] dark:text-[#5B92FF]">
            {item.sector}
          </div>
          <h3 className="mt-1 font-display text-3xl sm:text-[34px] leading-[1.08] font-normal text-[#131313] dark:text-[#F4F5F8]">
            {item.company}
          </h3>
        </div>

        {/* 3-Column KPI Strip */}
        {item.kpis && (
          <div className="mt-5 pt-5 border-t border-black/8 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-black/8 dark:sm:divide-white/10">
            {item.kpis.map((kpi, idx) => (
              <div
                key={kpi.value}
                className={idx > 0 ? "sm:pl-5" : "sm:pr-4"}
              >
                <div className="font-display text-[26px] sm:text-[28px] leading-none font-normal text-[#131313] dark:text-[#F4F5F8] tabular-nums">
                  {kpi.value}
                </div>
                <p className="mt-1.5 text-xs leading-snug text-[#52525B] dark:text-[#A1A7B8]">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Executive Narrative */}
        <div className="mt-5 pt-5 border-t border-black/8 dark:border-white/10">
          {item.headline && (
            <h4 className="text-sm sm:text-[15px] font-semibold text-[#131313] dark:text-[#F4F5F8]">
              {item.headline}
            </h4>
          )}
          {item.paragraphs?.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#52525B] dark:text-[#A1A7B8]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Technologies & Expertise Footer */}
      {item.stackTags && (
        <div className="mt-6 pt-4 border-t border-black/6 dark:border-white/10">
          {item.expertiseLabel && (
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#71717A] dark:text-[#8A91A5] mb-2.5">
              {item.expertiseLabel}
            </div>
          )}
          <div className="flex flex-wrap gap-1.5">
            {item.stackTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] dark:bg-[#1A1F2C] border border-black/6 dark:border-white/10 px-3 py-1 text-[11.5px] font-medium text-[#131313] dark:text-[#E4E7EE]"
              >
                <CaseStackTagLogo tag={tag} />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

function CompanyCaseCover({
  item,
  compact = false,
}: {
  item: ProblemItem;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-36 sm:h-40" : "h-44 sm:h-48";
  if (item.visualType === "lqmtm") {
    return (
      <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-[18px] bg-gradient-to-br from-[#2B2626] via-[#352F2F] to-[#1D1919] flex items-center justify-center gap-4 px-5">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-amber-400/15 blur-2xl"
        />
        <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white p-2 shadow-lg shrink-0 flex items-center justify-center">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="relative z-10 text-left text-white">
          <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-amber-300/90">
            Pet Shop Chain · Retail &amp; MeLi
          </div>
          <div className="mt-1 font-display text-2xl sm:text-[26px] leading-[1.08] font-normal">
            Lo Que Mastica Tu Mascota
          </div>
        </div>
      </div>
    );
  }

  if (item.visualType === "rts") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-[18px] bg-gradient-to-br from-[#151521] via-[#1E1A34] to-[#2E1E5C] flex items-center justify-between px-6`}>
        <div
          aria-hidden="true"
          className="absolute right-6 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#7C3AED]/30 blur-2xl"
        />
        <img
          src={item.image}
          alt={item.imageAlt}
          className="relative z-10 h-8 sm:h-9 w-auto max-w-[54%] object-contain"
        />
        {item.secondaryImage && (
          <img
            src={item.secondaryImage}
            alt=""
            aria-hidden="true"
            className="relative z-10 h-34 sm:h-38 w-auto object-contain translate-y-2"
          />
        )}
      </div>
    );
  }

  if (item.visualType === "algonova") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-[18px] bg-[#EDE9FE]`}>
        <img
          src={item.image}
          alt={item.imageAlt}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />
        {item.secondaryImage && (
          <div className="absolute bottom-3.5 left-3.5 rounded-xl bg-white/95 backdrop-blur-sm px-3 py-1.5 shadow-md">
            <img
              src={item.secondaryImage}
              alt="Algonova"
              className="h-5 w-auto object-contain"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-[18px] bg-[#E8FF7A]">
      <img
        src={item.image}
        alt={item.imageAlt}
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

const CASE_AREAS: ("All" | CaseExperienceItem["area"])[] = [
  "All",
  "Ecommerce & Mercado Libre",
  "Equipos & Conversión",
  "Adquisición & Expansión",
];

export function HomePageView() {
  const { locale } = useLanguage();
  const {
    hero,
    metrics,
    problems,
    services,
    methodology,
    expansion,
    cases,
    socialProof,
    aboutRonan,
    finalCta,
  } = getDictionary(locale);

  const [selectedCaseArea, setSelectedCaseArea] =
    useState<(typeof CASE_AREAS)[number]>("All");

  const filteredCases =
    selectedCaseArea === "All"
      ? cases.items
      : cases.items.filter((item) => item.area === selectedCaseArea);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="inicio" className="pt-3 md:pt-4 px-3 md:px-4">
        <div className="relative mx-auto max-w-[1400px] rounded-[28px] md:rounded-[36px] overflow-hidden isolate transform-gpu pt-28 md:pt-32 pb-16 md:pb-22">
          <img
            src={hero.backdropImage}
            alt={hero.backdropAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E56B5]/55 via-[#1C6EC9]/30 to-[#0E56B5]/20 dark:from-[#08152E]/82 dark:via-[#0B1E42]/68 dark:to-[#0B0D12]/72"
          />

          <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center text-white">
            <SectionKicker label={hero.kicker} onImage />

            <ScrollRevealHeading
              as="h1"
              immediate
              tone="light"
              segments={[
                { text: hero.headlinePrefix },
                { text: hero.headlineItalic, italic: true },
                { text: hero.headlineSuffix },
              ]}
              className="mt-6 text-[42px] sm:text-[58px] md:text-[70px] leading-[1.04] tracking-[-0.03em]"
            />

            <p className="mt-5 mx-auto max-w-2xl text-[15px] sm:text-base leading-relaxed text-white/95">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <RollingButton
                label={hero.primaryCta.label}
                href={hero.primaryCta.href}
                variant="dark"
                size="lg"
              />
              <RollingButton
                label={hero.secondaryCta.label}
                href={hero.secondaryCta.href}
                variant="light"
                size="lg"
              />
            </div>

            <HeroFannedCards />
          </div>
        </div>
      </section>

      {/* 2. MÉTRICAS Y EXPERIENCIA VERIFICABLE */}
      <section id="metricas" className="py-20 md:py-26 px-4 md:px-6">
        <div className="mx-auto max-w-[1160px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={metrics.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: metrics.headlinePrefix },
                { text: metrics.headlineItalic, italic: true },
                { text: metrics.headlineSuffix },
              ]}
              className="mt-5 text-[36px] sm:text-[48px] md:text-[54px] leading-[1.08] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] leading-relaxed">
              {metrics.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {metrics.sectorPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-[#F5F5F7] dark:bg-[#141720] px-3.5 py-1.5 text-xs font-medium text-[#3F3F46] dark:text-[#C5CAD8] border border-black/6 dark:border-white/10"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-black/8 dark:border-white/10">
            {metrics.stats.map((stat) => (
              <article
                key={stat.id}
                className="rounded-[24px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-7 border border-black/5 dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-4xl sm:text-[46px] font-normal text-[#131313] dark:text-[#F4F5F8] leading-none">
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
                    {stat.label}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                  {stat.context}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEMAS EMPRESARIALES */}
      <section id="problemas" className="py-6 md:py-10 px-4 md:px-6">
        <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
          <img
            src={problems.backdropImage}
            alt={problems.backdropAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E56B5]/55 via-[#1C6EC9]/35 to-[#0E56B5]/25 dark:from-[#08152E]/84 dark:via-[#0B1E42]/72 dark:to-[#091224]/82"
          />

          <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-24">
            <div className="mx-auto max-w-2xl text-center text-white">
              <SectionKicker label={problems.kicker} onImage />
              <ScrollRevealHeading
                as="h2"
                tone="light"
                segments={[
                  { text: problems.headlinePrefix },
                  { text: problems.headlineItalic, italic: true },
                  { text: problems.headlineSuffix },
                ]}
                className="mt-6 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06]"
              />
              <p className="mt-4 text-base text-white/90 max-w-xl mx-auto">
                {problems.subtitle}
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-[1160px] space-y-6">
              {/* Featured Flagship Case Card (Lo Que Mastica Tu Mascota) */}
              {problems.items
                .filter((item) => item.featured)
                .map((item) => (
                  <FeaturedWarehouseCaseCard
                    key={item.id}
                    item={item}
                    locale={locale}
                  />
                ))}

              {/* Creative Asymmetric Bento Grid: 7-col Kodland + 5-col Stacked RTS & Algonova */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {problems.items
                  .filter((item) => item.bentoPrimary)
                  .map((item) => (
                    <div key={item.id} className="lg:col-span-7">
                      <KodlandBentoCard item={item} />
                    </div>
                  ))}

                <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                  {problems.items
                    .filter((item) => !item.featured && !item.bentoPrimary)
                    .map((item) => (
                      <article
                        key={item.id}
                        className="group flex flex-col justify-between rounded-[26px] bg-white dark:bg-[#141720] dark:border dark:border-white/10 p-4 sm:p-5 shadow-[0_18px_40px_rgba(10,37,80,0.1)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1"
                      >
                        <div>
                          <CompanyCaseCover item={item} compact />

                          <div className="px-2 pt-4 pb-1">
                            <div className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#165DFF] dark:text-[#5B92FF]">
                              {item.sector}
                            </div>

                            <h3 className="mt-1 font-display text-[25px] sm:text-[27px] leading-[1.1] font-normal text-[#131313] dark:text-[#F4F5F8]">
                              {item.company}
                            </h3>

                            <div className="mt-3 flex flex-wrap gap-2">
                              {item.metrics.map((metric) => (
                                <span
                                  key={metric}
                                  className="inline-flex items-center rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 px-3 py-1 text-xs font-semibold text-[#165DFF] dark:text-[#8BB3FF]"
                                >
                                  {metric}
                                </span>
                              ))}
                            </div>

                            <p className="mt-3 text-xs sm:text-[13.5px] leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <RollingButton
                label={problems.cta.label}
                href={problems.cta.href}
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICIOS — 5 ÁREAS DE INTERVENCIÓN */}
      <section id="servicios" className="py-20 md:py-28 px-4 md:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={services.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: services.headlinePrefix },
                { text: services.headlineItalic, italic: true },
                { text: services.headlineSuffix },
              ]}
              className="mt-5 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-xl mx-auto">
              {services.subtitle}
            </p>
            <div className="mt-7">
              <RollingButton
                label={services.cta.label}
                href={services.cta.href}
                size="md"
              />
            </div>
          </div>

          {/* 6-column grid: 01, 02, 03 share equal 3-up top row; 04 & 05 share equal 2-up bottom row */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {services.items.map((service, idx) => {
              const spanClass =
                idx < 3
                  ? "lg:col-span-2"
                  : idx === 4
                    ? "md:col-span-2 lg:col-span-3"
                    : "lg:col-span-3";

              return (
                <article
                  key={service.id}
                  className={`${spanClass} flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-7 sm:p-9 border border-black/5 dark:border-white/10 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                      {service.kicker}
                    </span>

                    <h3 className="mt-4 font-display text-[30px] sm:text-[34px] leading-[1.08] font-normal text-[#131313] dark:text-[#F4F5F8]">
                      {service.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A7B8] line-clamp-2">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="mt-8 space-y-2.5">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-[13.5px] text-[#3F3F46] dark:text-[#C5CAD8]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#165DFF] dark:bg-[#5B92FF] shrink-0"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. METODOLOGÍA + TECNOLOGÍAS DE EJECUCIÓN */}
      <section id="metodologia" className="py-12 md:py-22 px-4 md:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={methodology.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: methodology.headlinePrefix },
                { text: methodology.headlineItalic, italic: true },
                { text: methodology.headlineSuffix },
              ]}
              className="mt-5 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-xl mx-auto">
              {methodology.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {methodology.steps.map((step) => (
              <article
                key={step.id}
                className="flex flex-col justify-between rounded-[26px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-7 border border-black/5 dark:border-white/10"
              >
                <div>
                  <div className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-[26px] leading-tight font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/6 dark:border-white/10 text-xs text-[#131313] dark:text-[#E4E7EE]">
                  <span className="font-semibold text-[#165DFF] dark:text-[#5B92FF]">
                    {methodology.deliverablePrefix}
                  </span>{" "}
                  {step.deliverable}
                </div>
              </article>
            ))}
          </div>

          {/* Integrated Technology & Operational Tooling Sub-block */}
          <div className="mt-10 rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-8 md:p-10 border border-black/5 dark:border-white/10">
            <div className="max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                {methodology.techStack.kicker}
              </div>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl leading-tight font-normal text-[#131313] dark:text-[#F4F5F8]">
                {methodology.techStack.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                {methodology.techStack.subtitle}
              </p>
            </div>

            <div className="mt-8">
              <TechStackGrid categories={methodology.techStack.categories} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. EXPANSIÓN INTERNACIONAL */}
      <section id="expansion" className="py-12 md:py-20 px-4 md:px-6">
        <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
          <img
            src={expansion.backdropImage}
            alt={expansion.backdropAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0C4FA6]/60 via-[#0C4FA6]/38 to-[#0C4FA6]/30 dark:from-[#08152E]/85 dark:via-[#0B1E42]/75 dark:to-[#091224]/84 transition-colors duration-200"
          />

          <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-24">
            <div className="mx-auto max-w-2xl text-center text-white">
              <SectionKicker label={expansion.kicker} onImage />
              <ScrollRevealHeading
                as="h2"
                tone="light"
                segments={[
                  { text: expansion.headlinePrefix },
                  { text: expansion.headlineItalic, italic: true },
                  { text: expansion.headlineSuffix },
                ]}
                className="mt-6 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06]"
              />
              <p className="mt-4 text-base text-white/90 max-w-xl mx-auto">
                {expansion.subtitle}
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-[1140px]">
              <GlobalMarketsMapCard />

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {expansion.pillars.map((pillar) => (
                  <article
                    key={pillar.id}
                    className="rounded-[24px] bg-white dark:bg-[#141720] p-6 sm:p-7 border border-black/5 dark:border-white/10 shadow-[0_18px_40px_rgba(10,37,80,0.12)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                      <Globe2 size={14} aria-hidden="true" />
                      <span>{pillar.number}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-10 text-center">
                <RollingButton
                  label={expansion.cta.label}
                  href={expansion.cta.href}
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CASOS Y RESULTADOS */}
      <section id="casos" className="py-16 md:py-24 px-4 md:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={cases.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: cases.headlinePrefix },
                { text: cases.headlineItalic, italic: true },
                { text: cases.headlineSuffix },
              ]}
              className="mt-5 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-xl mx-auto">
              {cases.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {CASE_AREAS.map((area) => {
                const label =
                  area === "All" ? cases.filterAllLabel : cases.areaLabels[area];
                const isSelected = selectedCaseArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedCaseArea(area)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#131313] text-white dark:bg-white dark:text-[#0B0D12]"
                        : "bg-[#F7F7F7] dark:bg-[#141720] text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white border border-black/5 dark:border-white/10"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-7 border border-black/5 dark:border-white/10 transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 px-3 py-1 text-[11px] font-semibold text-[#165DFF] dark:text-[#8BB3FF]">
                    {item.tag}
                  </span>

                  <h3 className="mt-4 font-display text-2xl sm:text-[27px] leading-[1.15] font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {item.title}
                  </h3>

                  <div className="mt-5 space-y-3.5 text-sm">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-[#8A91A5]">
                        {cases.contextLabel}
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                        {item.context}
                      </p>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-[#8A91A5]">
                        {cases.interventionLabel}
                      </div>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8]">
                        {item.intervention}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-black/6 dark:border-white/10">
                  <div className="rounded-2xl bg-white dark:bg-[#1A1F2C] p-3.5 border border-black/5 dark:border-white/8">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#165DFF] dark:text-[#5B92FF]">
                      {cases.evidenceLabel}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
                      {item.verifiedHighlight}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#666666] dark:text-[#8A91A5]">
                      {item.evidenceNote}
                    </div>
                  </div>

                  <div className="mt-4">
                    <RollingButton
                      label={cases.readAnalysisLabel}
                      href={`/blog/${item.slug}`}
                      variant="outline"
                      className="w-full"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROOF SOCIAL */}
      <section id="validacion" className="py-14 md:py-22 overflow-hidden">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <SectionKicker label={socialProof.kicker} />
          <ScrollRevealHeading
            as="h2"
            segments={[
              { text: socialProof.headlinePrefix },
              { text: socialProof.headlineItalic, italic: true },
              { text: socialProof.headlineSuffix },
            ]}
            className="mt-5 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-xl mx-auto">
            {socialProof.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <TestimonialsMarquee />
        </div>
      </section>

      {/* 9. SOBRE RONAN LAVORATO */}
      <section id="sobre-ronan" className="py-16 md:py-26 px-4 md:px-6">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[32px] aspect-[3/4] bg-[#F5F5F7] dark:bg-[#141720] shadow-[0_24px_60px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10">
                <img
                  src={aboutRonan.portraitImage}
                  alt={aboutRonan.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionKicker label={aboutRonan.kicker} />
              <ScrollRevealHeading
                as="h2"
                segments={[
                  { text: aboutRonan.headlinePrefix },
                  { text: aboutRonan.headlineItalic, italic: true },
                  { text: aboutRonan.headlineSuffix },
                ]}
                className="mt-5 text-[38px] sm:text-[48px] md:text-[54px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
              />

              <p className="mt-5 text-base leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8]">
                {aboutRonan.leadParagraph}
              </p>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                {aboutRonan.secondParagraph}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {aboutRonan.pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="rounded-2xl bg-[#F7F7F7] dark:bg-[#141720] p-5 border border-black/5 dark:border-white/10"
                  >
                    <div className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                      {pillar.number}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <RollingButton
                  label={aboutRonan.primaryCta.label}
                  href={aboutRonan.primaryCta.href}
                  size="lg"
                />
                <RollingButton
                  label={aboutRonan.secondaryCta.label}
                  href={aboutRonan.secondaryCta.href}
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA FINAL + FORMULARIO DE CALIFICACIÓN EMPRESARIAL */}
      <section id="evaluacion" className="py-12 md:py-20 px-4 md:px-6">
        <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
          <img
            src={finalCta.backdropImage}
            alt={finalCta.backdropAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0A3D82]/82 via-[#0C4FA6]/72 to-[#092C61]/86 dark:from-[#071124]/92 dark:via-[#0B1E42]/86 dark:to-[#070E1D]/94 transition-colors duration-200"
          />

          <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-22">
            <div className="mx-auto max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 text-white">
                <SectionKicker label={finalCta.kicker} onImage />
                <ScrollRevealHeading
                  as="h2"
                  tone="light"
                  segments={[
                    { text: finalCta.headlinePrefix },
                    { text: finalCta.headlineItalic, italic: true },
                    { text: finalCta.headlineSuffix },
                  ]}
                  className="mt-6 text-[38px] sm:text-[48px] leading-[1.06]"
                />
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/90">
                  {finalCta.subtitle}
                </p>

                <div className="mt-8 rounded-2xl bg-white/10 dark:bg-white/6 backdrop-blur-sm p-6 border border-white/18">
                  <div className="text-xs font-semibold uppercase tracking-[0.07em] text-white/90">
                    {finalCta.forWhomHeading}
                  </div>
                  <ul className="mt-4 space-y-3">
                    {finalCta.qualificationBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-white/95"
                      >
                        <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-[#0C4FA6] shrink-0">
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 pt-4 border-t border-white/15 text-xs leading-relaxed text-white/80">
                    {finalCta.referenceNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPageView() {
  const { locale } = useLanguage();
  const { aboutRonan, metrics } = getDictionary(locale);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-[28px] aspect-[3/4] bg-[#F7F7F7] dark:bg-[#141720]">
            <img
              src={aboutRonan.portraitImage}
              alt={aboutRonan.portraitAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7">
            <SectionKicker label={aboutRonan.kicker} />
            <ScrollRevealHeading
              as="h1"
              immediate
              segments={[
                { text: aboutRonan.headlinePrefix },
                { text: aboutRonan.headlineItalic, italic: true },
                { text: aboutRonan.headlineSuffix },
              ]}
              className="mt-5 text-[42px] sm:text-[56px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-5 text-base text-[#3F3F46] dark:text-[#C5CAD8] leading-relaxed">
              {aboutRonan.leadParagraph}
            </p>
            <p className="mt-3 text-base text-[#52525B] dark:text-[#A1A7B8] leading-relaxed">
              {aboutRonan.secondParagraph}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutRonan.pillars.map((item) => (
                <article
                  key={item.number}
                  className="rounded-[22px] bg-[#F7F7F7] dark:bg-[#141720] p-6 border border-black/5 dark:border-white/10"
                >
                  <div className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                    {item.number}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1140px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-black/8 dark:border-white/10">
          {metrics.stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A7B8]">
                {stat.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 overflow-hidden">
        <TestimonialsMarquee />
      </section>

      <JoinCtaSection />
    </>
  );
}

export function FeaturesPageView() {
  const { locale } = useLanguage();
  const { services, methodology } = getDictionary(locale);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[960px] text-center">
          <SectionKicker label={services.kicker} />
          <ScrollRevealHeading
            as="h1"
            immediate
            segments={[
              { text: services.headlinePrefix },
              { text: services.headlineItalic, italic: true },
              { text: services.headlineSuffix },
            ]}
            className="mt-5 text-[44px] sm:text-[58px] md:text-[64px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-5 mx-auto max-w-xl text-base text-[#52525B] dark:text-[#A1A7B8]">
            {services.subtitle}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <RollingButton
              label={services.cta.label}
              href="/contact"
              size="lg"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1160px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {services.items.map((service, idx) => {
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : idx === 4
                  ? "md:col-span-2 lg:col-span-3"
                  : "lg:col-span-3";

            return (
              <article
                key={service.id}
                className={`${spanClass} flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10`}
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                    {service.kicker}
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-black/6 dark:border-white/10 space-y-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-[#131313] dark:text-[#E4E7EE]"
                    >
                      <Check
                        size={13}
                        className="mt-0.5 text-[#165DFF] dark:text-[#5B92FF] shrink-0"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-16 max-w-[1160px] rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-7 sm:p-10 border border-black/5 dark:border-white/10">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131313] dark:text-[#F4F5F8]">
            {methodology.techStack.title}
          </h2>
          <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A7B8] max-w-2xl">
            {methodology.techStack.subtitle}
          </p>
          <div className="mt-8">
            <TechStackGrid categories={methodology.techStack.categories} />
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}

export function PricingPageView() {
  const { locale } = useLanguage();
  const { engagement } = getDictionary(locale);

  return (
    <>
      <div className="pt-20 md:pt-24">
        <PricingSection />
      </div>

      {/* Engagement FAQ section */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-display text-4xl sm:text-5xl font-normal text-center text-[#131313] dark:text-[#F4F5F8]">
            {engagement.faqHeadingPrefix}{" "}
            <em className="italic">{engagement.faqHeadingItalic}</em>
          </h2>
          <div className="mt-10 space-y-4">
            {engagement.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-[#F7F7F7] dark:bg-[#141720] p-6 border border-black/5 dark:border-white/10"
              >
                <summary className="flex items-center justify-between gap-4 font-medium text-[#131313] dark:text-[#F4F5F8] cursor-pointer list-none">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none text-[#165DFF] dark:text-[#5B92FF] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}

export function ContactPageView({ plan }: { plan: string }) {
  const { locale } = useLanguage();
  const { contact, finalCta } = getDictionary(locale);

  return (
    <section className="pt-32 md:pt-40 pb-24 px-4 md:px-6">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionKicker label={contact.kicker} />
            <ScrollRevealHeading
              as="h1"
              immediate
              segments={[
                { text: contact.headlinePrefix },
                { text: contact.headlineItalic, italic: true },
                ...(contact.headlineSuffix
                  ? [{ text: contact.headlineSuffix }]
                  : []),
              ]}
              className="mt-5 text-[42px] sm:text-[54px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              {contact.subtitle}
            </p>

            <div className="mt-8 rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-6 border border-black/6 dark:border-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.07em] text-[#165DFF] dark:text-[#5B92FF]">
                {finalCta.forWhomHeading}
              </div>
              <ul className="mt-4 space-y-3">
                {finalCta.qualificationBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#C5CAD8]"
                  >
                    <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#131313] dark:bg-[#165DFF] text-white shrink-0">
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/10 text-xs text-[#666666] dark:text-[#8A91A5]">
                <div>{SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}</div>
                <div className="mt-1">{SITE_CONFIG.scopeLabel}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialPlan={plan} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogIndexPageView() {
  const { locale } = useLanguage();
  const { blog } = getDictionary(locale);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={blog.kicker} />
            <ScrollRevealHeading
              as="h1"
              immediate
              segments={[
                { text: blog.headlinePrefix },
                { text: blog.headlineItalic, italic: true },
              ]}
              className="mt-5 text-[44px] sm:text-[58px] md:text-[66px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
              {blog.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <BlogCatalogClient posts={blog.posts} />
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}

export function BlogPostPageView({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const { blog } = getDictionary(locale);
  const post = blog.posts.find((item) => item.slug === slug) ?? blog.posts[0];
  const related = blog.posts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <article className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[820px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{blog.backToAllLabel}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs text-[#666666] dark:text-[#8A91A5]">
            <span className="font-semibold text-[#165DFF] dark:text-[#5B92FF]">
              {blog.categoryLabels[post.category]}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] leading-[1.08] font-normal text-[#131313] dark:text-[#F4F5F8] [text-wrap:balance]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover object-top"
            />
            <div>
              <div className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
                {post.author.name}
              </div>
              <div className="text-xs text-[#666666] dark:text-[#8A91A5]">
                {post.author.role}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-black/8 dark:border-white/10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Related posts */}
        <div className="mx-auto mt-20 max-w-[1140px] pt-14 border-t border-black/8 dark:border-white/10">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131313] dark:text-[#F4F5F8]">
            {blog.moreFromPrefix} <em className="italic">{SITE_CONFIG.brandName}</em>
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </article>

      <JoinCtaSection />
    </>
  );
}

export function LicensingPageView() {
  const { locale } = useLanguage();
  const { licensing } = getDictionary(locale);

  return (
    <section className="pt-32 md:pt-40 pb-24 px-4 md:px-6">
      <div className="mx-auto max-w-[820px]">
        <SectionKicker label={licensing.kicker} />
        <ScrollRevealHeading
          as="h1"
          immediate
          segments={[
            { text: licensing.headlinePrefix },
            { text: licensing.headlineItalic, italic: true },
          ]}
          className="mt-5 text-[44px] sm:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
        />
        <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
          {licensing.intro}
        </p>

        <div className="mt-10 space-y-6">
          {licensing.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10"
            >
              <h2 className="font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                {card.beforeCode}
                <code className="font-mono text-xs bg-white dark:bg-[#1A1F2C] px-2 py-0.5 rounded border border-black/10 dark:border-white/15 text-[#131313] dark:text-[#E4E7EE]">
                  {card.code}
                </code>
                {card.afterCode}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <RollingButton label={licensing.backHomeLabel} href="/" />
        </div>
      </div>
    </section>
  );
}
