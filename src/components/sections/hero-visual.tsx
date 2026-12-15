"use client";

import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import mark from "@/assets/brand/mark.png";
import { hotspots, type HotspotId } from "@/config/hotspots";
import { cn } from "@/lib/utils";
import { SELECT_SERVICE_EVENT } from "./services-explorer";

export interface HotspotCopy {
  title: string;
  hint: string;
}

interface HeroVisualProps {
  label: string;
  hint: string;
  copy: Record<HotspotId, HotspotCopy>;
}

const ticks = Array.from({ length: 72 }, (_, i) => {
  const angle = (i / 72) * Math.PI * 2;
  const inner = i % 6 === 0 ? 282 : 290;
  return {
    x1: 320 + Math.cos(angle) * inner,
    y1: 320 + Math.sin(angle) * inner,
    x2: 320 + Math.cos(angle) * 298,
    y2: 320 + Math.sin(angle) * 298,
    major: i % 6 === 0,
  };
});

/** Edges between vertices, drawn as a faint constellation over the isotype. */
const edges: Array<[HotspotId, HotspotId]> = [
  ["software", "ai"],
  ["software", "labs"],
  ["cloud", "fintech"],
  ["cloud", "labs"],
  ["labs", "security"],
  ["ai", "contact"],
  ["fintech", "security"],
  ["security", "contact"],
];
const byId = Object.fromEntries(hotspots.map((h) => [h.id, h])) as Record<
  HotspotId,
  (typeof hotspots)[number]
>;

const cardPosition = {
  left: "right-full top-1/2 mr-4 -translate-y-1/2 origin-right",
  right: "left-full top-1/2 ml-4 -translate-y-1/2 origin-left",
  top: "bottom-full left-1/2 mb-4 -translate-x-1/2 origin-bottom",
  bottom: "top-full left-1/2 mt-4 -translate-x-1/2 origin-top",
} as const;

export function HeroVisual({ label, hint, copy }: HeroVisualProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<HotspotId | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.6 });
  const rotateY = useTransform(sx, (v) => v * 10);
  const rotateX = useTransform(sy, (v) => v * -8);
  const ringX = useTransform(sx, (v) => v * -12);
  const ringY = useTransform(sy, (v) => v * -12);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);

  return (
    <figure className="relative" aria-label={label}>
      {/* Instrument rings behind the mark */}
      <m.svg
        aria-hidden="true"
        viewBox="0 0 640 640"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[135%] -translate-x-1/2 -translate-y-1/2"
        style={{ x: ringX, y: ringY }}
      >
        <defs>
          <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#7C3AFF" stopOpacity="0.28" />
            <stop offset="0.55" stopColor="#7C3AFF" stopOpacity="0.05" />
            <stop offset="1" stopColor="#7C3AFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="320" r="300" fill="url(#hero-glow)" />
        <g className="origin-center animate-spin-slow [transform-box:view-box]">
          {ticks.map((tick, i) => (
            <line
              key={i}
              {...tick}
              stroke={tick.major ? "#52525B" : "#3F3F46"}
              strokeWidth={tick.major ? 1.5 : 1}
            />
          ))}
          <circle cx="320" cy="20" r="4" fill="#B794FF" />
        </g>
        <circle cx="320" cy="320" r="250" fill="none" stroke="#27272A" strokeDasharray="2 8" />
        <line x1="20" y1="320" x2="620" y2="320" stroke="#1F1F23" />
        <line x1="320" y1="20" x2="320" y2="620" stroke="#1F1F23" />
      </m.svg>

      <m.div
        className="relative [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
      >
        <Image
          src={mark}
          alt=""
          priority
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="h-auto w-full animate-fade select-none"
          style={{ animationDuration: "1.2s" }}
        />

        {/* Constellation edges between interactive vertices */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {edges.map(([a, b]) => {
            const lit = active === a || active === b;
            return (
              <line
                key={`${a}-${b}`}
                x1={byId[a].x}
                y1={byId[a].y}
                x2={byId[b].x}
                y2={byId[b].y}
                vectorEffect="non-scaling-stroke"
                stroke={lit ? "#B794FF" : "#FFFFFF"}
                strokeOpacity={lit ? 0.9 : 0.12}
                strokeWidth={lit ? 1.5 : 1}
                strokeDasharray={lit ? undefined : "3 5"}
                className="transition-[stroke,stroke-opacity] duration-300"
              />
            );
          })}
        </svg>

        <ul className="absolute inset-0">
          {hotspots.map((spot) => {
            const text = copy[spot.id];
            const isActive = active === spot.id;
            return (
              <li
                key={spot.id}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2",
                  isActive ? "z-20" : "z-10",
                )}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <a
                  href={spot.href}
                  aria-label={`${text.title} — ${text.hint}`}
                  onClick={(event) => {
                    const target = document.getElementById(spot.href.slice(1));
                    if (!target) return;
                    event.preventDefault();
                    // Not via the URL hash: Next.js' router intercepts history changes and
                    // resets the scroll. The services explorer listens for this event.
                    if (spot.href.startsWith("#service-")) {
                      window.dispatchEvent(
                        new CustomEvent(SELECT_SERVICE_EVENT, { detail: spot.href.slice(9) }),
                      );
                    }
                    // Wait for Motion to measure the accordion (it restores the scroll
                    // position it measured from) before scrolling.
                    window.setTimeout(() => {
                      target.scrollIntoView({
                        behavior: reduce ? "auto" : "smooth",
                        block: "start",
                      });
                    }, 80);
                  }}
                  onMouseEnter={() => setActive(spot.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(spot.id)}
                  onBlur={() => setActive(null)}
                  className="group relative flex size-11 items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-2 rounded-full border transition-transform duration-300",
                      spot.accent ? "border-accent-2/70" : "border-white/40",
                      isActive ? "scale-125" : "animate-ping-soft",
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative size-2.5 rounded-full shadow-[0_0_14px_rgba(183,148,255,0.9)] transition-transform duration-300",
                      spot.accent ? "bg-accent-2" : "bg-white",
                      isActive && "scale-150",
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute hidden w-56 rounded-2xl border border-line-strong bg-surface/95 p-4 text-left shadow-2xl backdrop-blur transition-[opacity,transform,visibility] duration-300 lg:block",
                      cardPosition[spot.side],
                      isActive ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
                    )}
                  >
                    <span className="flex items-center justify-between gap-3 font-display text-base font-semibold text-text">
                      {text.title}
                      <ArrowUpRight className="size-4 shrink-0 text-accent-2" />
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{text.hint}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </m.div>

      <figcaption className="mt-6 text-center font-mono text-[0.7rem] tracking-[0.25em] text-muted uppercase">
        {hint}
      </figcaption>
    </figure>
  );
}
