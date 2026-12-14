import { BullMark } from "./bull-mark";

export function Logo({ idPrefix = "logo" }: { idPrefix?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-text">
      <BullMark idPrefix={idPrefix} className="size-8 shrink-0" />
      <span className="font-display text-[1.05rem] leading-none font-semibold tracking-tight">
        BlackBull<span className="font-normal text-muted"> Studios</span>
      </span>
    </span>
  );
}
