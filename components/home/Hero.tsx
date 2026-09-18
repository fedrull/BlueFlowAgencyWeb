import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/shared/BookingButton";
import { DashboardVisual } from "./DashboardVisual";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n/locales";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero, dashboard } = dict.home;

  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-alt px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              {hero.badge}
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {hero.titleLead} <span className="text-primary">{hero.titleHighlight}</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.description}</p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <BookingButton locale={locale} location="hero" size="lg" icon>
                {dict.cta.strategyCall}
              </BookingButton>
              <Button href="#how-it-works" variant="secondary" size="lg">
                {hero.ctaSecondary}
              </Button>
            </div>

            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
              {dict.home.riskReducers.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <DashboardVisual dict={dashboard} />
        </div>
      </Container>
    </section>
  );
}
