import type { Metadata } from "next";
import { BlogIndexPageView } from "@/src/components/PageViews";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Casos y Perspectiva Comercial",
  description:
    "Análisis ejecutivos sobre adquisición, conversión de equipos comerciales, retención/LTV, Mercado Libre y expansión de mercados.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return <BlogIndexPageView />;
}
