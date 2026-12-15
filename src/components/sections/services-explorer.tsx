"use client";

import { AnimatePresence, m } from "motion/react";
import {
  Blocks,
  BrainCircuit,
  Cloud,
  CodeXml,
  Fingerprint,
  Landmark,
  Plus,
  Rocket,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import type { ServiceId } from "@/config/services";
import { cn } from "@/lib/utils";

const icons: Record<ServiceId, LucideIcon> = {
  software: CodeXml,
  ai: BrainCircuit,
  fintech: Landmark,
  trust: Fingerprint,
  tokenization: Blocks,
  security: ShieldCheck,
  cloud: Cloud,
  teams: UsersRound,
  product: Rocket,
};

export interface ServiceItem {
  id: ServiceId;
  title: string;
  summary: string;
  bullets: string[];
}

interface ServicesExplorerProps {
  items: ServiceItem[];
  listLabel: string;
  ctaLabel: string;
  ctaHref: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

function ServiceDetail({
  item,
  index,
  ctaLabel,
  ctaHref,
}: {
  item: ServiceItem;
  index: number;
  ctaLabel: string;
  ctaHref: string;
}) {
  const Icon = icons[item.id];
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-7 sm:p-10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-2 font-display text-[11rem] leading-none font-bold text-transparent select-none [-webkit-text-stroke:1px_var(--color-line-strong)]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-line-strong bg-bg text-accent-2">
          <Icon className="size-6" aria-hidden="true" strokeWidth={1.5} />
        </span>
        <h3 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">{item.title}</h3>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{item.summary}</p>
        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
          {item.bullets.map((bullet, i) => (
            <li
              key={bullet}
              className="flex items-baseline gap-4 border-t border-line py-4 text-text"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {bullet}
            </li>
          ))}
        </ul>
        <ButtonLink href={ctaHref} variant="secondary" className="mt-10">
          {ctaLabel}
        </ButtonLink>
      </div>
    </div>
  );
}

/**
 * Editorial index of practice areas. Desktop: list + sticky detail panel.
 * Mobile: the same buttons expand their detail inline (disclosure pattern).
 */
export const SELECT_SERVICE_EVENT = "blackbull:select-service";

export function ServicesExplorer({ items, listLabel, ctaLabel, ctaHref }: ServicesExplorerProps) {
  const [activeId, setActiveId] = useState<ServiceId>(items[0]!.id);
  // Deep links (#service-ai) and the hero vertices select a practice.
  useEffect(() => {
    const select = (id: string | undefined) => {
      const target = items.find((item) => item.id === id);
      if (target) setActiveId(target.id);
    };
    const fromHash = () => select(window.location.hash.match(/^#service-(.+)$/)?.[1]);
    const fromEvent = (event: Event) => select((event as CustomEvent<string>).detail);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener(SELECT_SERVICE_EVENT, fromEvent);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener(SELECT_SERVICE_EVENT, fromEvent);
    };
  }, [items]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  );
  const active = items[activeIndex]!;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <ul aria-label={listLabel} className="lg:col-span-5">
        {items.map((item, index) => {
          const selected = item.id === activeId;
          return (
            <li key={item.id} className="border-b border-line first:border-t">
              <button
                id={`service-${item.id}`}
                type="button"
                aria-expanded={selected}
                aria-controls={`service-detail-${item.id} service-detail-desktop`}
                onClick={() => setActiveId(item.id)}
                onMouseEnter={() =>
                  window.matchMedia("(min-width: 1024px)").matches && setActiveId(item.id)
                }
                className={cn(
                  "group flex w-full scroll-mt-28 items-center gap-5 py-5 text-left transition-colors duration-300 sm:py-6",
                  selected ? "text-text" : "text-muted hover:text-text",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs transition-colors",
                    selected ? "text-accent-2" : "text-muted",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-full border transition-all duration-300",
                    selected
                      ? "rotate-45 border-accent bg-accent text-white"
                      : "border-line-strong group-hover:border-text/50",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>

              {/* Mobile / tablet inline detail */}
              <AnimatePresence initial={false}>
                {selected && (
                  <m.div
                    id={`service-detail-${item.id}`}
                    className="overflow-hidden lg:hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <div className="pb-8">
                      <ServiceDetail
                        item={item}
                        index={index}
                        ctaLabel={ctaLabel}
                        ctaHref={ctaHref}
                      />
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Desktop sticky detail */}
      <div id="service-detail-desktop" aria-live="polite" className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease }}
            >
              <ServiceDetail
                item={active}
                index={activeIndex}
                ctaLabel={ctaLabel}
                ctaHref={ctaHref}
              />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
