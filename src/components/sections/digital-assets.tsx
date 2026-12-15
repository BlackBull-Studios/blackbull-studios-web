import { ArrowDownRight, Banknote, Building, Building2, Landmark, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionIds } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { TokenizationDemo } from "./tokenization-demo";

const audience = [
  { id: "fintech", icon: Banknote },
  { id: "banks", icon: Landmark },
  { id: "insurers", icon: ShieldCheck },
  { id: "realEstate", icon: Building },
  { id: "rwa", icon: Building2 },
] as const;

const pillars = ["trust", "tokenization"] as const;

/**
 * Digital Trust & Immutable Infrastructure + Asset Tokenization & Digital Asset
 * Infrastructure, presented as one integrated offering for enterprise clients.
 */
export async function DigitalAssets() {
  const t = await getTranslations("DigitalAssets");

  return (
    <section
      id={sectionIds.digitalAssets}
      aria-labelledby="digital-assets-title"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-line py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-10%] -z-10 h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-[160px]"
      />
      <div className="container-page">
        <SectionHeader
          id="digital-assets-title"
          index="02"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <Reveal className="mt-16 sm:mt-20">
          <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
            {t("audienceLabel")}
          </p>
        </Reveal>
        <Stagger as="ul" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {audience.map(({ id, icon: Icon }) => (
            <StaggerItem
              as="li"
              key={id}
              className="rounded-2xl border border-line bg-bg p-5 transition-colors duration-300 hover:border-line-strong"
            >
              <Icon className="size-5 text-accent-2" aria-hidden="true" strokeWidth={1.5} />
              <p className="mt-4 font-display text-lg font-semibold">{t(`audience.${id}.title`)}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(`audience.${id}.text`)}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {pillars.map((id) => {
            const capabilities = t.raw(`pillars.${id}.capabilities`) as string[];
            return (
              <StaggerItem
                as="article"
                key={id}
                className="flex flex-col rounded-3xl border border-line bg-surface/50 p-7 sm:p-9"
              >
                <p className="font-mono text-xs tracking-wider text-accent-2 uppercase">
                  {t(`pillars.${id}.kicker`)}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {t(`pillars.${id}.title`)}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{t(`pillars.${id}.description`)}</p>
                <ul
                  className={cn(
                    "mt-8 grid gap-x-6 border-t border-line",
                    capabilities.length > 8 && "sm:grid-cols-2",
                  )}
                >
                  {capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-baseline gap-3 border-b border-line py-3 text-sm text-text"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 shrink-0 translate-y-[-2px] rounded-full bg-accent-2"
                      />
                      {capability}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-6">
          <TokenizationDemo />
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            {t("stackNote")}{" "}
            <a
              href={`#${sectionIds.technologies}`}
              className="inline-flex items-center gap-1 font-medium text-text underline-offset-4 hover:underline"
            >
              {t("stackLink")}
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </p>
          <ButtonLink href={`#${sectionIds.contact}`}>{t("cta")}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
