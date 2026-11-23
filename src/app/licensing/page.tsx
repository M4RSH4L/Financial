import type { Metadata } from "next";
import { RollingButton } from "@/src/components/RollingButton";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Licensing & Customization Guide",
  description:
    "Overview of asset licensing, Next.js SEO architecture, and centralized content files for customizing Catalis.",
  path: "/licensing",
});

export default function LicensingPage() {
  return (
    <section className="pt-32 md:pt-40 pb-24 px-4 md:px-6">
      <div className="mx-auto max-w-[820px]">
        <SectionKicker label="Documentation & Licensing" />
        <ScrollRevealHeading
          as="h1"
          immediate
          segments={[
            { text: "Content structure and" },
            { text: "licensing", italic: true },
          ]}
          className="mt-5 text-[44px] sm:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
        />
        <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
          All copy, navigation links, pricing tiers, testimonials, and blog
          articles are stored in typed TypeScript data modules so you can update
          brand messaging in one place without touching layout components.
        </p>

        <div className="mt-10 space-y-6">
          <div className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10">
            <h2 className="font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
              01. Site Copy &amp; Navigation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              Update brand name, hero copy, KPI metrics, pricing tiers, and
              footer links directly in{" "}
              <code className="font-mono text-xs bg-white dark:bg-[#1A1F2C] px-2 py-0.5 rounded border border-black/10 dark:border-white/15 text-[#131313] dark:text-[#E4E7EE]">
                src/data/site-content.ts
              </code>
              .
            </p>
          </div>

          <div className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10">
            <h2 className="font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
              02. Blog Articles &amp; Rich Snippets
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              Add or edit articles in{" "}
              <code className="font-mono text-xs bg-white dark:bg-[#1A1F2C] px-2 py-0.5 rounded border border-black/10 dark:border-white/15 text-[#131313] dark:text-[#E4E7EE]">
                src/data/blog-posts.ts
              </code>
              . Static routes, OpenGraph metadata, XML sitemap entries, and
              Schema.org BlogPosting JSON-LD update automatically.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-7 border border-black/5 dark:border-white/10">
            <h2 className="font-display text-2xl font-normal text-[#131313] dark:text-[#F4F5F8]">
              03. Visual Assets &amp; Typography
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              Display typography uses Google Fonts Cormorant Garamond paired
              with Plus Jakarta Sans, and local high-resolution photography is
              served from{" "}
              <code className="font-mono text-xs bg-white dark:bg-[#1A1F2C] px-2 py-0.5 rounded border border-black/10 dark:border-white/15 text-[#131313] dark:text-[#E4E7EE]">
                public/images/
              </code>
              .
            </p>
          </div>
        </div>

        <div className="mt-10">
          <RollingButton label="Back to Home" href="/" />
        </div>
      </div>
    </section>
  );
}
