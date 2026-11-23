"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { validateContactForm } from "@/src/lib/validators";
import { RollingButton } from "./RollingButton";

interface ContactFormProps {
  initialPlan?: string;
}

export function ContactForm({ initialPlan = "growth" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [plan, setPlan] = useState(initialPlan);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm({
      name,
      email,
      company,
      plan,
      message,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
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
          Inquiry received
        </h3>
        <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A7B8] max-w-md mx-auto">
          Thank you,{" "}
          <span className="font-semibold text-[#131313] dark:text-[#F4F5F8]">
            {name}
          </span>
          . Our solutions team will follow up at{" "}
          <span className="font-semibold text-[#131313] dark:text-[#F4F5F8]">
            {email}
          </span>{" "}
          within one business day.
        </p>
        <div className="mt-6">
          <RollingButton
            label="Send another inquiry"
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setCompany("");
              setMessage("");
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#F7F7F7] dark:bg-[#141720] p-6 sm:p-8 border border-black/6 dark:border-white/10 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2"
          >
            Full name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="Elena Rostova"
            className="w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-3 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none"
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2"
          >
            Work email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
            }}
            placeholder="elena@company.com"
            className="w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-3 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2"
          >
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Northwind Labs"
            className="w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-3 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-plan"
            className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2"
          >
            Interested plan
          </label>
          <select
            id="contact-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-3 text-sm text-[#131313] dark:text-[#F4F5F8] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none"
          >
            <option value="starter">Starter Plan ($50/mo)</option>
            <option value="growth">Growth Plan ($90/mo)</option>
            <option value="scale">Scale Plan ($150/mo)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#131313] dark:text-[#F4F5F8] mb-2"
        >
          How can we help? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
          }}
          placeholder="Tell us about your team size, reporting cadence, or onboarding goals..."
          className="w-full rounded-2xl bg-white dark:bg-[#1A1F2C] px-4 py-3 text-sm text-[#131313] dark:text-[#F4F5F8] placeholder:text-[#71717A] dark:placeholder:text-[#8A91A5] border border-black/10 dark:border-white/12 focus:border-[#165DFF] focus:outline-none resize-y"
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <RollingButton type="submit" label="Send Request" className="w-full" />
    </form>
  );
}
