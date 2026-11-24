import type { Metadata } from "next";
import { JsonLd } from "@/src/components/JsonLd";
import { HomePageView } from "@/src/components/PageViews";
import { SITE_CONFIG } from "@/src/data/site-content";
import {
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd()} />
      <HomePageView />
    </>
  );
}
