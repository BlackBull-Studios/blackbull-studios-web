import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-text text-bg hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_40px_-10px_rgba(124,58,255,0.7)]",
  secondary: "border border-line-strong text-text hover:border-text/60 hover:bg-white/[0.03]",
  ghost: "text-text hover:text-white",
};

interface ButtonLinkProps extends ComponentProps<"a"> {
  variant?: Variant;
  icon?: ReactNode | false;
  size?: "md" | "lg";
}

/** Anchor styled as a button, with an animated trailing icon. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 ease-out active:scale-[0.98]",
        size === "lg" ? "h-13 px-7 text-base" : "h-11 px-5 text-sm",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {icon !== false && (
        <span
          aria-hidden="true"
          className="relative inline-flex size-4 overflow-hidden transition-transform duration-300 group-hover:translate-x-0.5"
        >
          {icon ?? (
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-45" />
          )}
        </span>
      )}
    </a>
  );
}
