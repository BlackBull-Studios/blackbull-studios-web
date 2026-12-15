import Image from "next/image";
import lockup from "@/assets/brand/lockup.png";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Rendered height in px; width follows the artwork ratio. */
  height?: number;
  priority?: boolean;
  alt?: string;
}

/**
 * Approved horizontal lockup (isotype + BLACKBULL. / STUDIOS). The artwork sits on pure
 * black; build-brand turns that black into transparency.
 */
export function Logo({ className, height = 36, priority = false, alt = "" }: LogoProps) {
  const width = Math.round((lockup.width / lockup.height) * height);
  return (
    <Image
      src={lockup}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={`${width}px`}
      className={cn("select-none", className)}
    />
  );
}
