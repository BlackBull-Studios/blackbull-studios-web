export const serviceIds = [
  "software",
  "ai",
  "fintech",
  "trust",
  "tokenization",
  "security",
  "cloud",
  "teams",
  "product",
] as const;

export type ServiceId = (typeof serviceIds)[number];
