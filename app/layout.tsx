import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmailPopup } from "@/components/lead-magnet/EmailPopup";
import { siteConfig } from "@/lib/site-config";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, defaultLocale } from "@/lib/i18n/locales";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "BlueFlow Agency | Lead Generation for Local Businesses",
  description:
    "BlueFlow Agency helps local service businesses generate consistent, qualified leads through Google Ads, Meta Ads and high-converting landing pages.",
  // A plain string here (rather than the app/icon.tsx file-convention route)
  // renders a stable <link rel="icon" href="/favicon.ico"> with no
  // build-hash query string, so the URL Google/crawlers discover never
  // changes across deploys.
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const headerList = await headers();
  const rawLocale = headerList.get("x-locale") ?? defaultLocale;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17490254556"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17490254556');
          `}
        </Script>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          {locale === "sv" ? "Hoppa till innehållet" : "Skip to content"}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: siteConfig.name,
              url: siteConfig.siteUrl,
              description: dict.meta.home.description,
              email: siteConfig.email,
              areaServed: "Local service businesses",
              serviceType: [
                "Google Ads management",
                "Meta Ads management",
                "Landing page design",
                "Conversion tracking",
              ],
            }),
          }}
        />
        <Navbar locale={locale} dict={dict} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        <EmailPopup locale={locale} dict={dict.home.leadMagnet} />
      </body>
    </html>
  );
}
