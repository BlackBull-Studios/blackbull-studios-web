import { locales, type Locale } from "@/i18n/routing";

/** Absolute URL for a locale-prefixed path. */
export function localizedUrl(baseUrl: string, locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return new URL(`/${locale}${clean ? `/${clean}` : ""}`, baseUrl).toString();
}

export function languageAlternates(baseUrl: string, path = ""): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const locale of locales) entries[locale] = localizedUrl(baseUrl, locale, path);
  entries["x-default"] = localizedUrl(baseUrl, "en", path);
  return entries;
}

export function organizationJsonLd(params: {
  baseUrl: string;
  locale: Locale;
  name: string;
  description: string;
  sameAs: string[];
}) {
  const url = localizedUrl(params.baseUrl, params.locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${params.baseUrl}/#organization`,
        name: params.name,
        url: params.baseUrl,
        logo: new URL("/brand/blackbull-isotype.svg", params.baseUrl).toString(),
        description: params.description,
        ...(params.sameAs.length > 0 ? { sameAs: params.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: params.name,
        inLanguage: params.locale,
        publisher: { "@id": `${params.baseUrl}/#organization` },
      },
    ],
  };
}

/** Serializes JSON-LD safely for an inline <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
