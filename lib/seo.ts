import type { Metadata } from "next";
import type { Locale } from "./i18n/locales";
import { routes, type PageId } from "./i18n/routes";
import { siteConfig } from "./site-config";

/**
 * Builds consistent per-page metadata: title, description, canonical URL,
 * hreflang alternates between the English and Swedish version of the page,
 * and OpenGraph/Twitter tags.
 */
export function buildMetadata({
  locale,
  page,
  title,
  description,
  appendBrand = true,
}: {
  locale: Locale;
  page: PageId;
  title: string;
  description: string;
  appendBrand?: boolean;
}): Metadata {
  const fullTitle = appendBrand ? `${title} | ${siteConfig.name}` : title;
  const path = routes[page][locale];
  const url = `${siteConfig.siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteConfig.siteUrl}${routes[page].en}`,
        sv: `${siteConfig.siteUrl}${routes[page].sv}`,
        // Swedish is the default locale (served at the root), so x-default
        // should point search engines at the Swedish version of the page.
        "x-default": `${siteConfig.siteUrl}${routes[page].sv}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: locale === "sv" ? "sv_SE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
