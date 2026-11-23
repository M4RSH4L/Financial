"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FOOTER_CONTENT, SITE_CONFIG } from "@/src/data/site-content";
import { validateEmailAddress } from "@/src/lib/validators";
import { CatalisLogo } from "./CatalisLogo";
import { RollingButton } from "./RollingButton";

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateEmailAddress(email);
    if (validationError) {
      setError(validationError);
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-white dark:bg-[#0B0D12] pt-16 md:pt-20 border-t border-black/6 dark:border-white/10 overflow-hidden transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left brand + newsletter column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
            >
              <CatalisLogo size={26} />
              <span className="font-display text-2xl font-medium tracking-tight text-[#131313] dark:text-[#F4F5F8]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <div>
              <p className="text-sm font-medium text-[#131313] dark:text-[#F4F5F8] mb-3">
                {FOOTER_CONTENT.newsletterTitle}
              </p>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Newsletter subscription"
                className="max-w-md"
              >
                <div className="flex items-center rounded-full bg-[#F5F5F7] dark:bg-[#141720] p-1.5 border border-black/6 dark:border-white/10 focus-within:border-[#165DFF] transition-colors">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={FOOTER_CONTENT.newsletterPlaceholder}
                    className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] focus:outline-none"
                  />
                  <RollingButton
                    type="submit"
                    label={FOOTER_CONTENT.newsletterButton}
                    size="sm"
                  />
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs text-red-600 dark:text-red-400 pl-3">
                    {error}
                  </p>
                )}
                {subscribed && (
                  <p
                    role="status"
                    className="mt-2 text-xs font-medium text-[#165DFF] dark:text-[#5B92FF] pl-3"
                  >
                    Subscribed! Thank you for joining the Catalis dispatch.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right 3 navigation columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_CONTENT.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold text-[#131313] dark:text-[#F4F5F8] mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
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

        {/* Quiet copyright + contact strip */}
        <div className="mt-14 pt-6 border-t border-black/6 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#71717A] dark:text-[#8A91A5]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName} All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>{SITE_CONFIG.contactEmail}</span>
            <span aria-hidden="true">·</span>
            <span>{SITE_CONFIG.officeLocation}</span>
          </div>
        </div>
      </div>

      {/* Signature giant cropped editorial wordmark across footer base */}
      <div
        aria-hidden="true"
        className="mt-8 select-none overflow-hidden leading-[0.76] text-center"
      >
        <div className="font-display italic font-normal text-[25vw] sm:text-[23vw] lg:text-[280px] tracking-[-0.04em] text-[#131313] dark:text-[#F4F5F8] translate-y-[12%]">
          {SITE_CONFIG.brandName}
        </div>
      </div>
    </footer>
  );
}
