import type { Metadata } from "next";
import { JsonLd } from "@/src/components/JsonLd";
import { PricingPageView } from "@/src/components/PageViews";
import { PRICING_FAQS } from "@/src/data/site-content";
import {
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Modelos de Intervención",
  description:
    "Formatos ejecutivos de auditoría comercial, dirección de Revenue Growth y expansión de mercados para empresas en operación (USD 100K+).",
  path: "/pricing",
});

export default function PricingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd()} />
      <JsonLd data={faqJsonLd} />
      <PricingPageView />
    </>
  );
}
