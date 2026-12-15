import { ArrowDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { sectionIds } from "@/config/navigation";
import { hotspots, type HotspotId } from "@/config/hotspots";
import { HeroVisual, type HotspotCopy } from "./hero-visual";

export async function Hero() {
  const t = await getTranslations("Hero");
  const capabilities = t.raw("capabilities") as string[];
  const hotspotCopy = Object.fromEntries(
    hotspots.map((h) => [
      h.id,
      { title: t(`hotspots.${h.id}.title`), hint: t(`hotspots.${h.id}.hint`) },
    ]),
  ) as Record<HotspotId, HotspotCopy>;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-10 sm:min-h-0 sm:pb-16 lg:min-h-[100svh] lg:pt-32 lg:pb-10"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[38rem] w-[38rem] rounded-full bg-accent/20 blur-[140px]"
      />

      <div className="container-page flex flex-1 flex-col justify-between gap-16">
        <div className="max-w-[min(100%,72rem)] lg:max-w-[64%]">
          <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.12em] text-muted uppercase sm:text-xs sm:tracking-[0.18em]">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent-2/70" />
              <span className="relative size-2 rounded-full bg-accent-2" />
            </span>
            {t("eyebrow")}
          </p>

          <h1 id="hero-title" className="mt-8 text-display font-semibold">
            <span className="block animate-rise">{t("titleLine1")}</span>
            <span className="block animate-rise" style={{ animationDelay: "80ms" }}>
              <span className="text-muted/70">{t("titleLine2")}</span>{" "}
              <span className="text-gradient">{t("titleAccent")}</span>
            </span>
          </h1>

          <div className="relative mx-auto mt-14 w-[min(86%,26rem)] sm:w-[min(70%,30rem)] lg:absolute lg:top-1/2 lg:right-[5%] lg:mt-0 lg:w-[min(36vw,34rem)] lg:-translate-y-[44%]">
            <HeroVisual label={t("hotspots.label")} hint={t("hint")} copy={hotspotCopy} />
          </div>
        </div>

        <div>
          <div className="max-w-2xl">
            <p
              className="max-w-xl animate-fade text-lg leading-relaxed text-muted sm:text-xl"
              style={{ animationDelay: "150ms" }}
            >
              {t("subtitle")}
            </p>
            <div
              className="mt-10 flex animate-fade flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "250ms" }}
            >
              <ButtonLink href={`#${sectionIds.contact}`} size="lg">
                {t("primaryCta")}
              </ButtonLink>
              <ButtonLink
                href={`#${sectionIds.services}`}
                variant="secondary"
                size="lg"
                icon={
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                }
              >
                {t("secondaryCta")}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="hidden items-end justify-between gap-8 border-t border-line/70 pt-6 sm:flex">
          <a
            href={`#${sectionIds.services}`}
            className="group hidden items-center gap-4 font-mono text-[0.7rem] tracking-[0.25em] text-muted uppercase transition-colors hover:text-text sm:flex"
          >
            <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-cue bg-accent-2" />
            </span>
            {t("scroll")}
          </a>
          <ul className="hidden flex-wrap gap-x-5 gap-y-2 font-mono text-xs tracking-wider text-muted uppercase sm:flex">
            {capabilities.map((item, index) => (
              <li key={item} className="flex items-center gap-5">
                {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-line-strong" />}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
