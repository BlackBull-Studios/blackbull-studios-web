export const processSteps = [
  "discovery",
  "architecture",
  "engineering",
  "testing",
  "deployment",
  "evolution",
] as const;

export type ProcessStep = (typeof processSteps)[number];
