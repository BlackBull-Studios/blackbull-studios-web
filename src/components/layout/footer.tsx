import { ArrowUp, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/logo";
import { mainNav, sectionIds } from "@/config/navigation";
import { serviceIds } from "@/config/services";
import { siteConfig } from "@/config/site";
import { LanguageSwitcher } from "./language-switcher";

export async function Footer() {
  const [t, tn, ts, tc] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Nav"),
    getTranslations("Services"),
    getTranslations("Common"),
  ]);
  const year = new Date().getFullYear();

  const linkClass = "text-muted transition-colors hover:text-text";

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20 pb-10">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo idPrefix="footer-logo" />
            <p className="mt-6 max-w-sm leading-relaxed text-muted">{t("description")}</p>
            <LanguageSwitcher className="mt-8" />
          </div>

          <nav aria-label={t("navigation")} className="lg:col-span-2 lg:col-start-6">
            <h2 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
              {t("navigation")}
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.id}>
                  <a className={linkClass} href={`#${item.id}`}>
                    {tn(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
              {t("services")}
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {serviceIds.map((id) => (
                <li key={id}>
                  <a className={linkClass} href={`#${sectionIds.services}`}>
                    {ts(`items.${id}.title`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {siteConfig.socials.length > 0 && (
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
                {t("social")}
              </h2>
              <ul className="mt-6 space-y-3 text-sm">
                {siteConfig.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      className={`${linkClass} inline-flex items-center gap-1`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">({tc("externalLink")})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p
          aria-hidden="true"
          className="mt-24 font-display text-[clamp(3.5rem,15vw,15rem)] leading-[0.8] font-bold tracking-[-0.06em] text-transparent select-none [-webkit-text-stroke:1px_var(--color-line-strong)]"
        >
          BlackBull
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year })}</p>
          <div className="flex items-center gap-6">
            {siteConfig.privacyPolicyUrl && (
              <a className={linkClass} href={siteConfig.privacyPolicyUrl}>
                {t("privacy")}
              </a>
            )}
            <a className={`${linkClass} inline-flex items-center gap-1.5`} href="#top">
              {t("backToTop")}
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
