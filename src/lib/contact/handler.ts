import { contactLimits } from "@/config/contact";
import { isLocale, defaultLocale } from "@/i18n/routing";
import { buildContactEmail, readMailerConfig, type SendEmail } from "./email";
import { clientKeyFromHeaders, type RateLimiter } from "./rate-limit";
import { validateContact, type FieldErrors } from "./schema";
import { checkSpam } from "./spam";

export type ContactStatus =
  "success" | "invalid" | "unavailable" | "rateLimited" | "spam" | "error";

export interface ContactResponseBody {
  status: ContactStatus;
  errors?: FieldErrors;
}

export interface ContactResult {
  httpStatus: number;
  body: ContactResponseBody;
  headers?: Record<string, string>;
}

export interface ContactDeps {
  env: Record<string, string | undefined>;
  limiter: RateLimiter;
  send: SendEmail;
  now?: () => number;
  log?: (message: string) => void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function handleContactRequest(
  request: Request,
  deps: ContactDeps,
): Promise<ContactResult> {
  const now = deps.now?.() ?? Date.now();
  const log = deps.log ?? (() => undefined);

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return { httpStatus: 415, body: { status: "error" } };
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > contactLimits.maxBodyBytes) {
    return { httpStatus: 413, body: { status: "error" } };
  }

  const limit = deps.limiter.check(clientKeyFromHeaders(request.headers), now);
  if (!limit.allowed) {
    return {
      httpStatus: 429,
      body: { status: "rateLimited" },
      headers: { "Retry-After": String(Math.ceil(limit.retryAfterMs / 1000)) },
    };
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > contactLimits.maxBodyBytes) {
      return { httpStatus: 413, body: { status: "error" } };
    }
    payload = JSON.parse(raw);
  } catch {
    return { httpStatus: 400, body: { status: "error" } };
  }
  if (!isRecord(payload)) return { httpStatus: 400, body: { status: "error" } };

  const spam = checkSpam({ honeypot: payload.website, startedAt: payload.startedAt }, now);
  if (!spam.ok) {
    log(`contact: rejected as spam (${spam.reason})`);
    return { httpStatus: 400, body: { status: "spam" } };
  }

  const validation = validateContact(payload);
  if (!validation.success) {
    return { httpStatus: 422, body: { status: "invalid", errors: validation.errors } };
  }

  const config = readMailerConfig(deps.env);
  if (!config) {
    log(
      "contact: email delivery is not configured (RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL)",
    );
    return { httpStatus: 503, body: { status: "unavailable" } };
  }

  const locale =
    typeof payload.locale === "string" && isLocale(payload.locale) ? payload.locale : defaultLocale;

  try {
    const result = await deps.send(config, buildContactEmail(validation.data, locale));
    if (!result.ok) {
      log(`contact: provider error: ${result.error}`);
      return { httpStatus: 502, body: { status: "error" } };
    }
  } catch (error) {
    log(`contact: unexpected error: ${error instanceof Error ? error.message : String(error)}`);
    return { httpStatus: 502, body: { status: "error" } };
  }

  return { httpStatus: 200, body: { status: "success" } };
}
