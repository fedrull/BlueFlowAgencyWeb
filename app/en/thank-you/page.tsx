import type { Metadata } from "next";
import { ThankYouContent } from "@/components/shared/ThankYouContent";
import { getDictionary } from "@/lib/dictionaries";
import { siteConfig } from "@/lib/site-config";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = {
  title: `${dict.home.leadMagnet.thankYou.title} | ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

export default function ThankYouPageEn() {
  return (
    <ThankYouContent
      locale={locale}
      dict={dict.home.leadMagnet.thankYou}
      ctaLabel={dict.cta.strategyCall}
      riskReducers={dict.home.riskReducers}
    />
  );
}
