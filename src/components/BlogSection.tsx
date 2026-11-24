"use client";

import Link from "next/link";
import type { BlogPost } from "@/src/data/blog-posts";
import { getDictionary } from "@/src/data/translations";
import { useLanguage } from "./LanguageProvider";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function BlogCard({ post }: { post: BlogPost }) {
  const { locale } = useLanguage();
  const { blog } = getDictionary(locale);

  return (
    <article className="group flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-7 border border-black/5 dark:border-white/10 transition-all duration-300 hover:-translate-y-1">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 px-3 py-1 text-[11px] font-semibold text-[#165DFF] dark:text-[#8BB3FF]">
            {blog.categoryLabels[post.category]}
          </span>
          <span className="text-xs text-[#666666] dark:text-[#8A91A5]">
            {post.readTime}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`} className="block mt-4">
          <h3 className="font-display text-2xl sm:text-[27px] leading-[1.16] font-normal text-[#131313] dark:text-[#F4F5F8] group-hover:text-[#165DFF] dark:group-hover:text-[#5B92FF] transition-colors">
            {post.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
          {post.excerpt}
        </p>

        {post.verifiedMetricBadge && (
          <div className="mt-4 pt-3.5 border-t border-black/6 dark:border-white/8 text-xs font-medium text-[#131313] dark:text-[#E4E7EE]">
            {post.verifiedMetricBadge}
          </div>
        )}
      </div>

      <div className="mt-6">
        <RollingButton
          label={blog.readMoreLabel}
          href={`/blog/${post.slug}`}
          className="w-full"
        />
      </div>
    </article>
  );
}

export function BlogSection() {
  const { locale } = useLanguage();
  const { blog } = getDictionary(locale);

  return (
    <section aria-labelledby="blog-heading" className="py-16 md:py-24 px-4 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <SectionKicker label={blog.kicker} />
          <ScrollRevealHeading
            as="h2"
            segments={[
              { text: blog.headlinePrefix },
              { text: blog.headlineItalic, italic: true },
            ]}
            className="mt-5 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
            {blog.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {blog.posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
