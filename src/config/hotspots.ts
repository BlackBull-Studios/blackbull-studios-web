/**
 * Interactive vertices of the hero isotype. Coordinates are percentages of
 * src/assets/brand/mark.png (646×504), measured on the approved logo.
 */
export type HotspotId = "software" | "cloud" | "ai" | "fintech" | "security" | "labs" | "contact";

export interface Hotspot {
  id: HotspotId;
  x: number;
  y: number;
  href: string;
  /** Where the info card opens relative to the vertex. */
  side: "left" | "right" | "top" | "bottom";
  accent?: boolean;
}

export const hotspots: readonly Hotspot[] = [
  { id: "software", x: 11.8, y: 1, href: "#service-software", side: "left" },
  { id: "cloud", x: 88.4, y: 1, href: "#service-cloud", side: "right" },
  { id: "ai", x: 14, y: 50.6, href: "#service-ai", side: "left" },
  { id: "fintech", x: 86.2, y: 50.6, href: "#service-fintech", side: "right" },
  { id: "security", x: 65, y: 57.5, href: "#service-security", side: "bottom", accent: true },
  { id: "labs", x: 50, y: 32.7, href: "#labs", side: "top" },
  { id: "contact", x: 50, y: 97, href: "#contact", side: "bottom" },
];
