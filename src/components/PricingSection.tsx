"use client";

import { Check } from "lucide-react";
import { getDictionary } from "@/src/data/translations";
import { useLanguage } from "./LanguageProvider";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function PricingSection() {
  const { locale } = useLanguage();
  const { engagement, expansion } = getDictionary(locale);

  return (
    <section
      id="modelos"
      aria-labelledby="engagement-heading"
      className="py-12 md:py-20 px-4 md:px-6"
    >
      <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
        <img
          src={expansion.backdropImage}
          alt={expansion.backdropAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C4FA6]/55 via-[#0C4FA6]/30 to-[#0C4FA6]/25 dark:from-[#08152E]/82 dark:via-[#0B1E42]/72 dark:to-[#091224]/82 transition-colors duration-200"
        />

        <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center text-white">
            <SectionKicker label={engagement.kicker} onImage />
            <ScrollRevealHeading
              as="h2"
              tone="light"
              segments={[
                { text: engagement.headlinePrefix },
                { text: engagement.headlineItalic, italic: true },
              ]}
              className="mt-6 text-[40px] sm:text-[52px] md:text-[58px] leading-[1.05]"
            />
            <p className="mt-4 text-base text-white/90 max-w-lg mx-auto">
              {engagement.subtitle}
            </p>
          </div>

          <div className="mt-12 mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-3 gap-6">
            {engagement.models.map((model) => (
              <article
                key={model.id}
                className={`flex flex-col justify-between rounded-[28px] bg-white dark:bg-[#141720] p-7 sm:p-8 shadow-[0_24px_60px_rgba(10,37,80,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 ${
                  model.highlighted
                    ? "ring-2 ring-[#165DFF]/35 dark:ring-[#5B92FF]/50"
                    : "border border-black/5 dark:border-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#165DFF] dark:text-[#5B92FF]">
                      {model.kicker}
                    </span>
                    {model.highlighted && (
                      <span className="rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#165DFF] dark:text-[#8BB3FF]">
                        {engagement.recommendedBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-[28px] leading-tight font-normal text-[#131313] dark:text-[#F4F5F8]">
                    {model.name}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] dark:text-[#9CA3B5]">
                    {model.description}
                  </p>

                  <p className="mt-3 rounded-xl bg-[#F7F7F7] dark:bg-[#1A1F2C] px-3.5 py-2.5 text-xs font-medium text-[#131313] dark:text-[#E4E7EE]">
                    {model.audience}
                  </p>

                  <div className="mt-6 pt-6 border-t border-black/8 dark:border-white/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-[#8A91A5] mb-4">
                      {engagement.scopeHeading}
                    </div>
                    <ul className="space-y-3">
                      {model.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#C5CAD8]"
                        >
                          <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#131313] dark:bg-[#165DFF] text-white shrink-0">
                            <Check size={10} strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <RollingButton
                    label={model.ctaLabel}
                    href={model.ctaHref}
                    className="w-full"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
