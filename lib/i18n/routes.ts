import type { Locale } from "./locales";

/**
 * Canonical pages and their path per locale. This is the single source of
 * truth used by:
 *  - the language switcher (find the equivalent page in the other locale)
 *  - metadata `alternates.languages` (hreflang)
 *  - the sitemap
 *
 * Swedish is the default locale and lives at the root (no prefix). English
 * lives under /en. Swedish paths are natural Swedish slugs, not
 * transliterations of the English ones (e.g. /en/services -> /tjanster,
 * not /services).
 */
export const routes = {
  home: { en: "/en", sv: "/" },
  services: { en: "/en/services", sv: "/tjanster" },
  about: { en: "/en/about", sv: "/om" },
  contact: { en: "/en/contact", sv: "/kontakt" },
  privacy: { en: "/en/privacy", sv: "/integritet" },
  cookies: { en: "/en/cookies", sv: "/cookies" },
} as const;

export type PageId = keyof typeof routes;

export function pathFor(page: PageId, locale: Locale): string {
  return routes[page][locale];
}

/**
 * Given the current pathname, find its canonical page id (locale-agnostic).
 * Returns undefined for unmapped paths (e.g. a 404).
 */
export function findPageId(pathname: string): PageId | undefined {
  const entry = (Object.entries(routes) as [PageId, { en: string; sv: string }][]).find(
    ([, paths]) => paths.en === pathname || paths.sv === pathname,
  );
  return entry?.[0];
}

/**
 * Given the current pathname and a target locale, return the equivalent
 * page in that locale. Falls back to the target locale's home page when
 * the current path has no known counterpart.
 */
export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const pageId = findPageId(pathname);
  if (pageId) return routes[pageId][targetLocale];
  return routes.home[targetLocale];
}

/**
 * Swedish is the default locale and lives at the root. Only paths that are
 * "/en" or start with "/en/" are English — everything else is Swedish.
 */
export function localeFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "sv";
}
