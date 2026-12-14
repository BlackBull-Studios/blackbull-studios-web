import { describe, expect, it } from "vitest";
import { checkSpam } from "@/lib/contact/spam";

const now = 1_000_000_000;

describe("checkSpam", () => {
  it("passes a human-paced submission", () => {
    expect(checkSpam({ honeypot: "", startedAt: now - 10_000 }, now)).toEqual({ ok: true });
  });

  it("flags a filled honeypot", () => {
    expect(checkSpam({ honeypot: "http://spam", startedAt: now - 10_000 }, now)).toEqual({
      ok: false,
      reason: "honeypot",
    });
  });

  it("ignores whitespace-only and non-string honeypots", () => {
    expect(checkSpam({ honeypot: "   ", startedAt: now - 10_000 }, now).ok).toBe(true);
    expect(checkSpam({ honeypot: undefined, startedAt: now - 10_000 }, now).ok).toBe(true);
  });

  it("flags submissions that are too fast", () => {
    expect(checkSpam({ startedAt: now - 500 }, now)).toEqual({ ok: false, reason: "too-fast" });
  });

  it.each([[undefined], ["123"], [Number.NaN], [now + 1000], [now - 2 * 24 * 60 * 60 * 1000]])(
    "flags invalid timing %s",
    (startedAt) => {
      expect(checkSpam({ startedAt }, now)).toEqual({ ok: false, reason: "invalid-timing" });
    },
  );

  it("uses the current time by default", () => {
    expect(checkSpam({ startedAt: Date.now() - 60_000 }).ok).toBe(true);
  });
});
