"use client";

import type { ReactNode } from "react";
import { Button, type Variant, type Size } from "@/components/ui/Button";
import { getStrategyCallHref, isExternalBookingUrl } from "@/lib/booking";
import { track, type CtaLocation } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/locales";

type BookingButtonProps = {
  locale: Locale;
  location: CtaLocation;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

/**
 * The single entry point for every "book a call" CTA on the site. Centralizes
 * where the button links (external scheduler vs. the /contact fallback) and
 * fires consistent booking_cta_click / booking_open tracking, so individual
 * sections don't each re-implement the href/target/rel + tracking boilerplate.
 */
export function BookingButton({ locale, location, onClick, ...buttonProps }: BookingButtonProps) {
  const href = getStrategyCallHref(locale);
  const external = isExternalBookingUrl();

  function handleClick() {
    track("booking_cta_click", {
      cta_location: location,
      locale,
      destination: external ? "external_booking" : "contact_page",
    });

    // There's no external tool to instrument yet, so an external booking
    // link counts as "opened" the moment it's clicked (it leaves this site
    // immediately). Once a real scheduler is wired in, fire this from its
    // own load/ready event instead.
    if (external) {
      track("booking_open", { cta_location: location, locale });
    }

    onClick?.();
  }

  return (
    <Button
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      {...buttonProps}
    />
  );
}
