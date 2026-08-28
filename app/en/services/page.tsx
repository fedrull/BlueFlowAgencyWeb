import type { Metadata } from "next";
import { Search, Users, LayoutTemplate, BarChart3 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CTASection } from "@/components/shared/CTASection";
import { GoogleAdsIntentVisual } from "@/components/services/GoogleAdsIntentVisual";
import { MetaAdsVisual } from "@/components/services/MetaAdsVisual";
import { LandingPageVisual } from "@/components/services/LandingPageVisual";
import { TrackingVisual } from "@/components/services/TrackingVisual";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { getStrategyCallHref } from "@/lib/booking";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "services",
  title: dict.meta.services.title,
  description: dict.meta.services.description,
});

export default function ServicesPageEn() {
  const { services } = dict;

  return (
    <>
      <PageHeader {...services.pageHeader} />

      <ServiceDetail
        id="google-ads"
        icon={Search}
        eyebrow={services.google.eyebrow}
        title={services.google.title}
        paragraphs={services.google.paragraphs}
        bullets={services.google.bullets}
        visual={<GoogleAdsIntentVisual dict={services.visuals.google} />}
        bordered={false}
      />

      <ServiceDetail
        id="meta-ads"
        icon={Users}
        eyebrow={services.meta.eyebrow}
        title={services.meta.title}
        paragraphs={services.meta.paragraphs}
        bullets={services.meta.bullets}
        visual={<MetaAdsVisual dict={services.visuals.meta} />}
        reverse
      />

      <ServiceDetail
        id="landing-pages"
        icon={LayoutTemplate}
        eyebrow={services.landing.eyebrow}
        title={services.landing.title}
        paragraphs={services.landing.paragraphs}
        bullets={services.landing.bullets}
        visual={<LandingPageVisual dict={services.visuals.landing} />}
      />

      <ServiceDetail
        id="tracking"
        icon={BarChart3}
        eyebrow={services.tracking.eyebrow}
        title={services.tracking.title}
        paragraphs={services.tracking.paragraphs}
        bullets={services.tracking.bullets}
        visual={<TrackingVisual dict={services.visuals.tracking} />}
        reverse
      />

      <CTASection
        title={services.bottomCta.title}
        description={services.bottomCta.description}
        ctaLabel={dict.cta.strategyCall}
        ctaHref={getStrategyCallHref(locale)}
        variant="navy"
      />
    </>
  );
}
