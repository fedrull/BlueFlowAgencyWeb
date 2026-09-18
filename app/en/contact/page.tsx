import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfoPanel } from "@/components/contact/ContactInfoPanel";
import { getDictionary } from "@/lib/dictionaries";
import { buildMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = buildMetadata({
  locale,
  page: "contact",
  title: dict.meta.contact.title,
  description: dict.meta.contact.description,
});

export default function ContactPageEn() {
  return (
    <>
      <PageHeader {...dict.contact.pageHeader} />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm dict={dict.contact.form} locale={locale} riskReducers={dict.home.riskReducers} />
            </div>
            <div className="lg:col-span-5">
              <ContactInfoPanel dict={dict.contact.info} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
