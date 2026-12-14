import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/animations/reveal";
import { sectionIds } from "@/config/navigation";
import { processSteps } from "@/config/process";
import { ProcessTimeline, type ProcessStepItem } from "./process-timeline";

export async function Process() {
  const t = await getTranslations("Process");
  const steps: ProcessStepItem[] = processSteps.map((id) => ({
    id,
    title: t(`steps.${id}.title`),
    description: t(`steps.${id}.description`),
  }));

  return (
    <section
      id={sectionIds.process}
      aria-labelledby="process-title"
      className="relative scroll-mt-20 border-t border-line bg-surface/30 py-28 sm:py-36"
    >
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <p className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              <span className="text-accent-2">04</span>
              <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
              {t("eyebrow")}
            </p>
            <h2 id="process-title" className="mt-10 text-headline font-semibold">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{t("intro")}</p>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ProcessTimeline steps={steps} />
        </div>
      </div>
    </section>
  );
}
