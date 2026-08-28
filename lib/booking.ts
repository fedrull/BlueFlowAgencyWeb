import type { Locale } from "./i18n/locales";
import { pathFor } from "./i18n/routes";

/**
 * Central place to control where "Book a Free Strategy Call" buttons go.
 *
 * - If NEXT_PUBLIC_BOOKING_URL is set (e.g. a Calendly/Cal.com link), every
 *   strategy-call CTA on the site links straight to it.
 * - If it's not set, those CTAs fall back to the contact page so the site
 *   is fully functional before a booking tool is chosen.
 *
 * See README.md for how to configure this.
 */
export function getStrategyCallHref(locale: Locale): string {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  if (bookingUrl && bookingUrl.trim().length > 0) {
    return bookingUrl.trim();
  }
  return pathFor("contact", locale);
}

export function isExternalBookingUrl(): boolean {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  return Boolean(bookingUrl && bookingUrl.trim().length > 0);
}
