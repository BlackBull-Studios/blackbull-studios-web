import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionIds } from "@/config/navigation";
import { serviceIds } from "@/config/services";
import { ServicesExplorer, type ServiceItem } from "./services-explorer";

export async function Services() {
  const t = await getTranslations("Services");
  const items: ServiceItem[] = serviceIds.map((id) => ({
    id,
    title: t(`items.${id}.title`),
    summary: t(`items.${id}.summary`),
    bullets: t.raw(`items.${id}.bullets`) as string[],
  }));

  return (
    <section
      id={sectionIds.services}
      aria-labelledby="services-title"
      className="relative scroll-mt-20 border-t border-line py-28 sm:py-36"
    >
      <div className="container-page">
        <SectionHeader
          id="services-title"
          index="01"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />
        <div className="mt-16 sm:mt-20">
          <ServicesExplorer
            items={items}
            listLabel={t("listLabel")}
            ctaLabel={t("cta")}
            ctaHref={`#${sectionIds.contact}`}
          />
        </div>
      </div>
    </section>
  );
}
