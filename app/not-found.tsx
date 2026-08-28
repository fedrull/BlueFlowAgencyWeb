import type { Metadata } from "next";
import { headers } from "next/headers";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, defaultLocale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default async function NotFound() {
  const headerList = await headers();
  const rawLocale = headerList.get("x-locale") ?? defaultLocale;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <section className="flex min-h-[60vh] items-center bg-white py-24">
      <Container>
        <div className="mx-auto max-w-md text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">404</span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {dict.notFound.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{dict.notFound.description}</p>
          <div className="mt-8 flex justify-center">
            <Button href={pathFor("home", locale)} size="lg">
              {dict.notFound.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
