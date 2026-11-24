"use client";

import { getDictionary } from "@/src/data/translations";
import { useLanguage } from "./LanguageProvider";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function JoinCtaSection() {
  const { locale } = useLanguage();
  const { finalCta, contact } = getDictionary(locale);

  return (
    <section aria-labelledby="join-heading" className="py-10 md:py-16 px-4 md:px-6">
      <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu min-h-[460px] flex items-center">
        <img
          src={finalCta.backdropImage}
          alt={finalCta.backdropAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C4FA6]/60 via-[#0C4FA6]/40 to-[#0C4FA6]/45 dark:from-[#08152E]/84 dark:via-[#0B1E42]/74 dark:to-[#081224]/84 transition-colors duration-200"
        />

        <div className="relative z-10 mx-auto max-w-2xl px-6 py-20 text-center text-white">
          <SectionKicker label={finalCta.kicker} onImage />
          <ScrollRevealHeading
            as="h2"
            tone="light"
            segments={[
              { text: finalCta.headlinePrefix },
              { text: finalCta.headlineItalic, italic: true },
              { text: finalCta.headlineSuffix },
            ]}
            className="mt-6 text-[38px] sm:text-[50px] md:text-[56px] leading-[1.06]"
          />
          <p className="mt-4 text-base text-white/90 max-w-xl mx-auto">
            {finalCta.subtitle}
          </p>
          <div className="mt-8">
            <RollingButton
              label={contact.form.submitLabel}
              href="/contact"
              size="lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
