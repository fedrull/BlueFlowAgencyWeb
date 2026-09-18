"use client";

import { useEffect } from "react";
import { CalendarDays, Check, CheckCircle2, Mail } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { BookingButton } from "@/components/shared/BookingButton";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";

type ThankYouContentProps = {
  locale: Locale;
  dict: Dictionary["home"]["leadMagnet"]["thankYou"];
  ctaLabel: string;
  riskReducers: readonly string[];
};

export function ThankYouContent({ locale, dict, ctaLabel, riskReducers }: ThankYouContentProps) {
  useEffect(() => {
    track("lead_magnet_thank_you_view", { source: "lead_magnet", locale });
  }, [locale]);

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
      />

      <Container>
        <div className="relative mx-auto max-w-3xl">
          {/* Success */}
          <div className="text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-7" strokeWidth={2} aria-hidden="true" />
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{dict.title}</h1>

            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{dict.body}</p>
          </div>

          {/* Inbox notice */}
          <div className="mx-auto mt-8 flex max-w-xl items-start gap-4 rounded-xl border border-border bg-surface-alt p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm">
              <Mail className="size-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-sm font-semibold text-navy">{dict.inboxTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{dict.inboxBody}</p>
            </div>
          </div>

          {/* Booking card */}
          <div className="relative mt-8 overflow-hidden rounded-2xl bg-navy p-7 shadow-xl shadow-navy/10 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative">
              <div className="flex justify-center">
                <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-primary-light">
                  <CalendarDays className="size-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mx-auto mt-5 max-w-xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-light">
                  {dict.eyebrow}
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {dict.bookingTitle}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">{dict.bookingBody}</p>
              </div>

              <div className="mx-auto mt-7 flex max-w-sm justify-center">
                <BookingButton locale={locale} location="thank_you" size="lg" icon>
                  {ctaLabel}
                </BookingButton>
              </div>

              <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {riskReducers.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-xs text-white/60">
                    <span className="flex size-4 items-center justify-center rounded-full bg-white/10 text-primary-light">
                      <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
