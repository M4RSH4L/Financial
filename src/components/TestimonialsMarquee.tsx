"use client";

import { BadgeCheck } from "lucide-react";
import type { SocialValidationItem } from "@/src/data/site-content";
import { getDictionary } from "@/src/data/translations";
import { useLanguage } from "./LanguageProvider";

function LinkedInMark() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="text-[#0A66C2] dark:text-[#5B92FF] shrink-0"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function ValidationCard({ item }: { item: SocialValidationItem }) {
  return (
    <article className="relative flex flex-col justify-between w-[340px] sm:w-[375px] shrink-0 rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10 transition-colors duration-200">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#1A1F2C] px-3 py-1 text-[11px] font-semibold text-[#131313] dark:text-[#F4F5F8] border border-black/6 dark:border-white/10">
            <LinkedInMark />
            <span>{item.badge}</span>
          </span>
          <BadgeCheck
            size={16}
            aria-hidden="true"
            className="text-[#165DFF] dark:text-[#5B92FF] shrink-0"
          />
        </div>

        <h3 className="mt-5 font-display text-2xl leading-tight font-normal text-[#131313] dark:text-[#F4F5F8]">
          {item.focusArea}
        </h3>

        <p className="mt-3 text-[14px] leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8]">
          {item.summary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-black/6 dark:border-white/10">
        <div className="text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
          {item.profileType}
        </div>
        <div className="mt-0.5 text-[11px] text-[#666666] dark:text-[#8A91A5]">
          {item.statusLabel}
        </div>
      </div>
    </article>
  );
}

export function TestimonialsMarquee() {
  const { locale } = useLanguage();
  const { socialProof } = getDictionary(locale);
  const items = socialProof.items;

  return (
    <div className="marquee-wrapper relative overflow-hidden py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-white dark:from-[#0B0D12] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-white dark:from-[#0B0D12] to-transparent z-10"
      />

      <div className="flex w-max animate-catalis-marquee">
        <div className="flex gap-6 pr-6">
          {items.map((item) => (
            <ValidationCard key={`track-a-${item.id}`} item={item} />
          ))}
        </div>
        <div className="flex gap-6 pr-6" aria-hidden="true">
          {items.map((item) => (
            <ValidationCard key={`track-b-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
