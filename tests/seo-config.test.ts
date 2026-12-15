import { describe, expect, it } from "vitest";
import {
  normalizeSiteUrl,
  resolveOptionalUrl,
  resolveSocialLinks,
  siteConfig,
} from "@/config/site";
import { isLocale } from "@/i18n/routing";
import { pickMessages } from "@/lib/messages";
import { languageAlternates, localizedUrl, organizationJsonLd, serializeJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

describe("site config", () => {
  it("normalizes the site URL", () => {
    expect(normalizeSiteUrl(undefined)).toBe("http://localhost:3000");
    expect(normalizeSiteUrl("https://blackbull.studio/path/")).toBe("https://blackbull.studio");
    expect(normalizeSiteUrl("ftp://x.com")).toBe("http://localhost:3000");
    expect(normalizeSiteUrl("not a url")).toBe("http://localhost:3000");
  });

  it("only exposes configured https social links", () => {
    expect(
      resolveSocialLinks({
        NEXT_PUBLIC_SOCIAL_LINKEDIN: "https://linkedin.com/company/x",
        NEXT_PUBLIC_SOCIAL_GITHUB: "http://github.com/x",
        NEXT_PUBLIC_SOCIAL_X: "garbage",
        NEXT_PUBLIC_SOCIAL_INSTAGRAM: "",
      }),
    ).toEqual([{ id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/company/x" }]);
  });

  it("resolves optional URLs", () => {
    expect(resolveOptionalUrl(undefined)).toBeNull();
    expect(resolveOptionalUrl("/privacy")).toBe("/privacy");
    expect(resolveOptionalUrl("https://x.com/p")).toBe("https://x.com/p");
    expect(resolveOptionalUrl("::")).toBeNull();
  });

  it("does not invent social links by default", () => {
    expect(siteConfig.socials).toEqual([]);
    expect(siteConfig.privacyPolicyUrl).toBeNull();
  });
});

describe("seo helpers", () => {
  const base = "https://blackbull.studio";
  it("builds localized URLs", () => {
    expect(localizedUrl(base, "es")).toBe("https://blackbull.studio/es");
    expect(localizedUrl(base, "en", "/privacy")).toBe("https://blackbull.studio/en/privacy");
  });
  it("builds hreflang alternates with x-default", () => {
    expect(languageAlternates(base)).toEqual({
      en: "https://blackbull.studio/en",
      es: "https://blackbull.studio/es",
      "x-default": "https://blackbull.studio/en",
    });
  });
  it("builds JSON-LD with and without sameAs", () => {
    const withSocial = organizationJsonLd({
      baseUrl: base,
      locale: "es",
      name: "B",
      description: "d",
      sameAs: ["https://x.com/b"],
    });
    expect(withSocial["@graph"][0]).toMatchObject({
      "@type": "Organization",
      sameAs: ["https://x.com/b"],
    });
    const without = organizationJsonLd({
      baseUrl: base,
      locale: "en",
      name: "B",
      description: "d",
      sameAs: [],
    });
    expect(without["@graph"][0]).not.toHaveProperty("sameAs");
    expect(without["@graph"][0]).not.toHaveProperty("knowsAbout");
    expect(without["@graph"][0]).not.toHaveProperty("hasOfferCatalog");
    const rich = organizationJsonLd({
      baseUrl: base,
      locale: "en",
      name: "B",
      description: "d",
      sameAs: [],
      knowsAbout: ["Real World Asset Tokenization"],
      services: ["Asset Tokenization"],
    });
    expect(rich["@graph"][0]).toMatchObject({
      knowsAbout: ["Real World Asset Tokenization"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asset Tokenization" } },
        ],
      },
    });
    expect(without["@graph"][1]).toMatchObject({ "@type": "WebSite", inLanguage: "en" });
  });
  it("escapes < in serialized JSON-LD", () => {
    expect(serializeJsonLd({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});

describe("misc utils", () => {
  it("joins class names", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
  it("detects locales", () => {
    expect(isLocale("es")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });
  it("picks message namespaces", () => {
    expect(
      pickMessages({ A: { x: "1" }, B: { y: "2" } } as Record<string, unknown>, ["A", "C"]),
    ).toEqual({ A: { x: "1" } });
  });
});
