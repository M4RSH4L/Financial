import type { Metadata } from "next";
import { AboutPageView } from "@/src/components/PageViews";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sobre Ronan Lavorato",
  description:
    "Trayectoria en Dirección Comercial, Revenue Growth, adquisición, conversión, retención, omnicanalidad y expansión en +15 mercados.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageView />;
}
