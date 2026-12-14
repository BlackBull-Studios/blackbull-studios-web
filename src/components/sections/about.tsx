import { getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { BullMark } from "@/components/brand/bull-mark";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionIds } from "@/config/navigation";

const principles = [
  "expertise",
  "product",
  "quality",
  "security",
  "scale",
  "collaboration",
  "global",
] as const;

export async function About() {
  const t = await getTranslations("About");

  return (
    <section
      id={sectionIds.about}
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-line py-28 sm:py-36"
    >
      <div className="container-page">
        <SectionHeader id="about-title" index="05" eyebrow={t("eyebrow")} title={t("title")} />

        <Reveal className="mt-14 lg:ml-[33.333%]">
          <p className="font-display text-2xl leading-snug font-normal tracking-tight text-text/90 sm:text-3xl lg:text-[2.1rem]">
            {t("manifesto")}
          </p>
        </Reveal>

        <div className="mt-20 sm:mt-24">
          <Reveal>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
              {t("principlesTitle")}
            </h3>
          </Reveal>
          <Stagger
            as="ul"
            className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {principles.map((key, index) => (
              <StaggerItem
                as="li"
                key={key}
                className={
                  index === 0
                    ? "group bg-bg p-7 transition-colors duration-300 hover:bg-surface sm:col-span-2 lg:row-span-2 lg:flex lg:flex-col lg:justify-end lg:p-10"
                    : index >= 5
                      ? "group bg-bg p-7 transition-colors duration-300 hover:bg-surface lg:col-span-2"
                      : "group bg-bg p-7 transition-colors duration-300 hover:bg-surface"
                }
              >
                {index === 0 && (
                  <BullMark
                    idPrefix="about-lead"
                    className="mb-auto hidden size-14 text-line-strong lg:block"
                  />
                )}
                <span
                  className={
                    index === 0
                      ? "font-mono text-xs text-accent-2 lg:mt-10"
                      : "font-mono text-xs text-accent-2"
                  }
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4
                  className={
                    index === 0
                      ? "mt-6 text-3xl font-semibold tracking-tight sm:text-4xl"
                      : "mt-6 text-xl font-semibold tracking-tight"
                  }
                >
                  {t(`principles.${key}.title`)}
                </h4>
                <p className="mt-3 leading-relaxed text-muted">
                  {t(`principles.${key}.description`)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
