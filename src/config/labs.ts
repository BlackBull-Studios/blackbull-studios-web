export type LabStatus = "live" | "building" | "concept" | "research";

export interface LabProject {
  id: "nido" | "openSource" | "strongsoul" | "ledger" | "assets";
  status: LabStatus;
  /** External URL; null until a validated public link exists. */
  url: string | null;
}

export const labProjects: readonly LabProject[] = [
  { id: "nido", status: "live", url: "https://nido-app.duckdns.org/" },
  // StrongSoul by BlackBull Studios: cloud posture (CSPM, online) + CodeReviewer SOC (in development).
  { id: "strongsoul", status: "live", url: "https://strongsoul.blackbull-studios.com" },
  // Set the public repository / org URL here once it is validated.
  { id: "openSource", status: "building", url: null },
  // Conceptual products in research: BlackBull Assets issues and moves tokenized assets,
  // BlackBull Ledger keeps the immutable, verifiable record of every operation.
  { id: "ledger", status: "research", url: null },
  { id: "assets", status: "research", url: null },
];
