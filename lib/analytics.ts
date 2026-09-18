/**
 * Minimal, vendor-agnostic event tracking.
 *
 * No analytics tool is installed on this site today (see the cookie
 * policy), so this dispatches a DOM CustomEvent that a future GTM
 * container (or any other listener) can pick up, and forwards to
 * `window.gtag` only if a provider ever defines it — both are no-ops
 * until then. This must never receive personally identifiable data
 * (e.g. an email address).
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

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
};

export function track(event: string, properties: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const payload = { path: window.location.pathname, ...properties };

  window.dispatchEvent(new CustomEvent("blueflow:track", { detail: { event, ...payload } }));
  (window as AnalyticsWindow).gtag?.("event", event, payload);
}
