export const projectTypes = [
  "software",
  "ai",
  "fintech",
  "security",
  "cloud",
  "team",
  "product",
  "other",
] as const;

export const budgetRanges = ["undisclosed", "lt25", "25to75", "75to150", "gt150"] as const;

export type ProjectType = (typeof projectTypes)[number];
export type BudgetRange = (typeof budgetRanges)[number];

export const contactLimits = {
  name: { min: 2, max: 80 },
  company: { max: 120 },
  email: { max: 160 },
  message: { min: 20, max: 4000 },
  /** Humans need at least this long to fill the form. */
  minFillMs: 3000,
  /** Requests allowed per IP within the window. */
  rateLimit: { max: 5, windowMs: 10 * 60 * 1000 },
  maxBodyBytes: 16 * 1024,
} as const;
