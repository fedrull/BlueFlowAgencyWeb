"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { isExternalBookingUrl } from "@/lib/booking";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n/locales";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";

const labelClasses = "text-sm font-medium text-navy";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  budget: string;
  service: string;
  message: string;
  // Honeypot: real visitors never see or fill this in. Any bot that fills
  // every field it can find will trip it. Key name matches the API field
  // exactly so it round-trips through JSON without a translation layer.
  company_website_confirm: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  budget: "",
  service: "",
  message: "",
  company_website_confirm: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({
  dict,
  locale,
  riskReducers,
}: {
  dict: Dictionary["contact"]["form"];
  locale: Locale;
  riskReducers?: string[];
}) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // When no external scheduler is configured, this page IS the booking
  // flow (see lib/booking.ts) — so its view/submit map to booking_open and
  // booking_completed. Once a real scheduler is wired in, those events
  // should come from that tool instead, not from this general contact page.
  useEffect(() => {
    if (!isExternalBookingUrl()) {
      track("booking_open", { cta_location: "contact_page", locale });
    }
  }, [locale]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = dict.errors.name;
    if (!form.email.trim()) {
      nextErrors.email = dict.errors.email;
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = dict.errors.emailInvalid;
    }
    if (!form.message.trim()) nextErrors.message = dict.errors.message;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Prevent duplicate submissions while a request is already in flight.
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const body = await response.json().catch(() => null);

      if (!response.ok) {
        const code = body?.error as string | undefined;
        const message =
          code === "rate_limited" ? dict.errors.rateLimited : dict.errors.generic;
        throw new Error(message);
      }

      if (!isExternalBookingUrl()) {
        track("booking_completed", { cta_location: "contact_page", locale });
      }

      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : dict.errors.generic);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-surface-alt p-8 text-center sm:p-12">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-navy">{dict.successTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{dict.successBody}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            {dict.name} <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn("mt-2", inputClasses, errors.name && "border-red-400")}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            {dict.email} <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn("mt-2", inputClasses, errors.email && "border-red-400")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          {dict.message} <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder={dict.messagePlaceholder}
          className={cn("mt-2 resize-none", inputClasses, errors.message && "border-red-400")}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      <details className="group rounded-lg border border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-navy [&::-webkit-details-marker]:hidden">
          {dict.moreDetails}
          <ChevronDown className="size-4 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>

        <div className="space-y-6 border-t border-border p-4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className={labelClasses}>
                {dict.company}
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                value={form.company}
                onChange={(e) => updateField("company", e.target.value)}
                className={cn("mt-2", inputClasses)}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClasses}>
                {dict.phone}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className={cn("mt-2", inputClasses)}
              />
            </div>

            <div>
              <label htmlFor="website" className={labelClasses}>
                {dict.website}
              </label>
              <input
                id="website"
                name="website"
                type="text"
                placeholder="yourbusiness.com"
                autoComplete="url"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
                className={cn("mt-2", inputClasses)}
              />
            </div>

            <div>
              <label htmlFor="budget" className={labelClasses}>
                {dict.budget}
              </label>
              <select
                id="budget"
                name="budget"
                value={form.budget}
                onChange={(e) => updateField("budget", e.target.value)}
                className={cn("mt-2", inputClasses, "appearance-none bg-white")}
              >
                <option value="">{dict.budgetPlaceholder}</option>
                {dict.budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset>
            <legend className={labelClasses}>{dict.helpLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {dict.serviceOptions.map((option) => {
                const selected = form.service === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("service", selected ? "" : option)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      selected
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-white text-navy hover:border-primary/40",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </details>

      {/* Honeypot field: hidden from sighted users and, via aria-hidden and
          tabIndex, from assistive tech and keyboard navigation. Left empty
          by real visitors; bots that auto-fill every input trip it. */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website_confirm">Leave this field empty</label>
        <input
          id="company_website_confirm"
          name="company_website_confirm"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company_website_confirm}
          onChange={(e) => updateField("company_website_confirm", e.target.value)}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-500">
          {errorMessage}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {status === "submitting" ? dict.submitting : dict.submit}
        </button>

        {riskReducers && riskReducers.length > 0 && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
            {riskReducers.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="size-3.5 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
}
