export type LabStatus = "live" | "building" | "concept" | "research";

export interface LabProject {
  id: "nido" | "openSource" | "cyber" | "ledger" | "assets";
  status: LabStatus;
  /** External URL; null until a validated public link exists. */
  url: string | null;
}

export const labProjects: readonly LabProject[] = [
  { id: "nido", status: "live", url: "https://nido-app.duckdns.org/" },
  { id: "cyber", status: "concept", url: null },
  // Set the public repository / org URL here once it is validated.
  { id: "openSource", status: "building", url: null },
  // Conceptual products in research: BlackBull Assets issues and moves tokenized assets,
  // BlackBull Ledger keeps the immutable, verifiable record of every operation.
  { id: "ledger", status: "research", url: null },
  { id: "assets", status: "research", url: null },
];
