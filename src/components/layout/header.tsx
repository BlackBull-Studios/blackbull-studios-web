"use client";

import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { mainNav, sectionIds } from "@/config/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

const navIds = mainNav.map((item) => item.id);

export function Header() {
  const t = useTranslations("Nav");
  const tc = useTranslations("Common");
  const scrolled = useScrolled();
  const active = useActiveSection(navIds);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Scroll lock, Escape to close and a simple focus trap while the menu is open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Close the mobile menu when the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-line/80 bg-bg/80 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <a href="#top" aria-label={tc("brandHome")} className="relative z-10 shrink-0 rounded-md">
            <Logo height={40} priority />
          </a>

          <nav aria-label={t("label")} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative rounded-full px-2.5 py-2 text-sm whitespace-nowrap transition-colors duration-300 xl:px-3.5",
                        isActive ? "bg-white/[0.07] text-text" : "text-muted hover:text-text",
                      )}
                    >
                      <span className="relative">{t(item.labelKey)}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <span className="hidden xl:block">
              <ButtonLink href={`#${sectionIds.contact}`}>{t("cta")}</ButtonLink>
            </span>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-text lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("menu")}
            className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-line bg-bg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-page flex min-h-full flex-col justify-between gap-12 py-10">
              <nav aria-label={t("label")}>
                <m.ul
                  className="flex flex-col"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
                  }}
                >
                  {mainNav.map((item, index) => (
                    <m.li
                      key={item.id}
                      variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                      className="border-b border-line"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => close(false)}
                        className="flex items-baseline justify-between py-5 font-display text-3xl font-medium tracking-tight sm:text-4xl"
                      >
                        {t(item.labelKey)}
                        <span className="font-mono text-xs text-muted">0{index + 1}</span>
                      </a>
                    </m.li>
                  ))}
                </m.ul>
              </nav>
              <div className="flex flex-col gap-6">
                <LanguageSwitcher onNavigate={() => close(false)} className="self-start" />
                <a
                  href={`#${sectionIds.contact}`}
                  onClick={() => close(false)}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-text px-6 font-medium text-bg"
                >
                  {t("cta")}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
