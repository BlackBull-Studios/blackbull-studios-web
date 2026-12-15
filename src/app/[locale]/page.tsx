import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { DigitalAssets } from "@/components/sections/digital-assets";
import { Hero } from "@/components/sections/hero";
import { Labs } from "@/components/sections/labs";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Technologies } from "@/components/sections/technologies";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <DigitalAssets />
        <Labs />
        <Technologies />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
