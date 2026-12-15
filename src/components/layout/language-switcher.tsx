"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Segmented EN / ES switch. Keeps the current path when changing locale. */
export function LanguageSwitcher({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("languageLabel")} className={className}>
      <ul className="flex items-center rounded-full border border-line-strong p-0.5 font-mono text-xs">
        {routing.locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                hrefLang={l}
                // Keep the reader where they are: switching language is not a page change.
                scroll={false}
                lang={l}
                aria-current={active ? "true" : undefined}
                title={t("switchTo", { language: t(`languages.${l}`) })}
                onClick={onNavigate}
                className={cn(
                  "flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 uppercase transition-colors",
                  active ? "bg-text text-bg" : "text-muted hover:text-text",
                )}
              >
                {l}
                <span className="sr-only"> · {t(`languages.${l}`)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
