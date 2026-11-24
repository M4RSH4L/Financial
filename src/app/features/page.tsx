import type { Metadata } from "next";
import { FeaturesPageView } from "@/src/components/PageViews";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Servicios y Metodología",
  description:
    "Cinco áreas de intervención en Revenue Growth, conversión comercial, retención/LTV, ecommerce omnicanal y expansión de mercados.",
  path: "/features",
});

export default function FeaturesPage() {
  return <FeaturesPageView />;
}
