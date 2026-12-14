import { z } from "zod";
import { budgetRanges, contactLimits, projectTypes } from "@/config/contact";

/**
 * Error messages are translation keys from `Contact.errors`, so the same schema
 * validates on the client (localized) and on the server.
 */
export type ContactErrorKey =
  | "nameTooShort"
  | "nameTooLong"
  | "companyTooLong"
  | "emailInvalid"
  | "projectTypeRequired"
  | "budgetInvalid"
  | "messageTooShort"
  | "messageTooLong";

const trimmed = () => z.string().trim();

export const contactSchema = z.object({
  name: trimmed()
    .min(contactLimits.name.min, "nameTooShort")
    .max(contactLimits.name.max, "nameTooLong"),
  company: trimmed().max(contactLimits.company.max, "companyTooLong").optional().default(""),
  email: trimmed().max(contactLimits.email.max, "emailInvalid").pipe(z.email("emailInvalid")),
  projectType: z.enum(projectTypes, "projectTypeRequired"),
  budget: z
    .union([z.enum(budgetRanges, "budgetInvalid"), z.literal("")], "budgetInvalid")
    .optional()
    .default(""),
  message: trimmed()
    .min(contactLimits.message.min, "messageTooShort")
    .max(contactLimits.message.max, "messageTooLong"),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactData, ContactErrorKey>>;

export type ValidationResult =
  { success: true; data: ContactData } | { success: false; errors: FieldErrors };

export function validateContact(input: unknown): ValidationResult {
  const result = contactSchema.safeParse(input);
  if (result.success) return { success: true, data: result.data };

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field !== "string" || field in errors) continue;
    errors[field as keyof ContactData] = issue.message as ContactErrorKey;
  }
  return { success: false, errors };
}
