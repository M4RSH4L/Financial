import type { Metadata } from "next";
import { SITE_CONFIG, PRICING_CONTENT } from "@/src/data/site-content";
import type { BlogPost } from "@/src/data/blog-posts";

export function getBaseUrl(): string {
  const envUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL;
  if (envUrl && envUrl.startsWith("http")) {
    return envUrl.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
  publishedTime,
}: BuildPageMetadataInput): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const ogImage = image || SITE_CONFIG.ogImage;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : [...SITE_CONFIG.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: baseUrl,
    email: SITE_CONFIG.contactEmail,
    telephone: SITE_CONFIG.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.officeLocation,
      addressCountry: "US",
    },
  };
}

export function buildSoftwareApplicationJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_CONFIG.brandName,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    url: baseUrl,
    description: SITE_CONFIG.defaultDescription,
    offers: PRICING_CONTENT.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.monthlyPrice.toFixed(2),
      priceCurrency: "USD",
      url: `${baseUrl}/pricing`,
    })),
  };
}

export function buildBlogPostingJsonLd(post: BlogPost) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${baseUrl}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
  };
}
