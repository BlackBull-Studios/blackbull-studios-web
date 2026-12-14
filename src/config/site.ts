/**
 * Central site configuration. Public values come from NEXT_PUBLIC_* env vars so that
 * nothing (URLs, social profiles, legal pages) is invented or hard-coded.
 */
export interface SocialLink {
  id: "linkedin" | "github" | "x" | "instagram";
  label: string;
  url: string;
}

const DEFAULT_SITE_URL = "http://localhost:3000";

export function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return DEFAULT_SITE_URL;
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/** Returns only the social links whose env var holds a valid https URL. */
export function resolveSocialLinks(env: Record<string, string | undefined>): SocialLink[] {
  const candidates: Array<Omit<SocialLink, "url"> & { env: string }> = [
    { id: "linkedin", label: "LinkedIn", env: "NEXT_PUBLIC_SOCIAL_LINKEDIN" },
    { id: "github", label: "GitHub", env: "NEXT_PUBLIC_SOCIAL_GITHUB" },
    { id: "x", label: "X", env: "NEXT_PUBLIC_SOCIAL_X" },
    { id: "instagram", label: "Instagram", env: "NEXT_PUBLIC_SOCIAL_INSTAGRAM" },
  ];

  return candidates.flatMap(({ env: key, ...link }) => {
    const value = env[key]?.trim();
    if (!value) return [];
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? [{ ...link, url: url.toString() }] : [];
    } catch {
      return [];
    }
  });
}

export function resolveOptionalUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  if (value.startsWith("/")) return value;
  try {
    return new URL(value).toString();
  } catch {
    return null;
  }
}

export const siteConfig = {
  name: "BlackBull Studios",
  shortName: "BlackBull",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  // NEXT_PUBLIC_* values must be referenced literally so Next can inline them.
  socials: resolveSocialLinks({
    NEXT_PUBLIC_SOCIAL_LINKEDIN: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN,
    NEXT_PUBLIC_SOCIAL_GITHUB: process.env.NEXT_PUBLIC_SOCIAL_GITHUB,
    NEXT_PUBLIC_SOCIAL_X: process.env.NEXT_PUBLIC_SOCIAL_X,
    NEXT_PUBLIC_SOCIAL_INSTAGRAM: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
  }),
  /** Rendered in the footer only when a validated legal page exists. */
  privacyPolicyUrl: resolveOptionalUrl(process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL),
  colors: {
    background: "#09090B",
    surface: "#18181B",
    text: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#635BFF",
    accent2: "#00D4AA",
  },
} as const;
