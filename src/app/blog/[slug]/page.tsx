import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BlogCard } from "@/src/components/BlogSection";
import { JoinCtaSection } from "@/src/components/JoinCtaSection";
import { JsonLd } from "@/src/components/JsonLd";
import { BLOG_POSTS, getBlogPostBySlug } from "@/src/data/blog-posts";
import { buildBlogPostingJsonLd, buildPageMetadata } from "@/src/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.seoKeywords,
    image: post.coverImage,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    2
  );

  return (
    <>
      <JsonLd data={buildBlogPostingJsonLd(post)} />

      <article className="pt-32 md:pt-40 pb-16 px-4 md:px-6">
        <div className="mx-auto max-w-[820px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all articles</span>
          </Link>

          <div className="mt-6 flex items-center gap-2.5 text-xs text-[#666666] dark:text-[#8A91A5]">
            <span className="font-semibold text-[#165DFF] dark:text-[#5B92FF]">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-[40px] sm:text-[54px] leading-[1.06] font-normal text-[#131313] dark:text-[#F4F5F8] [text-wrap:balance]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
                {post.author.name}
              </div>
              <div className="text-xs text-[#666666] dark:text-[#8A91A5]">
                {post.author.role}
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] aspect-[16/10] bg-[#F7F7F7] dark:bg-[#141720]">
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-12 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131313] dark:text-[#F4F5F8]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#3F3F46] dark:text-[#C5CAD8]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Related posts */}
        <div className="mx-auto mt-20 max-w-[1140px] pt-14 border-t border-black/8 dark:border-white/10">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#131313] dark:text-[#F4F5F8]">
            More from <em className="italic">Catalis</em>
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </article>

      <JoinCtaSection />
    </>
  );
}
