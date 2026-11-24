import type { Metadata } from "next";
import { ContactPageView } from "@/src/components/PageViews";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Evaluación Estratégica",
  description:
    "Solicitá una evaluación estratégica de tu operación comercial para identificar oportunidades de crecimiento en facturación y rentabilidad.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolved = await searchParams;
  const plan = resolved.plan || "growth-direction";

  return <ContactPageView plan={plan} />;
}
