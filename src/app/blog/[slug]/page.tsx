import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/src/components/JsonLd";
import { BlogPostPageView } from "@/src/components/PageViews";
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

  return (
    <>
      <JsonLd data={buildBlogPostingJsonLd(post)} />
      <BlogPostPageView slug={post.slug} />
    </>
  );
}
