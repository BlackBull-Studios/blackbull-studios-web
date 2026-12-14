import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates(siteConfig.url);
  return routing.locales.map((locale) => ({
    url: localizedUrl(siteConfig.url, locale),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
