import { describe, expect, it, vi } from "vitest";
import type { SendEmail } from "@/lib/contact/email";
import { handleContactRequest, type ContactDeps } from "@/lib/contact/handler";
import { createRateLimiter } from "@/lib/contact/rate-limit";

const NOW = 1_700_000_000_000;
const env = {
  RESEND_API_KEY: "re_test",
  CONTACT_TO_EMAIL: "to@x.com",
  CONTACT_FROM_EMAIL: "from@x.com",
};

const validBody = {
  name: "Ada Lovelace",
  company: "",
  email: "ada@example.com",
  projectType: "software",
  budget: "",
  message: "We are modernising a legacy payments platform.",
  website: "",
  startedAt: NOW - 30_000,
  locale: "es",
};

function makeRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "9.9.9.9", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function deps(overrides: Partial<ContactDeps> = {}): ContactDeps {
  return {
    env,
    limiter: createRateLimiter({ max: 5, windowMs: 60_000 }),
    send: vi.fn<SendEmail>().mockResolvedValue({ ok: true }),
    now: () => NOW,
    log: vi.fn(),
    ...overrides,
  };
}

describe("handleContactRequest", () => {
  it("sends a valid inquiry", async () => {
    const d = deps();
    const result = await handleContactRequest(makeRequest(validBody), d);
    expect(result).toEqual({ httpStatus: 200, body: { status: "success" } });
    expect(d.send).toHaveBeenCalledWith(
      expect.objectContaining({ to: "to@x.com" }),
      expect.objectContaining({ text: expect.stringContaining("Locale: es") }),
    );
  });

  it("falls back to the default locale", async () => {
    const d = deps();
    await handleContactRequest(makeRequest({ ...validBody, locale: "fr" }), d);
    expect(d.send).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ text: expect.stringContaining("Locale: en") }),
    );
  });

  it("never fakes success when email is not configured", async () => {
    const d = deps({ env: {} });
    const result = await handleContactRequest(makeRequest(validBody), d);
    expect(result).toEqual({ httpStatus: 503, body: { status: "unavailable" } });
    expect(d.send).not.toHaveBeenCalled();
  });

  it("rejects non-JSON content types", async () => {
    const req = new Request("http://localhost/api/contact", { method: "POST", body: "a=b" });
    expect((await handleContactRequest(req, deps())).httpStatus).toBe(415);
  });

  it("rejects oversized payloads by header and by body", async () => {
    expect(
      (await handleContactRequest(makeRequest(validBody, { "content-length": "999999" }), deps()))
        .httpStatus,
    ).toBe(413);
    const big = JSON.stringify({ ...validBody, message: "x".repeat(20_000) });
    expect((await handleContactRequest(makeRequest(big), deps())).httpStatus).toBe(413);
  });

  it("rejects malformed JSON and non-object payloads", async () => {
    expect((await handleContactRequest(makeRequest("{nope"), deps())).httpStatus).toBe(400);
    expect((await handleContactRequest(makeRequest([1, 2]), deps())).httpStatus).toBe(400);
  });

  it("rejects spam", async () => {
    const d = deps();
    const result = await handleContactRequest(
      makeRequest({ ...validBody, website: "spam.com" }),
      d,
    );
    expect(result).toEqual({ httpStatus: 400, body: { status: "spam" } });
    expect(d.log).toHaveBeenCalled();
  });

  it("returns field errors for invalid data", async () => {
    const result = await handleContactRequest(makeRequest({ ...validBody, email: "nope" }), deps());
    expect(result).toEqual({
      httpStatus: 422,
      body: { status: "invalid", errors: { email: "emailInvalid" } },
    });
  });

  it("rate limits repeated requests", async () => {
    const d = deps({ limiter: createRateLimiter({ max: 1, windowMs: 60_000 }) });
    await handleContactRequest(makeRequest(validBody), d);
    const result = await handleContactRequest(makeRequest(validBody), d);
    expect(result.httpStatus).toBe(429);
    expect(result.body.status).toBe("rateLimited");
    expect(result.headers?.["Retry-After"]).toBe("60");
  });

  it("maps provider failures and exceptions to a 502 error", async () => {
    const failing = deps({
      send: vi.fn<SendEmail>().mockResolvedValue({ ok: false, error: "boom" }),
    });
    expect((await handleContactRequest(makeRequest(validBody), failing)).httpStatus).toBe(502);
    const throwing = deps({ send: vi.fn<SendEmail>().mockRejectedValue(new Error("network")) });
    expect((await handleContactRequest(makeRequest(validBody), throwing)).body.status).toBe(
      "error",
    );
    const throwingString = deps({ send: vi.fn<SendEmail>().mockRejectedValue("weird") });
    expect((await handleContactRequest(makeRequest(validBody), throwingString)).httpStatus).toBe(
      502,
    );
  });

  it("works with default clock and logger", async () => {
    const result = await handleContactRequest(
      makeRequest({ ...validBody, startedAt: Date.now() - 10_000 }),
      {
        env: {},
        limiter: createRateLimiter({ max: 5, windowMs: 1000 }),
        send: vi.fn<SendEmail>(),
      },
    );
    expect(result.body.status).toBe("unavailable");
  });
});
