"use client";

import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { bullGeometry as g } from "@/components/brand/bull-geometry";

const SCALE = 7;
const OFFSET = 320 - 32 * SCALE; // centres the 64-unit mark in a 640 canvas

/** Vertices of the mark, used for construction nodes and guide lines. */
const nodes: Array<[number, number]> = [
  [3, 3],
  [61, 3],
  [17, 20],
  [47, 20],
  [16, 30],
  [48, 30],
  [21, 46],
  [43, 46],
  [32, 59],
].map(([x, y]) => [OFFSET + x * SCALE, OFFSET + y * SCALE] as [number, number]);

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

const labels = [
  { text: "api.gateway", x: 70, y: 560 },
  { text: "ledger.v2", x: 488, y: 150 },
  { text: "agent://ops", x: 40, y: 300 },
  { text: "k8s/prod", x: 500, y: 500 },
];

const strokePaths = [g.hornLeft, g.hornRight, g.faceLeft, g.faceRight];

export function HeroVisual({ label }: { label: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.6 });

  const ringX = useTransform(sx, (v) => v * -10);
  const ringY = useTransform(sy, (v) => v * -10);
  const bullX = useTransform(sx, (v) => v * 18);
  const bullY = useTransform(sy, (v) => v * 18);
  const labelX = useTransform(sx, (v) => v * 30);
  const labelY = useTransform(sy, (v) => v * 30);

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
    <svg
      viewBox="0 0 640 640"
      role="img"
      aria-label={label}
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="hero-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#635BFF" />
          <stop offset="1" stopColor="#00D4AA" />
        </linearGradient>
        <linearGradient id="hero-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27272A" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0" stopColor="#635BFF" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#635BFF" stopOpacity="0.06" />
          <stop offset="1" stopColor="#635BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="320" cy="320" r="300" fill="url(#hero-glow)" />

      {/* Rotating instrument rings */}
      <m.g style={{ x: ringX, y: ringY }}>
        <g className="origin-center animate-spin-slow [transform-box:view-box]">
          {ticks.map((tick, i) => (
            <line
              key={i}
              {...tick}
              stroke={tick.major ? "#52525B" : "#3F3F46"}
              strokeWidth={tick.major ? 1.5 : 1}
            />
          ))}
          <circle cx="320" cy="20" r="4" fill="#00D4AA" />
        </g>
        <circle cx="320" cy="320" r="250" fill="none" stroke="#27272A" strokeDasharray="2 8" />
        <circle cx="320" cy="320" r="190" fill="none" stroke="#27272A" />
        <line x1="20" y1="320" x2="620" y2="320" stroke="#27272A" />
        <line x1="320" y1="20" x2="320" y2="620" stroke="#27272A" />
      </m.g>

      {/* Construction lines + the mark itself */}
      <m.g style={{ x: bullX, y: bullY }}>
        <g stroke="#3F3F46" strokeWidth="1" fill="none">
          <path
            d={`M${nodes[0]![0]} ${nodes[0]![1]} L${nodes[8]![0]} ${nodes[8]![1]} L${nodes[1]![0]} ${nodes[1]![1]}`}
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: "0.2s" }}
          />
          <path
            d={`M${nodes[4]![0] - 70} ${nodes[4]![1]} H${nodes[5]![0] + 70}`}
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: "0.4s" }}
          />
          <path
            d={`M${nodes[2]![0]} ${nodes[2]![1] - 60} V${nodes[6]![1] + 40} M${nodes[3]![0]} ${nodes[3]![1] - 60} V${nodes[7]![1] + 40}`}
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: "0.5s" }}
          />
        </g>

        <g transform={`translate(${OFFSET} ${OFFSET}) scale(${SCALE})`}>
          <g className="animate-fade" style={{ animationDelay: "0.9s", animationDuration: "1.4s" }}>
            <path d={g.hornLeft} fill="url(#hero-accent)" />
            <path d={g.hornRight} fill="url(#hero-accent)" />
            <path d={g.faceLeft} fill="url(#hero-face)" />
            <path d={g.faceRight} fill="url(#hero-face)" opacity="0.75" />
            <path d={g.eyeLeft} fill="#00D4AA" />
            <path d={g.eyeRight} fill="#00D4AA" />
          </g>
          <g fill="none" stroke="#F4F4F5" strokeLinejoin="round">
            {strokePaths.map((d, i) => (
              <path
                key={d}
                d={d}
                vectorEffect="non-scaling-stroke"
                strokeWidth={1.25}
                pathLength={1}
                strokeDasharray="1"
                className="animate-draw"
                style={{ animationDelay: `${0.15 * i}s` }}
              />
            ))}
          </g>
        </g>

        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="none" stroke="#635BFF" strokeOpacity="0.5" />
            <circle
              cx={x}
              cy={y}
              r="2.5"
              fill={i % 3 === 0 ? "#00D4AA" : "#F4F4F5"}
              className="origin-center animate-pulse-dot [transform-box:fill-box]"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          </g>
        ))}
      </m.g>

      {/* Floating annotations */}
      <m.g
        style={{ x: labelX, y: labelY }}
        className="hidden animate-fade font-mono lg:block"
        aria-hidden="true"
        fontSize="13"
      >
        {labels.map((l) => (
          <g key={l.text} transform={`translate(${l.x} ${l.y})`}>
            <rect
              x="-10"
              y="-17"
              width={l.text.length * 8 + 20}
              height="26"
              rx="13"
              fill="#18181B"
              stroke="#27272A"
            />
            <text fill="#A1A1AA">{l.text}</text>
          </g>
        ))}
      </m.g>
    </svg>
  );
}
