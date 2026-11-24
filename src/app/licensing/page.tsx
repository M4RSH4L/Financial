import type { Metadata } from "next";
import { LicensingPageView } from "@/src/components/PageViews";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Arquitectura de Contenido",
  description:
    "Estructura modular de datos, casos e indicadores verificables del sitio de Ronan Lavorato.",
  path: "/licensing",
});

export default function LicensingPage() {
  return <LicensingPageView />;
}
