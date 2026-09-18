import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyBlueFlow } from "@/components/home/WhyBlueFlow";
import { Funnel } from "@/components/home/Funnel";
import { InlineLeadMagnet } from "@/components/home/InlineLeadMagnet";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/shared/CTASection";
import { PageViewTracker } from "@/components/shared/PageViewTracker";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "home",
  title: dict.meta.home.title,
  description: dict.meta.home.description,
  appendBrand: false,
});

export default function HomePageEn() {
  return (
    <>
      <PageViewTracker event="homepage_view" properties={{ locale }} />
      <Hero locale={locale} dict={dict} />
      <TrustBar items={dict.home.trustBar.items} />
      <ProblemSection dict={dict.home.problem} />
      <ServicesPreview locale={locale} dict={dict.home.servicesPreview} ctaLabel={dict.cta.strategyCall} />
      <HowItWorks locale={locale} dict={dict.home.howItWorks} ctaLabel={dict.cta.strategyCall} />
      <Funnel dict={dict.home.funnel} />
      <WhyBlueFlow dict={dict.home.whyBlueFlow} />
      <InlineLeadMagnet locale={locale} dict={dict.home.leadMagnet} />
      <FAQ dict={dict.home.faq} />
      <CTASection
        title={dict.home.finalCta.title}
        description={dict.home.finalCta.description}
        ctaLabel={dict.cta.strategyCall}
        locale={locale}
        location="final_cta"
        riskReducers={dict.home.riskReducers}
        variant="navy"
      />
    </>
  );
}
