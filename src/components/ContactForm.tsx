"use client";

import { Check, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getDictionary } from "@/src/data/translations";
import { validateContactForm } from "@/src/lib/validators";
import { useLanguage } from "./LanguageProvider";
import { RollingButton } from "./RollingButton";

interface ContactFormProps {
  initialPlan?: string;
}

export function ContactForm({ initialPlan }: ContactFormProps) {
  const { locale } = useLanguage();
  const { form } = getDictionary(locale).contact;

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [monthlyRevenue, setMonthlyRevenue] = useState("");
  const [primaryChallenge, setPrimaryChallenge] = useState("");
  const [channels, setChannels] = useState<string[]>(
    initialPlan === "ecommerce" ? ["ecommerce", "mercadolibre"] : []
  );
  const [message, setMessage] = useState("");
  const [errorKeys, setErrorKeys] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleChannel = (value: string) => {
    setChannels((prev) => {
      const next = prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value];
      if (next.length > 0 && errorKeys.channels) {
        setErrorKeys((errs) => ({ ...errs, channels: false }));
      }
      return next;
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm({
      name,
      role,
      email,
      company,
      website,
      industry,
      monthlyRevenue,
      primaryChallenge,
      channels,
      message,
    });

    if (!result.valid) {
      setErrorKeys({
        name: Boolean(result.errors.name),
        role: Boolean(result.errors.role),
        emailEmpty: Boolean(result.errors.email) && email.trim().length === 0,
        emailInvalid: Boolean(result.errors.email) && email.trim().length > 0,
        company: Boolean(result.errors.company),
        industry: Boolean(result.errors.industry),
        monthlyRevenue: Boolean(result.errors.monthlyRevenue),
        primaryChallenge: Boolean(result.errors.primaryChallenge),
        channels: Boolean(result.errors.channels),
        message: Boolean(result.errors.message),
      });
      return;
    }

    setErrorKeys({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-8 sm:p-10 border border-black/8 dark:border-white/10 text-center"
      >
        <div className="mx-auto inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 text-[#165DFF] dark:text-[#5B92FF]">
          <CheckCircle2 size={24} aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-3xl font-normal text-[#131313] dark:text-[#F4F5F8]">
          {form.receivedTitle}
        </h3>
        <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A7B8] max-w-md mx-auto">
          {form.receivedPrefix}{" "}
          <span className="font-semibold text-[#131313] dark:text-[#F4F5F8]">
            {name}
          </span>
          {form.receivedMiddle}{" "}
          <span className="font-semibold text-[#131313] dark:text-[#F4F5F8]">
            {email}
          </span>{" "}
          {form.receivedSuffix}
        </p>
        <div className="mt-6">
          <RollingButton
            label={form.sendAnother}
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setRole("");
              setEmail("");
              setCompany("");
              setWebsite("");
              setIndustry("");
              setMonthlyRevenue("");
              setPrimaryChallenge("");
              setChannels([]);
              setMessage("");
            }}
          />
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-2.5 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-8 border border-black/6 dark:border-white/10 space-y-4 text-left"
    >
      {/* Row 1: Nombre + Cargo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.fullName}
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorKeys.name) setErrorKeys((p) => ({ ...p, name: false }));
            }}
            placeholder={form.fullNamePlaceholder}
            className={inputClass}
          />
          {errorKeys.name && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.nameRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-role"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.role}
          </label>
          <input
            id="contact-role"
            type="text"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              if (errorKeys.role) setErrorKeys((p) => ({ ...p, role: false }));
            }}
            placeholder={form.rolePlaceholder}
            className={inputClass}
          />
          {errorKeys.role && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.roleRequired}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Empresa + Email corporativo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.company}
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errorKeys.company) {
                setErrorKeys((p) => ({ ...p, company: false }));
              }
            }}
            placeholder={form.companyPlaceholder}
            className={inputClass}
          />
          {errorKeys.company && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.companyRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.workEmail}
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorKeys.emailEmpty || errorKeys.emailInvalid) {
                setErrorKeys((p) => ({
                  ...p,
                  emailEmpty: false,
                  emailInvalid: false,
                }));
              }
            }}
            placeholder={form.workEmailPlaceholder}
            className={inputClass}
          />
          {(errorKeys.emailEmpty || errorKeys.emailInvalid) && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errorKeys.emailEmpty
                ? form.errors.emailRequired
                : form.errors.emailInvalid}
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Sitio web + Industria */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-website"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.website}
          </label>
          <input
            id="contact-website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder={form.websitePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-industry"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.industry}
          </label>
          <select
            id="contact-industry"
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value);
              if (errorKeys.industry) {
                setErrorKeys((p) => ({ ...p, industry: false }));
              }
            }}
            className={inputClass}
          >
            <option value="">{form.industryPlaceholder}</option>
            {form.industryOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errorKeys.industry && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.industryRequired}
            </p>
          )}
        </div>
      </div>

      {/* Row 4: Facturación mensual aproximada + Principal desafío del negocio */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-revenue"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.monthlyRevenue}
          </label>
          <select
            id="contact-revenue"
            value={monthlyRevenue}
            onChange={(e) => {
              setMonthlyRevenue(e.target.value);
              if (errorKeys.monthlyRevenue) {
                setErrorKeys((p) => ({ ...p, monthlyRevenue: false }));
              }
            }}
            className={inputClass}
          >
            <option value="">{form.monthlyRevenuePlaceholder}</option>
            {form.revenueOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errorKeys.monthlyRevenue && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.revenueRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-primary-challenge"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
          >
            {form.primaryChallenge}
          </label>
          <select
            id="contact-primary-challenge"
            value={primaryChallenge}
            onChange={(e) => {
              setPrimaryChallenge(e.target.value);
              if (errorKeys.primaryChallenge) {
                setErrorKeys((p) => ({ ...p, primaryChallenge: false }));
              }
            }}
            className={inputClass}
          >
            <option value="">{form.primaryChallengePlaceholder}</option>
            {form.primaryChallengeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errorKeys.primaryChallenge && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {form.errors.primaryChallengeRequired}
            </p>
          )}
        </div>
      </div>

      {/* Row 5: Canales de venta actuales */}
      <div>
        <span className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2">
          {form.channels}
        </span>
        <div className="flex flex-wrap gap-2">
          {form.channelOptions.map((opt) => {
            const active = channels.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => toggleChannel(opt.value)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer border ${
                  active
                    ? "bg-[#131313] text-white border-[#131313] dark:bg-[#165DFF] dark:text-white dark:border-[#165DFF]"
                    : "bg-white dark:bg-[#1A1F2C] text-[#52525B] dark:text-[#C5CAD8] border-black/10 dark:border-white/12 hover:border-[#165DFF]"
                }`}
              >
                {active && <Check size={12} strokeWidth={2.5} aria-hidden="true" />}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
        {errorKeys.channels && (
          <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {form.errors.channelsRequired}
          </p>
        )}
      </div>

      {/* Row 6: Principal desafío comercial */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-1.5"
        >
          {form.challenge}
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errorKeys.message) {
              setErrorKeys((p) => ({ ...p, message: false }));
            }
          }}
          placeholder={form.challengePlaceholder}
          className={`${inputClass} resize-y`}
        />
        {errorKeys.message && (
          <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
            {form.errors.messageShort}
          </p>
        )}
      </div>

      <RollingButton type="submit" label={form.submitLabel} className="w-full" />
    </form>
  );
}
