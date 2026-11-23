import type { Metadata } from "next";
import {
  BarChart3,
  FileSpreadsheet,
  Globe2,
  Layers,
  Smartphone,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  ExpensesWidget,
  HeroFannedCards,
  RadialGaugeWidget,
  SecurityWidget,
  TransactionsWidget,
} from "@/src/components/AnalyticsWidgets";
import { AnimatedCounter } from "@/src/components/AnimatedCounter";
import { BlogSection } from "@/src/components/BlogSection";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { JsonLd } from "@/src/components/JsonLd";
import { PricingSection } from "@/src/components/PricingSection";
import { RollingButton } from "@/src/components/RollingButton";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { TestimonialsMarquee } from "@/src/components/TestimonialsMarquee";
import {
  ABOUT_CONTENT,
  BENEFITS_CONTENT,
  CORE_FEATURES_CONTENT,
  FEATURES_CONTENT,
  HERO_CONTENT,
  SITE_CONFIG,
  TESTIMONIALS_CONTENT,
} from "@/src/data/site-content";
import {
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  path: "/",
});

const BENEFIT_ICONS = {
  wallet: Wallet,
  trending: TrendingUp,
  layers: Layers,
  globe: Globe2,
};

const CORE_ICONS = {
  barChart: BarChart3,
  smartphone: Smartphone,
  fileSpreadsheet: FileSpreadsheet,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd()} />

      {/* 1. HERO SECTION */}
      <section className="pt-3 md:pt-4 px-3 md:px-4">
        <div className="relative mx-auto max-w-[1400px] rounded-[28px] md:rounded-[36px] overflow-hidden isolate transform-gpu pt-28 md:pt-32 pb-20 md:pb-24">
          <img
            src={HERO_CONTENT.backdropImage}
            alt={HERO_CONTENT.backdropAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E56B5]/45 via-[#1C6EC9]/20 to-white/10 dark:from-[#08152E]/78 dark:via-[#0B1E42]/60 dark:to-[#0B0D12]/65"
          />

          <div className="relative z-10 mx-auto max-w-[1000px] px-5 text-center text-white">
            <SectionKicker label={HERO_CONTENT.kicker} onImage />

            <ScrollRevealHeading
              as="h1"
              immediate
              tone="light"
              segments={[
                { text: HERO_CONTENT.headlinePrefix },
                { text: HERO_CONTENT.headlineItalic, italic: true },
                { text: HERO_CONTENT.headlineSuffix },
              ]}
              className="mt-6 text-[46px] sm:text-[62px] md:text-[74px] leading-[1.03] tracking-[-0.03em]"
            />

            <p className="mt-5 mx-auto max-w-xl text-[15px] sm:text-base leading-relaxed text-white/95">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <RollingButton
                label={HERO_CONTENT.primaryCta.label}
                href={HERO_CONTENT.primaryCta.href}
                variant="dark"
                size="lg"
              />
              <RollingButton
                label={HERO_CONTENT.secondaryCta.label}
                href={HERO_CONTENT.secondaryCta.href}
                variant="light"
                size="lg"
              />
            </div>

            <HeroFannedCards />
          </div>
        </div>
      </section>

      {/* 2. ABOUT & KPI STATS SECTION */}
      <section className="py-20 md:py-28 px-4 md:px-6">
        <div className="mx-auto max-w-[1040px] text-center">
          <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F5F7] dark:bg-[#141720] text-[#165DFF] dark:text-[#5B92FF]">
            <Star size={16} fill="currentColor" aria-hidden="true" />
          </div>

          <ScrollRevealHeading
            as="h2"
            segments={[{ text: ABOUT_CONTENT.statement }]}
            className="mt-6 text-[34px] sm:text-[46px] md:text-[52px] leading-[1.12] text-[#131313] dark:text-[#F4F5F8]"
          />

          {/* Editorial Portrait with floating Expenses Widget */}
          <div className="relative mx-auto mt-12 md:mt-16 max-w-[440px]">
            <div className="overflow-hidden rounded-[32px] aspect-[3/4] bg-[#F5F5F7] dark:bg-[#141720] shadow-[0_24px_60px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <img
                src={ABOUT_CONTENT.portraitImage}
                alt={ABOUT_CONTENT.portraitAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -right-12 top-6 w-[210px] shadow-xl">
              <ExpensesWidget />
            </div>
          </div>

          {/* 3-Column KPI Strip */}
          <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-black/8 dark:border-white/10">
            {ABOUT_CONTENT.stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="font-display text-5xl sm:text-[56px] font-normal text-[#131313] dark:text-[#F4F5F8] leading-none">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-3 text-sm text-[#52525B] dark:text-[#A1A7B8]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BENEFITS SECTION */}
      <section className="py-6 md:py-10 px-4 md:px-6">
        <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
          <img
            src={BENEFITS_CONTENT.backdropImage}
            alt="Clear blue sky horizon behind Catalis benefits"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E56B5]/50 via-[#1C6EC9]/30 to-[#1C6EC9]/15 dark:from-[#08152E]/82 dark:via-[#0B1E42]/70 dark:to-[#091224]/78"
          />

          <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-24">
            <div className="mx-auto max-w-2xl text-center text-white">
              <SectionKicker label={BENEFITS_CONTENT.kicker} onImage />
              <ScrollRevealHeading
                as="h2"
                tone="light"
                segments={[{ text: BENEFITS_CONTENT.headline }]}
                className="mt-6 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.06]"
              />
              <p className="mt-4 text-base text-white/90 max-w-lg mx-auto">
                {BENEFITS_CONTENT.subtitle}
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BENEFITS_CONTENT.items.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.icon];
                return (
                  <article
                    key={benefit.id}
                    className="rounded-[24px] bg-white dark:bg-[#141720] dark:border dark:border-white/10 p-6 sm:p-7 shadow-[0_18px_40px_rgba(10,37,80,0.08)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="mt-8 font-display text-2xl leading-[1.15] font-normal text-[#131313] dark:text-[#F4F5F8]">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <RollingButton
                label={BENEFITS_CONTENT.cta.label}
                href={BENEFITS_CONTENT.cta.href}
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURES 2x2 BENTO SHOWCASE */}
      <section className="py-20 md:py-28 px-4 md:px-6">
        <div className="mx-auto max-w-[1100px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={FEATURES_CONTENT.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: FEATURES_CONTENT.headlinePrefix },
                { text: FEATURES_CONTENT.headlineItalic, italic: true },
                { text: FEATURES_CONTENT.headlineSuffix },
              ]}
              className="mt-5 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
              {FEATURES_CONTENT.subtitle}
            </p>
            <div className="mt-7">
              <RollingButton
                label={FEATURES_CONTENT.cta.label}
                href={FEATURES_CONTENT.cta.href}
                size="md"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES_CONTENT.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-8 border border-black/5 dark:border-white/10"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                    {card.kicker}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {card.title}
                  </h3>
                </div>

                <div className="my-7">
                  {card.widgetType === "expenses" && <ExpensesWidget />}
                  {card.widgetType === "radial" && <RadialGaugeWidget />}
                  {card.widgetType === "security" && <SecurityWidget />}
                  {card.widgetType === "transactions" && <TransactionsWidget />}
                </div>

                <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE FEATURES 3-COLUMN */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="mx-auto max-w-[1160px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={CORE_FEATURES_CONTENT.kicker} />
            <ScrollRevealHeading
              as="h2"
              segments={[
                { text: CORE_FEATURES_CONTENT.headlinePrefix },
                { text: CORE_FEATURES_CONTENT.headlineItalic, italic: true },
              ]}
              className="mt-5 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
              {CORE_FEATURES_CONTENT.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_FEATURES_CONTENT.items.map((item) => {
              const Icon = CORE_ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-7 sm:p-8 border border-black/5 dark:border-white/10 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-[#1A1F2C] text-[#165DFF] dark:text-[#5B92FF] shadow-sm">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="mt-10 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <RollingButton label="Learn More" href={item.href} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PRICING SECTION */}
      <PricingSection />

      {/* 7. TESTIMONIALS MARQUEE */}
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <SectionKicker label={TESTIMONIALS_CONTENT.kicker} />
          <ScrollRevealHeading
            as="h2"
            segments={[
              { text: TESTIMONIALS_CONTENT.headlinePrefix },
              { text: TESTIMONIALS_CONTENT.headlineItalic, italic: true },
              { text: TESTIMONIALS_CONTENT.headlineSuffix },
            ]}
            className="mt-5 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
            {TESTIMONIALS_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <TestimonialsMarquee />
        </div>
      </section>

      {/* 8. BLOG SECTION */}
      <BlogSection />

      {/* 9. JOIN US CTA */}
      <JoinCtaSection />
    </>
  );
}
