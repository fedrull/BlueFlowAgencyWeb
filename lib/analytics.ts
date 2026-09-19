/**
 * Minimal, vendor-agnostic event tracking.
 *
 * Dispatches a DOM CustomEvent that a future GTM container (or any other
 * listener) can pick up, and forwards to `window.gtag` — the Google Ads tag
 * loaded in app/layout.tsx (see types/gtag.d.ts for its type declaration).
 * This must never receive personally identifiable data (e.g. an email
 * address).
 */

export type CtaLocation =
  | "hero"
  | "navbar"
  | "mobile_nav"
  | "footer"
  | "services"
  | "how_it_works"
  | "final_cta"
  | "thank_you";

export function track(event: string, properties: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const payload = { path: window.location.pathname, ...properties };

  window.dispatchEvent(new CustomEvent("blueflow:track", { detail: { event, ...payload } }));
  window.gtag?.("event", event, payload);
}
