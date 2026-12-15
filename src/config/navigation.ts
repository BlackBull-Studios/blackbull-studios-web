export const sectionIds = {
  services: "services",
  digitalAssets: "digital-assets",
  labs: "labs",
  technologies: "technologies",
  process: "process",
  about: "about",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

/** Header navigation order. `labelKey` points to the `Nav` namespace. */
export const mainNav = [
  { id: sectionIds.services, labelKey: "services" },
  { id: sectionIds.digitalAssets, labelKey: "digitalAssets" },
  { id: sectionIds.labs, labelKey: "products" },
  { id: sectionIds.technologies, labelKey: "technologies" },
  { id: sectionIds.about, labelKey: "about" },
  { id: sectionIds.contact, labelKey: "contact" },
] as const;
