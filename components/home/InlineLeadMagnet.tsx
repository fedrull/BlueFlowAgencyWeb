"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Mail, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLeadMagnetForm } from "@/components/lead-magnet/useLeadMagnetForm";
import { pathFor } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";

// Not part of the canonical routes map (see lib/i18n/routes.ts) — these are
// noindex conversion endpoints, not indexable/hreflang'd pages.
const THANK_YOU_PATH: Record<Locale, string> = {
  sv: "/tack",
  en: "/en/thank-you",
};

/**
 * Email-only lead magnet for visitors who are interested but not ready to
 * book a call. Shares its submit/validation logic with the popup via
 * useLeadMagnetForm, and posts to the same /api/lead-magnet contract.
 */
export function InlineLeadMagnet({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["home"]["leadMagnet"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasTrackedView = useRef(false);

  const { email, setEmail, honeypot, setHoneypot, status, errorMessage, clearError, handleSubmit } =
    useLeadMagnetForm("inline_homepage", {
      locale,
      errors: dict.errors,
      successRedirect: THANK_YOU_PATH[locale],
    });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTrackedView.current) {
          hasTrackedView.current = true;
          track("lead_magnet_view", { source: "inline_homepage", locale });
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [locale]);

  return (
    <section ref={sectionRef} className="bg-navy py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center sm:p-10">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-light">
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {dict.inline.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{dict.inline.title}</h2>
          <p className="mt-3 text-base font-medium text-white/80">{dict.inline.subtitle}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/55">{dict.inline.description}</p>

          <form noValidate onSubmit={handleSubmit} aria-busy={status === "submitting"} className="mx-auto mt-6 max-w-md">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="inline-lead-email" className="sr-only">
                {dict.emailPlaceholder}
              </label>
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/40"
                  aria-hidden="true"
                />
                <input
                  id="inline-lead-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={dict.emailPlaceholder}
                  value={email}
                  readOnly={status === "submitting"}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearError();
                  }}
                  aria-invalid={status === "error" ? true : undefined}
                  aria-describedby={status === "error" ? "inline-lead-error" : undefined}
                  className={cn(
                    "h-12 w-full rounded-lg border border-white/15 bg-white/5 pl-11 pr-4 text-sm text-white",
                    "placeholder:text-white/40 transition-[border-color,box-shadow]",
                    "focus:border-primary-light focus:outline-none focus:ring-2 focus:ring-primary/25",
                    status === "error" && "border-red-400",
                  )}
                />
              </div>

              {/* Honeypot field: hidden from sighted users and, via aria-hidden and
                  tabIndex, from assistive tech and keyboard navigation. Left empty
                  by real visitors; bots that auto-fill every input trip it. */}
              <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="inline-lead-company_website_confirm">Leave this field empty</label>
                <input
                  id="inline-lead-company_website_confirm"
                  name="company_website_confirm"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className={cn(
                  "inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg",
                  "bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-dark",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
                  "disabled:cursor-not-allowed disabled:opacity-60",
                )}
              >
                {status === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                {status === "submitting" ? dict.submitting : dict.submit}
              </button>
            </div>

            {status === "error" && (
              <p id="inline-lead-error" role="alert" className="mt-2 text-sm text-red-300">
                {errorMessage}
              </p>
            )}
          </form>

          <p className="mt-4 text-xs leading-relaxed text-white/40">
            {dict.microcopy}{" "}
            <Link href={pathFor("privacy", locale)} className="underline underline-offset-2 hover:text-white/70">
              {dict.privacyNote}
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
