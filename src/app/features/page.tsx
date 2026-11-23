import type { Metadata } from "next";
import {
  ExpensesWidget,
  RadialGaugeWidget,
  SecurityWidget,
  TransactionsWidget,
} from "@/src/components/AnalyticsWidgets";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { RollingButton } from "@/src/components/RollingButton";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { CORE_FEATURES_CONTENT, FEATURES_CONTENT } from "@/src/data/site-content";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Features",
  description:
    "Explore Catalis real-time financial analytics, automated expense workflows, multi-currency FX monitoring, and enterprise security.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[920px] text-center">
          <SectionKicker label="Platform Capabilities" />
          <ScrollRevealHeading
            as="h1"
            immediate
            segments={[
              { text: "Built for speed," },
              { text: "precision,", italic: true },
              { text: "and treasury control" },
            ]}
            className="mt-5 text-[46px] sm:text-[60px] md:text-[68px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-5 mx-auto max-w-xl text-base text-[#52525B] dark:text-[#A1A7B8]">
            {FEATURES_CONTENT.subtitle}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <RollingButton label="Start Free Trial" href="/contact" size="lg" />
            <RollingButton
              label="View Pricing"
              href="/pricing"
              variant="outline"
              size="lg"
            />
          </div>
        </div>

        <div
          id="analytics"
          className="mx-auto mt-16 max-w-[1140px] grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {FEATURES_CONTENT.cards.map((card) => (
            <article
              key={card.id}
              id={card.widgetType === "security" ? "security" : undefined}
              className="flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-7 sm:p-8 border border-black/5 dark:border-white/10"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#165DFF] dark:text-[#5B92FF]">
                  {card.kicker}
                </div>
                <h2 className="mt-2 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                  {card.title}
                </h2>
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

        <div
          id="reports"
          className="mx-auto mt-16 max-w-[1140px] grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CORE_FEATURES_CONTENT.items.map((item, idx) => (
            <article
              key={item.id}
              id={item.id === "mobile-accessibility" ? "mobile" : undefined}
              className="rounded-[24px] bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10"
            >
              <div className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                0{idx + 1}.
              </div>
              <h3 className="mt-2 font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}
