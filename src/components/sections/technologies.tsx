import { getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionIds } from "@/config/navigation";
import { stack, stackByTier, stackTiers, type StackItem, type StackTier } from "@/config/stack";
import { cn } from "@/lib/utils";

const tierStyle: Record<StackTier, { dot: string; chip: string }> = {
  core: { dot: "bg-accent-2", chip: "border-line-strong bg-surface text-text" },
  integration: { dot: "bg-accent", chip: "border-line-strong bg-bg text-text" },
  research: {
    dot: "border border-accent-2 bg-transparent",
    chip: "border-dashed border-line-strong bg-bg text-muted",
  },
};

function Chip({ item, tier, note }: { item: StackItem; tier: StackTier; note?: string }) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 hover:border-text/40",
        tierStyle[tier].chip,
      )}
    >
      {item.path && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0 fill-current">
          <path d={item.path} />
        </svg>
      )}
      {item.name}
      {note && <span className="text-xs text-muted">({note})</span>}
    </li>
  );
}

export async function Technologies() {
  const t = await getTranslations("Technologies");
  const marquee = stack.filter((item) => item.tier === "core" && item.path).map((i) => i.name);

  return (
    <section
      id={sectionIds.technologies}
      aria-labelledby="technologies-title"
      className="relative scroll-mt-20 border-t border-line py-28 sm:py-36"
    >
      <div className="container-page">
        <SectionHeader
          id="technologies-title"
          index="04"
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
        <Stagger as="ul" className="grid gap-3 sm:grid-cols-3" aria-label={t("eyebrow")}>
          {stackTiers.map((tier) => (
            <StaggerItem as="li" key={tier} className="rounded-2xl border border-line bg-bg p-5">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold">
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 rounded-full", tierStyle[tier].dot)}
                />
                {t(`tiers.${tier}.title`)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`tiers.${tier}.description`)}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {stackTiers.map((tier) => {
            const groups = stackByTier(tier);
            const count = groups.reduce((sum, g) => sum + g.items.length, 0);
            return (
              <div
                key={tier}
                data-tier={tier}
                className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                <Reveal className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                  <h3 className="flex items-center gap-2.5 font-display text-2xl font-medium">
                    <span
                      aria-hidden="true"
                      className={cn("size-2.5 rounded-full", tierStyle[tier].dot)}
                    />
                    {t(`tiers.${tier}.title`)}
                  </h3>
                  <span className="font-mono text-xs text-muted">{t("count", { count })}</span>
                </Reveal>
                <div className="grid gap-8 sm:grid-cols-2 lg:col-span-9">
                  {groups.map(({ domain, items }) => (
                    <Reveal key={domain}>
                      <h4 className="font-mono text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                        {t(`domains.${domain}`)}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {items.map((item) => (
                          <Chip
                            key={item.name}
                            item={item}
                            tier={tier}
                            note={item.note ? t(`notes.${item.note}`) : undefined}
                          />
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">{t("trademarks")}</p>
      </div>
    </section>
  );
}
