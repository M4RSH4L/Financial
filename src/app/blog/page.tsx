import type { Metadata } from "next";
import { BlogCatalogClient } from "@/src/components/BlogCatalogClient";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { BLOG_POSTS } from "@/src/data/blog-posts";
import { BLOG_SECTION_CONTENT } from "@/src/data/site-content";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Articles",
  description:
    "Read guides on business budgeting, liquidity reserves, and scalable financial operations from the Catalis team.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionKicker label={BLOG_SECTION_CONTENT.kicker} />
            <ScrollRevealHeading
              as="h1"
              immediate
              segments={[
                { text: "Discover the latest" },
                { text: "articles", italic: true },
              ]}
              className="mt-5 text-[46px] sm:text-[60px] md:text-[68px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
              {BLOG_SECTION_CONTENT.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <BlogCatalogClient posts={BLOG_POSTS} />
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}
