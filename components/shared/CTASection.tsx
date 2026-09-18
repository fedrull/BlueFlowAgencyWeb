import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BookingButton } from "@/components/shared/BookingButton";
import type { CtaLocation } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

type Variant = "navy" | "primary";

export function CTASection({
  eyebrow,
  title,
  description,
  ctaLabel,
  locale,
  location,
  note,
  riskReducers,
  variant = "navy",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel: string;
  locale: Locale;
  location: CtaLocation;
  note?: string;
  riskReducers?: string[];
  variant?: Variant;
}) {
  return (
    <section className={cn("py-20 sm:py-24", variant === "navy" ? "bg-navy" : "bg-primary")}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-light">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              variant === "navy" ? "text-white/60" : "text-white/85",
            )}
          >
            {description}
          </p>
          <div className="mt-9 flex justify-center">
            <BookingButton
              locale={locale}
              location={location}
              size="lg"
              icon
              variant={variant === "navy" ? "primary" : "secondary"}
            >
              {ctaLabel}
            </BookingButton>
          </div>
          {riskReducers && riskReducers.length > 0 && (
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/50">
              {riskReducers.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary-light" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {note && (
            <p
              className={cn(
                "mt-4 text-sm",
                variant === "navy" ? "text-white/40" : "text-white/70",
              )}
            >
              {note}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
