import type { Metadata } from "next";
import { AnimatedCounter } from "@/src/components/AnimatedCounter";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { RollingButton } from "@/src/components/RollingButton";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { TestimonialsMarquee } from "@/src/components/TestimonialsMarquee";
import { ABOUT_CONTENT } from "@/src/data/site-content";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn how Catalis builds scalable financial analytics and automated operations software for modern finance teams.",
  path: "/about",
});

const PRINCIPLES = [
  {
    number: "01.",
    title: "Clarity over spreadsheet sprawl",
    description:
      "Every ledger, subscription, and cash movement stays synchronized in real time so leadership acts on live numbers rather than stale exports.",
  },
  {
    number: "02.",
    title: "Zero-friction team adoption",
    description:
      "Department leads approve budgets and inspect variance in seconds without needing custom SQL queries or analyst handoffs.",
  },
  {
    number: "03.",
    title: "Enterprise-grade treasury security",
    description:
      "Granular role permissions, end-to-end encryption, and immutable audit logs are built into every workspace from day one.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[1040px] text-center">
          <SectionKicker label="About Catalis" />
          <ScrollRevealHeading
            as="h1"
            immediate
            segments={[
              { text: "Financial clarity built for" },
              { text: "ambitious", italic: true },
              { text: "modern teams" },
            ]}
            className="mt-5 text-[46px] sm:text-[60px] md:text-[68px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-5 mx-auto max-w-2xl text-base text-[#52525B] dark:text-[#A1A7B8] leading-relaxed">
            {ABOUT_CONTENT.statement}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <RollingButton label="Book a Demo" href="/contact" size="lg" />
            <RollingButton
              label="Explore Features"
              href="/features"
              variant="outline"
              size="lg"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-[28px] aspect-[3/4] bg-[#F7F7F7] dark:bg-[#141720]">
            <img
              src={ABOUT_CONTENT.portraitImage}
              alt={ABOUT_CONTENT.portraitAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            {PRINCIPLES.map((item) => (
              <article
                key={item.number}
                className="rounded-[24px] bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10"
              >
                <div className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
                  {item.number}
                </div>
                <h2 className="mt-2 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1040px] grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-black/8 dark:border-white/10">
          {ABOUT_CONTENT.stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="font-display text-5xl sm:text-[56px] font-normal text-[#131313] dark:text-[#F4F5F8]">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A7B8]">
                {stat.label}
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
