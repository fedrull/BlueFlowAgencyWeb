import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { routes, type PageId } from "@/lib/i18n/routes";

const pages: PageId[] = ["home", "services", "about", "contact", "privacy", "cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pages.flatMap((page) => {
    const entry = routes[page];
    const languages = {
      en: `${siteConfig.siteUrl}${entry.en}`,
      sv: `${siteConfig.siteUrl}${entry.sv}`,
    };

    return (["en", "sv"] as const).map((locale) => ({
      url: `${siteConfig.siteUrl}${entry[locale]}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : page === "privacy" || page === "cookies" ? 0.3 : 0.8,
      alternates: { languages },
    }));
  });
}
