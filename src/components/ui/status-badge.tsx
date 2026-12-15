import type { LabStatus } from "@/config/labs";
import { cn } from "@/lib/utils";

const tone: Record<LabStatus, string> = {
  live: "bg-accent-2",
  building: "bg-accent-soft",
  concept: "bg-muted",
  research: "bg-accent",
};

export function StatusBadge({ status, label }: { status: LabStatus; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-3 py-1 font-mono text-[0.7rem] tracking-wider text-text uppercase">
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          tone[status],
          status === "live" && "animate-pulse-dot",
        )}
      />
      {label}
    </span>
  );
}
