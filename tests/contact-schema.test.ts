import { describe, expect, it } from "vitest";
import { validateContact } from "@/lib/contact/schema";

const valid = {
  name: "Ada Lovelace",
  company: "Analytical Engines",
  email: "ada@example.com",
  projectType: "ai",
  budget: "25to75",
  message: "We need help designing an AI agent for our operations team.",
};

describe("validateContact", () => {
  it("accepts a complete valid payload and trims values", () => {
    const result = validateContact({ ...valid, name: "  Ada Lovelace  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Ada Lovelace");
  });

  it("defaults optional fields", () => {
    const rest = {
      name: valid.name,
      email: valid.email,
      projectType: valid.projectType,
      message: valid.message,
    };
    const result = validateContact(rest);
    expect(result).toEqual({ success: true, data: { ...rest, company: "", budget: "" } });
  });

  it("accepts an empty budget", () => {
    expect(validateContact({ ...valid, budget: "" }).success).toBe(true);
  });

  it.each([
    ["name", "A", "nameTooShort"],
    ["name", "x".repeat(81), "nameTooLong"],
    ["company", "x".repeat(121), "companyTooLong"],
    ["email", "not-an-email", "emailInvalid"],
    ["email", `${"a".repeat(160)}@example.com`, "emailInvalid"],
    ["projectType", "", "projectTypeRequired"],
    ["projectType", "crypto-casino", "projectTypeRequired"],
    ["budget", "a-lot", "budgetInvalid"],
    ["message", "too short", "messageTooShort"],
    ["message", "x".repeat(4001), "messageTooLong"],
  ])("rejects invalid %s (%s)", (field, value, key) => {
    const result = validateContact({ ...valid, [field]: value });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.errors[field as keyof typeof result.errors]).toBe(key);
  });

  it("reports only the first error per field and all failing fields", () => {
    const result = validateContact({});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(result.errors).sort()).toEqual([
        "email",
        "message",
        "name",
        "projectType",
      ]);
    }
  });

  it("rejects non-object input", () => {
    expect(validateContact(null).success).toBe(false);
  });
});
