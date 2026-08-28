import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { pathFor } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";
import { siteConfig } from "@/lib/site-config";
import { getStrategyCallHref, isExternalBookingUrl } from "@/lib/booking";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: dict.nav.home, href: pathFor("home", locale) },
    { label: dict.nav.services, href: pathFor("services", locale) },
    { label: dict.nav.about, href: pathFor("about", locale) },
    { label: dict.nav.contact, href: pathFor("contact", locale) },
  ];

  const serviceLinks = dict.home.servicesPreview.items.map((item) => ({
    label: item.title,
    href: `${pathFor("services", locale)}#${item.id}`,
  }));

  const legalLinks = [
    { label: dict.footer.privacy, href: pathFor("privacy", locale) },
    { label: dict.footer.cookies, href: pathFor("cookies", locale) },
  ];

  const ctaHref = getStrategyCallHref(locale);
  const ctaTarget = isExternalBookingUrl() ? "_blank" : undefined;
  const ctaRel = isExternalBookingUrl() ? "noopener noreferrer" : undefined;

  return (
    <footer className="bg-navy text-white/70">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{dict.footer.blurb}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
            >
              <Mail className="size-4" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              {dict.footer.navigate}
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              {dict.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              {dict.footer.legalHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              {dict.footer.growHeading}
            </h3>
            <p className="mt-4 text-sm text-white/50">{dict.footer.growText}</p>
            <Button
              href={ctaHref}
              variant="outline"
              size="md"
              className="mt-5"
              target={ctaTarget}
              rel={ctaRel}
            >
              {dict.footer.growCta}
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. {dict.footer.rightsReserved}
          </p>
          <p>{dict.footer.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
