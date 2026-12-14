import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id: string;
  className?: string;
  aside?: ReactNode;
}

/** Editorial section opener: index + eyebrow rule, oversized title, offset intro. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  id,
  className,
  aside,
}: SectionHeaderProps) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-8", className)}>
      <Reveal className="lg:col-span-12">
        <p className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
          <span className="text-accent-2">{index}</span>
          <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal className="lg:col-span-8">
        <h2 id={id} className="text-headline font-semibold">
          {title}
        </h2>
      </Reveal>
      {(intro || aside) && (
        <Reveal className="flex flex-col justify-end gap-6 lg:col-span-4" delay={0.1}>
          {intro && <p className="text-lg leading-relaxed text-muted">{intro}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}
