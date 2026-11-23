import type { Metadata } from "next";
import { JsonLd } from "@/src/components/JsonLd";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { PricingSection } from "@/src/components/PricingSection";
import { PRICING_FAQS } from "@/src/data/site-content";
import {
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing",
  description:
    "Simple, transparent pricing plans for Starter, Growth, and Scale finance teams. Save 20% with annual billing.",
  path: "/pricing",
});

export default function PricingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd()} />
      <JsonLd data={faqJsonLd} />

      <div className="pt-20 md:pt-24">
        <PricingSection />
      </div>

      {/* Pricing FAQ section */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-display text-4xl sm:text-5xl font-normal text-center text-[#131313] dark:text-[#F4F5F8]">
            Frequently asked <em className="italic">questions</em>
          </h2>
          <div className="mt-10 space-y-4">
            {PRICING_FAQS.map((faq) => (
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
