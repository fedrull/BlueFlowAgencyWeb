import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyBlueFlow } from "@/components/home/WhyBlueFlow";
import { Funnel } from "@/components/home/Funnel";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/shared/CTASection";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { getStrategyCallHref } from "@/lib/booking";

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
      <Hero locale={locale} dict={dict} />
      <TrustBar items={dict.home.trustBar.items} />
      <ProblemSection dict={dict.home.problem} />
      <ServicesPreview locale={locale} dict={dict.home.servicesPreview} />
      <HowItWorks dict={dict.home.howItWorks} />
      <Funnel dict={dict.home.funnel} />
      <WhyBlueFlow dict={dict.home.whyBlueFlow} />
      <FAQ dict={dict.home.faq} />
      <CTASection
        title={dict.home.finalCta.title}
        description={dict.home.finalCta.description}
        ctaLabel={dict.cta.strategyCall}
        ctaHref={getStrategyCallHref(locale)}
        variant="navy"
      />
    </>
  );
}
