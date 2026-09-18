import Link from "next/link";
import { Search, Users, LayoutTemplate, BarChart3, Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingButton } from "@/components/shared/BookingButton";
import { pathFor } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = { "google-ads": Search, "meta-ads": Users, "landing-pages": LayoutTemplate, tracking: BarChart3 };

export function ServicesPreview({
  locale,
  dict,
  ctaLabel,
}: {
  locale: Locale;
  dict: Dictionary["home"]["servicesPreview"];
  ctaLabel: string;
}) {
  const servicesHref = pathFor("services", locale);

  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={dict.eyebrow}
          title={dict.title}
          description={dict.description}
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {dict.items.map((service) => {
            const Icon = icons[service.id];
            return (
              <div
                key={service.id}
                className="group h-full rounded-2xl border border-border bg-white p-8 transition-colors hover:border-primary/40"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.tagline}</p>

                <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-navy/75">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`${servicesHref}#${service.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                >
                  {dict.learnMore}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-base font-medium text-navy">{dict.conversionPrompt}</p>
          <BookingButton locale={locale} location="services" size="lg" icon>
            {ctaLabel}
          </BookingButton>
          <Link
            href={servicesHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary"
          >
            {dict.exploreCta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
