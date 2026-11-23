"use client";

import { TESTIMONIALS_CONTENT, type TestimonialItem } from "@/src/data/site-content";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="relative w-[330px] sm:w-[360px] shrink-0 rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] px-7 pt-14 pb-7 mt-10 border border-black/5 dark:border-white/10 transition-colors duration-200">
      {/* Overlapping top centered avatar */}
      <div className="absolute -top-9 left-1/2 -translate-x-1/2 w-[72px] h-[72px] rounded-full overflow-hidden border-4 border-white dark:border-[#0B0D12] shadow-sm bg-[#EAEAEA] dark:bg-[#1E2433]">
        <img
          src={item.avatar}
          alt={`${item.name}, ${item.role} at ${item.company}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Crisp geometric quote mark */}
      <div
        aria-hidden="true"
        className="font-display text-4xl leading-none text-[#131313] dark:text-[#F4F5F8] select-none"
      >
        &ldquo;
      </div>

      <p className="mt-2 text-[14.5px] leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8] min-h-[104px]">
        {item.quote}
      </p>

      <div className="mt-6 flex items-end justify-between gap-3 pt-4 border-t border-black/6 dark:border-white/10">
        <div>
          <div className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
            {item.name}
          </div>
          <div className="text-xs text-[#666666] dark:text-[#8A91A5]">
            {item.role} at {item.company}
          </div>
        </div>
        <span
          aria-hidden="true"
          className="font-display italic text-lg text-[#131313]/85 dark:text-[#F4F5F8]/85 whitespace-nowrap"
        >
          {item.name}
        </span>
      </div>
    </article>
  );
}

export function TestimonialsMarquee() {
  const items = TESTIMONIALS_CONTENT.items;

  return (
    <div className="marquee-wrapper relative overflow-hidden py-4">
      {/* Subtle left/right fade gradients */}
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
            <TestimonialCard key={`track-a-${item.id}`} item={item} />
          ))}
        </div>
        <div className="flex gap-6 pr-6" aria-hidden="true">
          {items.map((item) => (
            <TestimonialCard key={`track-b-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
