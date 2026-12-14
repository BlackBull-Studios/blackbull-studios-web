import { contactLimits } from "@/config/contact";

export interface SpamSignals {
  /** Hidden field humans never fill. */
  honeypot?: unknown;
  /** Epoch ms when the form was rendered on the client. */
  startedAt?: unknown;
}

export type SpamVerdict =
  { ok: true } | { ok: false; reason: "honeypot" | "too-fast" | "invalid-timing" };

const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

export function checkSpam(signals: SpamSignals, now: number = Date.now()): SpamVerdict {
  if (typeof signals.honeypot === "string" && signals.honeypot.trim() !== "") {
    return { ok: false, reason: "honeypot" };
  }
  if (typeof signals.startedAt !== "number" || !Number.isFinite(signals.startedAt)) {
    return { ok: false, reason: "invalid-timing" };
  }
  const elapsed = now - signals.startedAt;
  if (elapsed < 0 || elapsed > MAX_FORM_AGE_MS) return { ok: false, reason: "invalid-timing" };
  if (elapsed < contactLimits.minFillMs) return { ok: false, reason: "too-fast" };
  return { ok: true };
}
