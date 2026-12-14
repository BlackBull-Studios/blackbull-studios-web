import { getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionIds } from "@/config/navigation";
import { techGroups, technologies, type Technology } from "@/config/technologies";

function TechMark({ tech }: { tech: Technology }) {
  if (tech.path) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-current">
        <path d={tech.path} />
      </svg>
    );
  }
  return (
    <span aria-hidden="true" className="font-display text-base leading-7 font-bold tracking-tight">
      {tech.monogram}
    </span>
  );
}

export async function Technologies() {
  const t = await getTranslations("Technologies");
  const marquee = technologies.map((tech) => tech.name);

  return (
    <section
      id={sectionIds.technologies}
      aria-labelledby="technologies-title"
      className="relative scroll-mt-20 border-t border-line py-28 sm:py-36"
    >
      <div className="container-page">
        <SectionHeader
          id="technologies-title"
          index="03"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />
      </div>

      {/* Oversized outlined marquee — decorative */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden mask-fade-edges select-none sm:mt-20"
      >
        <div className="flex w-max animate-marquee gap-10 font-display text-6xl font-bold tracking-tight whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)] sm:text-8xl">
          {[...marquee, ...marquee].map((name, i) => (
            <span key={i} className="flex items-center gap-10">
              {name}
              <span className="size-3 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page mt-16 sm:mt-20">
        <div className="divide-y divide-line border-y border-line">
          {techGroups.map((group) => {
            const items = technologies.filter((tech) => tech.group === group);
            return (
              <div key={group} className="grid gap-6 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
                <Reveal className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                  <h3 className="font-display text-xl font-medium">{t(`groups.${group}`)}</h3>
                  <span className="font-mono text-xs text-muted">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </Reveal>
                <Stagger
                  as="ul"
                  stagger={0.05}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5"
                >
                  {items.map((tech) => (
                    <StaggerItem
                      as="li"
                      key={tech.name}
                      className="group flex min-h-32 flex-col justify-between gap-6 rounded-2xl border border-line bg-bg p-5 text-muted transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface hover:text-text"
                    >
                      <TechMark tech={tech} />
                      <span className="text-sm font-medium text-text">{tech.name}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-muted">{t("trademarks")}</p>
      </div>
    </section>
  );
}
