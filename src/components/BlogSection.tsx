import Link from "next/link";
import { BLOG_POSTS, type BlogPost } from "@/src/data/blog-posts";
import { BLOG_SECTION_CONTENT } from "@/src/data/site-content";
import { RollingButton } from "./RollingButton";
import { ScrollRevealHeading } from "./ScrollRevealHeading";
import { SectionKicker } from "./SectionKicker";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col justify-between rounded-[28px] bg-[#F7F7F7] dark:bg-[#141720] p-4 sm:p-5 border border-black/5 dark:border-white/10 transition-all duration-300 hover:-translate-y-1">
      <div>
        <Link
          href={`/blog/${post.slug}`}
          className="block overflow-hidden rounded-[20px] aspect-[4/3] bg-[#EAEAEF] dark:bg-[#1E2433]"
        >
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </Link>

        <div className="mt-5 px-2">
          <div className="flex items-center gap-2 text-xs text-[#666666] dark:text-[#8A91A5]">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <Link href={`/blog/${post.slug}`} className="block mt-2.5">
            <h3 className="font-display text-2xl sm:text-[26px] leading-[1.18] font-normal text-[#131313] dark:text-[#F4F5F8] group-hover:text-[#165DFF] dark:group-hover:text-[#5B92FF] transition-colors">
              {post.title}
            </h3>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A7B8] line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="mt-6 px-2 pb-1">
        <RollingButton
          label="Read more"
          href={`/blog/${post.slug}`}
          className="w-full"
        />
      </div>
    </article>
  );
}

export function BlogSection() {
  return (
    <section aria-labelledby="blog-heading" className="py-16 md:py-24 px-4 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <SectionKicker label={BLOG_SECTION_CONTENT.kicker} />
          <ScrollRevealHeading
            as="h2"
            segments={[
              { text: BLOG_SECTION_CONTENT.headlinePrefix },
              { text: BLOG_SECTION_CONTENT.headlineItalic, italic: true },
            ]}
            className="mt-5 text-[40px] sm:text-[52px] md:text-[56px] leading-[1.05] text-[#131313] dark:text-[#F4F5F8]"
          />
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A7B8] max-w-lg mx-auto">
            {BLOG_SECTION_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
