import type { Metadata } from "next";
import { User } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/ui/Container";
import { ValuesGrid } from "@/components/about/ValuesGrid";
import { CTASection } from "@/components/shared/CTASection";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { getStrategyCallHref } from "@/lib/booking";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "about",
  title: dict.meta.about.title,
  description: dict.meta.about.description,
});

export default function AboutPageEn() {
  const { about } = dict;

  return (
    <>
      <PageHeader {...about.pageHeader} />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              {about.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={i === 0 ? "text-base leading-relaxed text-muted" : "mt-5 text-base leading-relaxed text-muted"}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy p-8 sm:p-10">
                <div className="flex size-14 items-center justify-center rounded-full border border-dashed border-white/20 bg-white/5 text-white/40">
                  <User className="size-6" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs text-white/40">{about.founder.photoLabel}</p>
                <p className="mt-5 text-xl font-medium leading-snug text-white">{about.founder.heading}</p>
                <div className="mt-4 space-y-3">
                  {about.founder.paragraphs.map((paragraph, i) => (
                    <p key={i} className="text-sm leading-relaxed text-white/60">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/40">{about.founder.caption}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ValuesGrid dict={about.values} />

      <CTASection
        title={about.bottomCta.title}
        description={about.bottomCta.description}
        ctaLabel={dict.cta.strategyCall}
        ctaHref={getStrategyCallHref(locale)}
        variant="navy"
      />
    </>
  );
}
