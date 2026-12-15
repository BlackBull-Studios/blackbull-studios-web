/**
 * Model for the fictional real-estate tokenization demo. Purely illustrative:
 * no offer, no returns, no legal rights.
 */
export interface TokenizedAsset {
  assetValueUsd: number;
  totalSupply: number;
}

export const demoAsset = {
  assetValueUsd: 500_000,
  totalSupply: 10_000,
  network: "Ethereum",
  standard: "ERC-3643",
} as const;

export const tokenizationSteps = [
  "registration",
  "verification",
  "deployment",
  "issuance",
  "distribution",
  "settlement",
  "audit",
] as const;
export type TokenizationStep = (typeof tokenizationSteps)[number];

export function tokenPriceUsd(asset: TokenizedAsset): number {
  return asset.assetValueUsd / asset.totalSupply;
}

/** Clamps any input (NaN, decimals, out of range) to a whole token amount in [1, supply]. */
export function clampTokens(value: number, asset: TokenizedAsset): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(asset.totalSupply, Math.max(1, Math.round(value)));
}

export interface Stake {
  tokens: number;
  /** Theoretical share of the asset, 0–100. */
  sharePct: number;
  /** Notional value at issuance price, in USD. */
  valueUsd: number;
}

export function computeStake(tokens: number, asset: TokenizedAsset): Stake {
  const amount = clampTokens(tokens, asset);
  return {
    tokens: amount,
    sharePct: (amount / asset.totalSupply) * 100,
    valueUsd: amount * tokenPriceUsd(asset),
  };
}

/**
 * Deterministic pseudo-hash (FNV-1a, hex) used only to illustrate an audit trail.
 * Not cryptographic.
 */
export function illustrativeHash(input: string, length = 16): string {
  let out = "";
  let seed = 0x811c9dc5;
  while (out.length < length) {
    for (let i = 0; i < input.length; i++) {
      seed ^= input.charCodeAt(i) + out.length;
      seed = Math.imul(seed, 0x01000193) >>> 0;
    }
    out += seed.toString(16).padStart(8, "0");
  }
  return out.slice(0, length);
}
