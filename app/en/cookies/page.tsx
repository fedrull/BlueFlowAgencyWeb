import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "cookies",
  title: dict.meta.cookies.title,
  description: dict.meta.cookies.description,
});

export default function CookiesPageEn() {
  return <LegalPage {...dict.legal.cookies} />;
}
