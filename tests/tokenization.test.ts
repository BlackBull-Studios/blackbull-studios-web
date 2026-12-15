import { describe, expect, it } from "vitest";
import {
  clampTokens,
  computeStake,
  demoAsset,
  illustrativeHash,
  tokenPriceUsd,
  tokenizationSteps,
} from "@/lib/tokenization";

describe("tokenization demo model", () => {
  it("matches the specified fictional asset", () => {
    expect(demoAsset).toMatchObject({
      assetValueUsd: 500_000,
      totalSupply: 10_000,
      network: "Ethereum",
      standard: "ERC-3643",
    });
    expect(tokenPriceUsd(demoAsset)).toBe(50);
    expect(tokenizationSteps).toHaveLength(7);
  });

  it("computes the theoretical share and notional value", () => {
    expect(computeStake(250, demoAsset)).toEqual({ tokens: 250, sharePct: 2.5, valueUsd: 12_500 });
    expect(computeStake(10_000, demoAsset).sharePct).toBe(100);
    expect(computeStake(1, demoAsset).sharePct).toBeCloseTo(0.01);
  });

  it("clamps invalid amounts", () => {
    expect(clampTokens(Number.NaN, demoAsset)).toBe(1);
    expect(clampTokens(0, demoAsset)).toBe(1);
    expect(clampTokens(-5, demoAsset)).toBe(1);
    expect(clampTokens(12.6, demoAsset)).toBe(13);
    expect(clampTokens(1e9, demoAsset)).toBe(10_000);
  });

  it("produces deterministic illustrative hashes of the requested length", () => {
    expect(illustrativeHash("a")).toBe(illustrativeHash("a"));
    expect(illustrativeHash("a")).not.toBe(illustrativeHash("b"));
    expect(illustrativeHash("a", 10)).toMatch(/^[0-9a-f]{10}$/);
    expect(illustrativeHash("", 24)).toHaveLength(24);
  });
});
