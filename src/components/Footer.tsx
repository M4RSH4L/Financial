"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/src/data/site-content";
import { getDictionary } from "@/src/data/translations";
import { validateEmailAddress } from "@/src/lib/validators";
import { CatalisLogo } from "./CatalisLogo";
import { useLanguage } from "./LanguageProvider";
import { RollingButton } from "./RollingButton";

export function Footer() {
  const { locale } = useLanguage();
  const { footer, contact } = getDictionary(locale);
  const [email, setEmail] = useState("");
  const [errorKey, setErrorKey] = useState<"required" | "invalid" | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateEmailAddress(email);
    if (validationError) {
      setErrorKey(email.trim().length === 0 ? "required" : "invalid");
      setSubscribed(false);
      return;
    }
    setErrorKey(null);
    setSubscribed(true);
    setEmail("");
  };

  const errorMessage =
    errorKey === "required"
      ? contact.form.errors.emailRequired
      : errorKey === "invalid"
        ? contact.form.errors.emailInvalid
        : null;

  return (
    <footer className="bg-white dark:bg-[#0B0D12] pt-16 md:pt-20 border-t border-black/6 dark:border-white/10 overflow-hidden transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Closing Brand Manifesto Strip */}
        <div className="pb-12 mb-12 border-b border-black/6 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.07] tracking-[-0.025em] font-normal text-[#131313] dark:text-[#F4F5F8] [text-wrap:balance]">
              {footer.manifesto.headlinePrefix}{" "}
              <em className="italic">{footer.manifesto.headlineItalic}</em>
            </h2>
            <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A7B8] max-w-xl">
              {footer.manifesto.body}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l border-black/10 dark:border-white/12 lg:pl-8 py-1">
            <div className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8]">
              {footer.manifesto.signature}
            </div>
            <p className="mt-1.5 font-display italic text-xl sm:text-2xl leading-snug text-[#165DFF] dark:text-[#5B92FF]">
              {footer.manifesto.tagline}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left brand + dispatch column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
              >
                <CatalisLogo size={26} />
                <span className="font-display text-2xl font-medium tracking-tight text-[#131313] dark:text-[#F4F5F8]">
                  {SITE_CONFIG.brandName}
                </span>
              </Link>
              <p className="mt-2 text-xs font-medium text-[#52525B] dark:text-[#A1A7B8]">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#131313] dark:text-[#F4F5F8] mb-3">
                {footer.newsletterTitle}
              </p>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label={footer.newsletterAria}
                className="max-w-md"
              >
                <div className="flex items-center rounded-full bg-[#F5F5F7] dark:bg-[#141720] p-1.5 border border-black/6 dark:border-white/10 focus-within:border-[#165DFF] transition-colors">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    {footer.emailLabel}
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorKey) setErrorKey(null);
                    }}
                    placeholder={footer.newsletterPlaceholder}
                    className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] focus:outline-none"
                  />
                  <RollingButton
                    type="submit"
                    label={footer.newsletterButton}
                    size="sm"
                  />
                </div>
                {errorMessage && (
                  <p role="alert" className="mt-2 text-xs text-red-600 dark:text-red-400 pl-3">
                    {errorMessage}
                  </p>
                )}
                {subscribed && (
                  <p
                    role="status"
                    className="mt-2 text-xs font-medium text-[#165DFF] dark:text-[#5B92FF] pl-3"
                  >
                    {footer.subscribedMessage}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right 3 navigation columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footer.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8] mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#52525B] dark:text-[#A1A7B8] hover:text-[#131313] dark:hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet copyright + executive positioning strip */}
        <div className="mt-14 pt-6 border-t border-black/6 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#71717A] dark:text-[#8A91A5]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}.{" "}
            {footer.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>{SITE_CONFIG.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>{SITE_CONFIG.scopeLabel}</span>
          </div>
        </div>
      </div>

      {/* Signature giant cropped editorial wordmark across footer base */}
      <div
        aria-hidden="true"
        className="mt-8 select-none overflow-hidden leading-[0.78] text-center"
      >
        <div className="font-display italic font-normal text-[13vw] sm:text-[12.5vw] lg:text-[168px] tracking-[-0.035em] text-[#131313] dark:text-[#F4F5F8] translate-y-[12%] whitespace-nowrap">
          {SITE_CONFIG.brandName}
        </div>
      </div>
    </footer>
  );
}
