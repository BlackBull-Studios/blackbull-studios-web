import { describe, expect, it } from "vitest";
import { clientKeyFromHeaders, createRateLimiter } from "@/lib/contact/rate-limit";

describe("createRateLimiter", () => {
  it("allows up to max hits per window and then blocks", () => {
    const limiter = createRateLimiter({ max: 2, windowMs: 1000 });
    expect(limiter.check("ip", 0).allowed).toBe(true);
    expect(limiter.check("ip", 100).allowed).toBe(true);
    const blocked = limiter.check("ip", 200);
    expect(blocked).toEqual({ allowed: false, retryAfterMs: 800 });
  });

  it("frees capacity after the window slides", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 1000 });
    limiter.check("ip", 0);
    expect(limiter.check("ip", 500).allowed).toBe(false);
    expect(limiter.check("ip", 1001).allowed).toBe(true);
  });

  it("tracks keys independently and can be reset", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 1000 });
    limiter.check("a", 0);
    expect(limiter.check("b", 0).allowed).toBe(true);
    expect(limiter.check("a", 1).allowed).toBe(false);
    limiter.reset();
    expect(limiter.check("a", 2).allowed).toBe(true);
  });

  it("evicts the oldest keys beyond maxKeys", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 10_000, maxKeys: 2 });
    limiter.check("a", 0);
    limiter.check("b", 1);
    limiter.check("c", 2); // evicts "a"
    expect(limiter.check("a", 3).allowed).toBe(true);
  });

  it("uses Date.now by default", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 60_000 });
    expect(limiter.check("x").allowed).toBe(true);
    expect(limiter.check("x").allowed).toBe(false);
  });
});

describe("clientKeyFromHeaders", () => {
  it("prefers the first x-forwarded-for address", () => {
    expect(clientKeyFromHeaders(new Headers({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" }))).toBe(
      "1.1.1.1",
    );
  });
  it("falls back to x-real-ip and then anonymous", () => {
    expect(clientKeyFromHeaders(new Headers({ "x-real-ip": "3.3.3.3" }))).toBe("3.3.3.3");
    expect(clientKeyFromHeaders(new Headers())).toBe("anonymous");
  });
});
