export type LabStatus = "live" | "building" | "concept";

export interface LabProject {
  id: "nido" | "openSource" | "cyber";
  status: LabStatus;
  /** External URL; null until a validated public link exists. */
  url: string | null;
}

export const labProjects: readonly LabProject[] = [
  { id: "nido", status: "live", url: "https://nido-app.duckdns.org/" },
  { id: "cyber", status: "concept", url: null },
  // Set the public repository / org URL here once it is validated.
  { id: "openSource", status: "building", url: null },
];
