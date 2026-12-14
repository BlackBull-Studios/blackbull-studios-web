import { bullGeometry as g } from "./bull-geometry";

interface BullMarkProps {
  className?: string;
  /** Unique id prefix for the gradient (required when several marks share a page). */
  idPrefix?: string;
  title?: string;
}

/** BlackBull isotype: abstract geometric bull head with a split, engineered face. */
export function BullMark({ className, idPrefix = "bull", title }: BullMarkProps) {
  const gradientId = `${idPrefix}-gradient`;
  return (
    <svg
      viewBox={g.viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#635BFF" />
          <stop offset="1" stopColor="#00D4AA" />
        </linearGradient>
      </defs>
      <path d={g.hornLeft} fill={`url(#${gradientId})`} />
      <path d={g.hornRight} fill={`url(#${gradientId})`} />
      <path d={g.faceLeft} fill="currentColor" />
      <path d={g.faceRight} fill="currentColor" opacity="0.62" />
      <path d={g.eyeLeft} fill="#09090B" />
      <path d={g.eyeRight} fill="#09090B" />
    </svg>
  );
}
