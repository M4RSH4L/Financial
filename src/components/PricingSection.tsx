"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { PRICING_CONTENT } from "@/src/data/site-content";
import {
  calculatePlanPrice,
  formatCurrency,
  type BillingCycle,
} from "@/src/lib/pricing";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-12 md:py-20 px-4 md:px-6"
    >
      <div className="relative mx-auto max-w-[1360px] rounded-[32px] overflow-hidden isolate transform-gpu">
        {/* Atmospheric meadow and blue sky backdrop */}
        <img
          src={PRICING_CONTENT.backdropImage}
          alt={PRICING_CONTENT.backdropAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C4FA6]/55 via-[#0C4FA6]/30 to-[#0C4FA6]/25 dark:from-[#08152E]/82 dark:via-[#0B1E42]/72 dark:to-[#091224]/82 transition-colors duration-200"
        />

        <div className="relative z-10 px-5 sm:px-8 md:px-12 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center text-white">
            <SectionKicker label={PRICING_CONTENT.kicker} onImage />
            <ScrollRevealHeading
              as="h2"
              tone="light"
              segments={[
                { text: PRICING_CONTENT.headlinePrefix },
                { text: PRICING_CONTENT.headlineItalic, italic: true },
              ]}
              className="mt-6 text-[40px] sm:text-[52px] md:text-[58px] leading-[1.05]"
            />
            <p className="mt-4 text-base text-white/90 max-w-lg mx-auto">
              {PRICING_CONTENT.subtitle}
            </p>

            {/* Interactive Monthly / Annual billing toggle */}
            <div className="mt-7 inline-flex items-center gap-1 rounded-full bg-white/95 dark:bg-[#141720]/95 p-1.5 border border-transparent dark:border-white/12 shadow-sm">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  billing === "monthly"
                    ? "bg-[#131313] text-white dark:bg-white dark:text-[#0B0D12]"
                    : "text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                aria-pressed={billing === "annual"}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  billing === "annual"
                    ? "bg-[#131313] text-white dark:bg-white dark:text-[#0B0D12]"
                    : "text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white"
                }`}
              >
                Annual (Save {PRICING_CONTENT.annualDiscountPercent}%)
              </button>
            </div>
          </div>

          <div className="mt-12 mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_CONTENT.plans.map((plan) => {
              const price = calculatePlanPrice(
                plan.monthlyPrice,
                billing,
                PRICING_CONTENT.annualDiscountPercent
              );

              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-[28px] bg-white dark:bg-[#141720] p-7 sm:p-8 shadow-[0_24px_60px_rgba(10,37,80,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 ${
                    plan.highlighted
                      ? "ring-2 ring-[#165DFF]/35 dark:ring-[#5B92FF]/50"
                      : "border border-black/5 dark:border-white/10"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl sm:text-[26px] font-normal text-[#131313] dark:text-[#F4F5F8]">
                        {plan.name}
                      </h3>
                      {plan.highlighted && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#165DFF] dark:text-[#5B92FF]">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-xs text-[#666666] dark:text-[#9CA3B5]">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl sm:text-[44px] font-normal tracking-tight text-[#131313] dark:text-[#F4F5F8] tabular-nums">
                        {formatCurrency(price)}
                      </span>
                      <span className="text-sm text-[#666666] dark:text-[#9CA3B5]">
                        /month{billing === "annual" ? " billed yearly" : ""}
                      </span>
                    </div>

                    <div className="mt-6 pt-6 border-t border-black/8 dark:border-white/10">
                      <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#71717A] dark:text-[#8A91A5] mb-4">
                        Features
                      </div>
                      <ul className="space-y-3">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#C5CAD8]"
                          >
                            <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#131313] dark:bg-[#165DFF] text-white shrink-0">
                              <Check size={10} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8">
                    <RollingButton
                      label={plan.ctaLabel}
                      href={`${plan.ctaHref}&billing=${billing}`}
                      className="w-full"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
