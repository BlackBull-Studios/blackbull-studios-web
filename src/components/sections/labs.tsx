import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { labProjects, type LabProject } from "@/config/labs";
import { sectionIds } from "@/config/navigation";
import { cn } from "@/lib/utils";
import strongSoulMark from "@/assets/brand/strongsoul-mark.png";
import nidoDesktop from "@/assets/labs/nido-home-desktop.webp";
import nidoMobile from "@/assets/labs/nido-home-mobile.webp";

/** Real captures of Nido's home page: desktop in a browser frame, mobile overlapping it. */
async function NidoVisual() {
  const t = await getTranslations("Labs");
  return (
    <figure className="relative pb-6 sm:pr-10">
      <div className="overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="truncate rounded-md bg-surface px-3 py-1 font-mono text-[0.68rem] text-muted">
            nido-app.duckdns.org
          </span>
        </div>
        <Image
          src={nidoDesktop}
          alt={t("items.nido.previewDesktopAlt")}
          sizes="(min-width: 1024px) 640px, 100vw"
          placeholder="blur"
          className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <div className="absolute right-0 bottom-0 hidden w-[22%] overflow-hidden rounded-[1.1rem] border-4 border-surface bg-bg shadow-2xl ring-1 ring-line-strong transition-transform duration-500 group-hover:-translate-y-1 sm:block">
        <Image
          src={nidoMobile}
          alt={t("items.nido.previewMobileAlt")}
          sizes="160px"
          placeholder="blur"
          className="h-auto w-full"
        />
      </div>
    </figure>
  );
}

/** Decorative commit graph (Open Source Lab). */
function OpenSourceVisual() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 90" className="h-24 w-full">
      <path d="M10 45 H310" stroke="#3F3F46" strokeWidth="2" />
      <path
        d="M70 45 C 95 45, 95 18, 120 18 H 200 C 225 18, 225 45, 250 45"
        fill="none"
        stroke="#7C3AFF"
        strokeWidth="2"
      />
      <path
        d="M140 45 C 160 45, 160 72, 180 72 H 230 C 250 72, 250 45, 270 45"
        fill="none"
        stroke="#B794FF"
        strokeWidth="2"
      />
      {[10, 70, 140, 250, 270, 310].map((x) => (
        <circle
          key={`m${x}`}
          cx={x}
          cy="45"
          r="5"
          fill="#09090B"
          stroke="#F4F4F5"
          strokeWidth="2"
        />
      ))}
      {[120, 160, 200].map((x) => (
        <circle key={`a${x}`} cx={x} cy="18" r="4.5" fill="#7C3AFF" />
      ))}
      {[180, 230].map((x) => (
        <circle key={`b${x}`} cx={x} cy="72" r="4.5" fill="#B794FF" />
      ))}
    </svg>
  );
}

/** Decorative hash-chained journal (BlackBull Ledger). */
function LedgerVisual() {
  const blocks = ["a3f9", "7c1e", "e04b", "52d8"];
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-2 overflow-hidden rounded-2xl border border-line bg-bg p-5"
    >
      {blocks.map((hash, i) => (
        <div key={hash} className="flex flex-1 items-center gap-2">
          <div
            className={cn(
              "flex-1 rounded-lg border px-2.5 py-2 font-mono text-[0.65rem] leading-tight",
              i === blocks.length - 1 ? "border-accent/70 bg-accent/10" : "border-line-strong",
            )}
          >
            <span className="block text-muted">#{String(i + 1).padStart(3, "0")}</span>
            <span className="block text-text">0x{hash}…</span>
          </div>
          {i < blocks.length - 1 && <span className="h-px w-3 shrink-0 bg-accent-2/70" />}
        </div>
      ))}
    </div>
  );
}

/** StrongSoul: helmet mark over an excerpt of a sample report (not customer data). */
async function StrongSoulVisual() {
  const t = await getTranslations("Labs");
  const preview = t.raw("items.strongsoul.preview") as string[];
  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl border border-line bg-bg">
      <div className="relative flex items-center justify-center border-b border-line px-6 py-8">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <Image
          src={strongSoulMark}
          alt={t("items.strongsoul.logoAlt")}
          width={112}
          sizes="112px"
          className="relative h-auto transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>
      <ul aria-hidden="true" className="space-y-2.5 p-5 font-mono text-[0.74rem] leading-relaxed">
        {preview.map((line, i) => {
          const [head, ...rest] = line.split(/\s{2,}/);
          return (
            <li key={line} className="flex gap-3">
              <span className={cn("shrink-0", i === 0 ? "text-accent-2" : "text-accent-soft")}>
                {head}
              </span>
              <span className="text-muted">{rest.join(" ")}</span>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="grid grid-cols-[3fr_5fr_8fr_14fr] gap-1 px-5 pb-5">
        <span className="h-1.5 rounded-full bg-red-400/80" />
        <span className="h-1.5 rounded-full bg-amber-300/80" />
        <span className="h-1.5 rounded-full bg-accent-soft/80" />
        <span className="h-1.5 rounded-full bg-line-strong" />
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-xs text-muted">
        {t("items.strongsoul.previewLabel")}
      </figcaption>
    </figure>
  );
}

interface StrongSoulModule {
  name: string;
  status: string;
  detail: string;
  linkLabel?: string;
}

/** The two StrongSoul products, each with its real stage. */
async function StrongSoulModules({ url }: { url: string }) {
  const t = await getTranslations("Labs");
  const tc = await getTranslations("Common");
  const locale = await getLocale();
  const modules = t.raw("items.strongsoul.modules") as StrongSoulModule[];
  return (
    <ul className="mt-6 grid gap-3">
      {modules.map((mod) => (
        <li key={mod.name} className="rounded-2xl border border-line bg-bg p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="font-medium text-text">{mod.name}</p>
            <p className="font-mono text-[0.68rem] tracking-wider text-accent-soft uppercase">
              {mod.status}
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{mod.detail}</p>
          {mod.linkLabel && (
            <a
              href={`${url}/${locale}#codereviewer`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-text underline-offset-4 hover:underline"
            >
              {mod.linkLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">({tc("externalLink")})</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

async function LabCard({ project, className }: { project: LabProject; className?: string }) {
  const t = await getTranslations("Labs");
  const tc = await getTranslations("Common");
  const key = project.id;
  const tags = t.raw(`items.${key}.tags`) as string[];
  const name = t(`items.${key}.name`);
  const provisional = project.status !== "live";

  return (
    <StaggerItem
      as="article"
      className={cn(
        "group relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-line bg-surface/50 p-7 transition-colors duration-500 hover:border-line-strong sm:p-9",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge status={project.status} label={t(`status.${project.status}`)} />
        <span className="font-mono text-xs tracking-wider text-muted uppercase">
          {t(`items.${key}.kicker`)}
        </span>
      </div>

      {key === "nido" && <NidoVisual />}

      {key === "strongsoul" && <StrongSoulVisual />}

      {key === "openSource" && <OpenSourceVisual />}

      {key === "ledger" && <LedgerVisual />}

      {key === "assets" && (
        <div className="rounded-2xl border border-line bg-bg p-5">
          <p className="font-mono text-[0.7rem] tracking-wider text-muted uppercase">
            {t("items.assets.capabilitiesLabel")}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-text">
            {(t.raw("items.assets.capabilities") as string[]).map((capability) => (
              <li key={capability} className="flex items-baseline gap-2">
                <span
                  aria-hidden="true"
                  className="size-1 shrink-0 translate-y-[-2px] rounded-full bg-accent-2"
                />
                {capability}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto">
        <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{name}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">{t(`items.${key}.description`)}</p>
        {key === "strongsoul" && project.url && <StrongSoulModules url={project.url} />}
        {provisional && (
          <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-muted/80 uppercase">
            * {t("provisional")}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text underline-offset-4 hover:underline"
            >
              {t("visit", { name })}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">({tc("externalLink")})</span>
            </a>
          )}
        </div>
      </div>
    </StaggerItem>
  );
}

const layout: Record<LabProject["id"], string> = {
  nido: "lg:col-span-7",
  strongsoul: "lg:col-span-5 lg:row-span-2",
  openSource: "lg:col-span-7",
  ledger: "lg:col-span-6",
  assets: "lg:col-span-6",
};

/** How BlackBull Assets and BlackBull Ledger fit together (conceptual). */
async function LedgerAssetsIntegration() {
  const t = await getTranslations("Labs");
  const flow = t.raw("integration.flow") as string[];
  return (
    <Reveal className="mt-5">
      <article className="grid gap-10 rounded-3xl border border-line bg-surface/50 p-7 sm:p-9 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <StatusBadge status="research" label={t("integration.eyebrow")} />
          <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("integration.title")}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{t("integration.description")}</p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {flow.map((step, i) => (
            <li key={step} className="relative rounded-2xl border border-line bg-bg p-5">
              <span className="font-mono text-xs text-accent-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-text">{step}</p>
            </li>
          ))}
        </ol>
      </article>
    </Reveal>
  );
}

export async function Labs() {
  const t = await getTranslations("Labs");
  return (
    <section
      id={sectionIds.labs}
      aria-labelledby="labs-title"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-line py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-accent-2/10 blur-[140px]"
      />
      <div className="container-page">
        <SectionHeader
          id="labs-title"
          index="03"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />
        <Stagger className="mt-16 grid gap-4 sm:mt-20 lg:grid-cols-12 lg:gap-5">
          {labProjects.map((project) => (
            <LabCard key={project.id} project={project} className={layout[project.id]} />
          ))}
        </Stagger>
        <LedgerAssetsIntegration />
      </div>
    </section>
  );
}
