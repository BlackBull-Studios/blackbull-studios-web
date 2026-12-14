import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/animations/reveal";
import { sectionIds } from "@/config/navigation";
import { ContactForm } from "./contact-form";

export async function Contact() {
  const t = await getTranslations("Contact");
  const next = t.raw("next") as string[];

  return (
    <section
      id={sectionIds.contact}
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-line py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]"
      />
      <div className="container-page">
        <Reveal>
          <p className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
            <span className="text-accent-2">06</span>
            <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
            {t("eyebrow")}
          </p>
          <h2
            id="contact-title"
            className="mt-10 max-w-5xl text-[clamp(2.75rem,1.4rem+5.4vw,7rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
          >
            {t("title")}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">{t("intro")}</p>
            <h3 className="mt-12 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              {t("nextTitle")}
            </h3>
            <ol className="mt-6 space-y-5">
              {next.map((step, index) => (
                <li key={step} className="flex gap-4 border-t border-line pt-5">
                  <span className="font-mono text-xs text-accent-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-text/90">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
