"use client";

import { m, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

export interface ProcessStepItem {
  id: string;
  title: string;
  description: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Vertical process line that fills as the user scrolls through the steps. */
export function ProcessTimeline({ steps }: { steps: ProcessStepItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.1875rem] w-px bg-line" />
      <m.span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 bottom-2 left-[1.1875rem] w-px origin-top bg-gradient-to-b from-accent to-accent-2"
        style={{ scaleY: progress }}
      />
      {steps.map((step, index) => (
        <m.li
          key={step.id}
          className="relative grid grid-cols-[2.5rem_1fr] gap-6 pb-14 last:pb-0 sm:gap-10"
          initial="idle"
          whileInView="active"
          viewport={{ once: true, margin: "0px 0px -45% 0px" }}
        >
          <m.span
            aria-hidden="true"
            className="relative z-10 flex size-10 items-center justify-center rounded-full border bg-bg font-mono text-xs"
            variants={{
              idle: { borderColor: "#3F3F46", color: "#A1A1AA", scale: 0.9 },
              active: {
                borderColor: "#635BFF",
                color: "#F4F4F5",
                scale: 1,
                transition: { duration: 0.5, ease },
              },
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </m.span>
          <m.div
            variants={{
              idle: { x: 12, filter: "blur(4px)" },
              active: { x: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
            }}
          >
            <h3 className="pt-1 text-2xl font-semibold tracking-tight sm:text-4xl">{step.title}</h3>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{step.description}</p>
          </m.div>
        </m.li>
      ))}
    </ol>
  );
}
