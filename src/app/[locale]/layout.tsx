import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { MotionProvider } from "@/components/animations/motion-provider";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { languageAlternates, localizedUrl, organizationJsonLd, serializeJsonLd } from "@/lib/seo";
import { seoTopics } from "@/config/seo-topics";
import { serviceIds } from "@/config/services";
import { pickMessages } from "@/lib/messages";
import "@/styles/globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: siteConfig.colors.background,
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
    applicationName: siteConfig.name,
    keywords: [...seoTopics],
    alternates: {
      canonical: localizedUrl(siteConfig.url, locale),
      languages: languageAlternates(siteConfig.url),
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: t("title"),
      description: t("description"),
      url: localizedUrl(siteConfig.url, locale),
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_AR"],
    },
    twitter: { card: "summary_large_image", title: t("title"), description: t("description") },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [messages, t, ts] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "Metadata" }),
    getTranslations({ locale, namespace: "Services" }),
  ]);

  const jsonLd = organizationJsonLd({
    baseUrl: siteConfig.url,
    locale: locale as Locale,
    name: siteConfig.name,
    description: t("description"),
    sameAs: siteConfig.socials.map((s) => s.url),
    knowsAbout: [...seoTopics],
    services: serviceIds.map((id) => ts(`items.${id}.title`)),
  });

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh overflow-x-clip bg-bg text-text antialiased">
        <NextIntlClientProvider
          locale={locale}
          messages={pickMessages(messages, ["Common", "Nav", "Contact", "TokenizationDemo"])}
        >
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </body>
    </html>
  );
}
