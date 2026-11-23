import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/src/components/ContactForm";
import { ScrollRevealHeading } from "@/src/components/ScrollRevealHeading";
import { SectionKicker } from "@/src/components/SectionKicker";
import { SITE_CONFIG } from "@/src/data/site-content";
import { buildPageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Schedule a personalized walkthrough of Catalis or speak with our team about Starter, Growth, and Scale plans.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolved = await searchParams;
  const plan =
    resolved.plan === "starter" ||
    resolved.plan === "growth" ||
    resolved.plan === "scale"
      ? resolved.plan
      : "growth";

  return (
    <section className="pt-32 md:pt-40 pb-24 px-4 md:px-6">
      <div className="mx-auto max-w-[1140px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionKicker label="Get in touch" />
            <ScrollRevealHeading
              as="h1"
              immediate
              segments={[
                { text: "Let's build your" },
                { text: "financial", italic: true },
                { text: "command center" },
              ]}
              className="mt-5 text-[44px] sm:text-[56px] leading-[1.06] text-[#131313] dark:text-[#F4F5F8]"
            />
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A7B8]">
              Share your team structure and reporting goals. Our product
              specialists respond within one business day.
            </p>

            <div className="mt-8 space-y-4 pt-8 border-t border-black/8 dark:border-white/10">
              <div className="flex items-center gap-3 text-sm text-[#3F3F46] dark:text-[#C5CAD8]">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF]">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.contactEmail}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#3F3F46] dark:text-[#C5CAD8]">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF]">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <span className="tabular-nums">{SITE_CONFIG.contactPhone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#3F3F46] dark:text-[#C5CAD8]">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF]">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.officeLocation}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialPlan={plan} />
          </div>
        </div>
      </div>
    </section>
  );
}
