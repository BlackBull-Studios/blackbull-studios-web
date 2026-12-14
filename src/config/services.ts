export const serviceIds = [
  "software",
  "ai",
  "fintech",
  "security",
  "cloud",
  "teams",
  "product",
] as const;

export type ServiceId = (typeof serviceIds)[number];
