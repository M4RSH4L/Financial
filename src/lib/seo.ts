import type { Metadata } from "next";
import { SITE_CONFIG, SERVICES_CONTENT } from "@/src/data/site-content";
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
    "@type": "Person",
    name: SITE_CONFIG.founderName,
    jobTitle: SITE_CONFIG.tagline,
    worksFor: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    description: SITE_CONFIG.defaultDescription,
    url: baseUrl,
    image: `${baseUrl}${SITE_CONFIG.portraitImage}`,
    knowsAbout: [
      "Revenue Growth",
      "Commercial Strategy",
      "Customer Acquisition",
      "Sales Conversion",
      "Customer Retention & LTV",
      "Omnichannel & Ecommerce",
      "Mercado Libre",
      "International Market Expansion",
    ],
  };
}

export function buildSoftwareApplicationJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`,
    url: baseUrl,
    description: SITE_CONFIG.defaultDescription,
    areaServed: "International",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Revenue Growth & Commercial Strategy Services",
      itemListElement: SERVICES_CONTENT.items.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
        },
      })),
    },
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
      "@type": "Person",
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
  };
}
