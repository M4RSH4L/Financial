import { JOIN_CTA_CONTENT } from "@/src/data/site-content";
import { ExpensesWidget } from "./AnalyticsWidgets";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function JoinCtaSection() {
  return (
    <section aria-labelledby="join-heading" className="py-10 md:py-16 px-4 md:px-6">
      <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu min-h-[540px] flex items-center">
        <img
          src={JOIN_CTA_CONTENT.backdropImage}
          alt={JOIN_CTA_CONTENT.backdropAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C4FA6]/60 via-[#0C4FA6]/35 to-[#0C4FA6]/40 dark:from-[#08152E]/82 dark:via-[#0B1E42]/70 dark:to-[#081224]/82 transition-colors duration-200"
        />

        {/* Floating rotated UI preview widget on desktop matching reference */}
        <div className="hidden lg:block absolute left-10 xl:left-16 bottom-12 w-[260px] -rotate-6 z-10 pointer-events-none select-none">
          <ExpensesWidget />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-6 py-20 text-center text-white">
          <SectionKicker label={JOIN_CTA_CONTENT.kicker} onImage />
          <ScrollRevealHeading
            as="h2"
            tone="light"
            segments={[
              { text: JOIN_CTA_CONTENT.headlinePrefix },
              { text: JOIN_CTA_CONTENT.headlineItalic, italic: true },
            ]}
            className="mt-6 text-[40px] sm:text-[52px] md:text-[58px] leading-[1.05]"
          />
          <p className="mt-4 text-base text-white/90 max-w-md mx-auto">
            {JOIN_CTA_CONTENT.subtitle}
          </p>
          <div className="mt-8">
            <RollingButton
              label={JOIN_CTA_CONTENT.cta.label}
              href={JOIN_CTA_CONTENT.cta.href}
              size="lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
