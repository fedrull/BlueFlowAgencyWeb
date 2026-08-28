"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { pathFor } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";
import { getStrategyCallHref, isExternalBookingUrl } from "@/lib/booking";
import { cn } from "@/lib/utils";

export function Navbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: dict.nav.home, href: pathFor("home", locale) },
    { label: dict.nav.services, href: pathFor("services", locale) },
    { label: dict.nav.about, href: pathFor("about", locale) },
    { label: dict.nav.contact, href: pathFor("contact", locale) },
  ];

  const ctaHref = getStrategyCallHref(locale);
  const ctaTarget = isExternalBookingUrl() ? "_blank" : undefined;
  const ctaRel = isExternalBookingUrl() ? "noopener noreferrer" : undefined;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-200",
        scrolled || mobileOpen
          ? "border-border bg-white/90 backdrop-blur-md"
          : "border-transparent bg-white/70 backdrop-blur-sm",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 py-3 sm:px-8 lg:px-10">
        <Link href={pathFor("home", locale)} className="flex items-center" aria-label={dict.nav.homeAria}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active = link.href === pathFor("home", locale) ? pathname === link.href : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-navy" : "text-muted hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
          <Button href={ctaHref} size="md" target={ctaTarget} rel={ctaRel}>
            {dict.cta.strategyCall}
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-navy"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-border bg-white px-6 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = link.href === pathFor("home", locale) ? pathname === link.href : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-3 text-base font-medium transition-colors",
                    active ? "bg-surface-alt text-navy" : "text-muted hover:bg-surface-alt hover:text-navy",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <Button
            href={ctaHref}
            size="md"
            className="mt-5 w-full"
            onClick={() => setMobileOpen(false)}
            target={ctaTarget}
            rel={ctaRel}
          >
            {dict.cta.strategyCall}
          </Button>
        </div>
      )}
    </header>
  );
}
