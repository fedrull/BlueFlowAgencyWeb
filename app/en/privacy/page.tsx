import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "privacy",
  title: dict.meta.privacy.title,
  description: dict.meta.privacy.description,
});

export default function PrivacyPageEn() {
  return <LegalPage {...dict.legal.privacy} />;
}
