import Image from "next/image";
import mark from "@/assets/brand/mark.png";
import { cn } from "@/lib/utils";

interface BullMarkProps {
  className?: string;
  /** Rendered width in px (height follows the artwork ratio). */
  width?: number;
  alt?: string;
}

/** Front view of the approved isotype (transparent background). */
export function BullMark({ className, width = 96, alt = "" }: BullMarkProps) {
  const height = Math.round((mark.height / mark.width) * width);
  return (
    <Image
      src={mark}
      alt={alt}
      width={width}
      height={height}
      sizes={`${width}px`}
      className={cn("select-none", className)}
    />
  );
}
