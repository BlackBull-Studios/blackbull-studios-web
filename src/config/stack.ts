import {
  siApachekafka,
  siChainlink,
  siDocker,
  siEthereum,
  siGithubactions,
  siGo,
  siKotlin,
  siKubernetes,
  siMysql,
  siNextdotjs,
  siOpenjdk,
  siOpenzeppelin,
  siPolygon,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRust,
  siSolana,
  siSolidity,
  siSpringboot,
  siTerraform,
  siTypescript,
} from "simple-icons";

/**
 * Single source of truth for the technology stack.
 *
 * Every entry belongs to exactly one tier. To reflect new team experience, move the entry
 * to another tier here — the Technologies section, its counts and the tests follow.
 *
 * - core: production systems the team has designed, built and operated.
 * - integration: platforms and patterns the team architects and integrates. These are
 *   technical integrations, never official commercial partnerships.
 * - research: technology roadmap, researched and prototyped in BlackBull Labs. Never
 *   presented as proven experience.
 *
 * Marks come from Simple Icons (CC0). Trademarks belong to their owners and are used
 * nominatively; entries without a mark render as text.
 */
export const stackTiers = ["core", "integration", "research"] as const;
export type StackTier = (typeof stackTiers)[number];

export const stackDomains = [
  "engineering",
  "data",
  "cloud",
  "finance",
  "networks",
  "custody",
  "trust",
  "compliance",
  "contracts",
  "standards",
  "oracles",
  "products",
] as const;
export type StackDomain = (typeof stackDomains)[number];

export interface StackItem {
  name: string;
  tier: StackTier;
  domain: StackDomain;
  /** SVG path (24×24) from Simple Icons, when the brand publishes one. */
  path?: string;
  /** Translation key under `Technologies.notes`, shown next to the name. */
  note?: "discontinued";
}

export const stack: readonly StackItem[] = [
  // ── Core Expertise ───────────────────────────────────────────────
  { name: "Java", tier: "core", domain: "engineering", path: siOpenjdk.path },
  { name: "Kotlin", tier: "core", domain: "engineering", path: siKotlin.path },
  { name: "Go", tier: "core", domain: "engineering", path: siGo.path },
  { name: "Python", tier: "core", domain: "engineering", path: siPython.path },
  { name: "TypeScript", tier: "core", domain: "engineering", path: siTypescript.path },
  { name: "Spring Boot", tier: "core", domain: "engineering", path: siSpringboot.path },
  { name: "React", tier: "core", domain: "engineering", path: siReact.path },
  { name: "Next.js", tier: "core", domain: "engineering", path: siNextdotjs.path },
  { name: "PostgreSQL", tier: "core", domain: "data", path: siPostgresql.path },
  { name: "MySQL", tier: "core", domain: "data", path: siMysql.path },
  { name: "Aurora", tier: "core", domain: "data" },
  { name: "DynamoDB", tier: "core", domain: "data" },
  { name: "Redis", tier: "core", domain: "data", path: siRedis.path },
  { name: "Kafka", tier: "core", domain: "data", path: siApachekafka.path },
  { name: "SQS", tier: "core", domain: "data" },
  { name: "SNS", tier: "core", domain: "data" },
  { name: "AWS", tier: "core", domain: "cloud" },
  { name: "Docker", tier: "core", domain: "cloud", path: siDocker.path },
  { name: "Kubernetes", tier: "core", domain: "cloud", path: siKubernetes.path },
  { name: "Terraform", tier: "core", domain: "cloud", path: siTerraform.path },
  { name: "GitHub Actions", tier: "core", domain: "cloud", path: siGithubactions.path },
  { name: "Financial Infrastructure", tier: "core", domain: "finance" },
  { name: "Payment Orchestration", tier: "core", domain: "finance" },
  { name: "Financial Transaction Processing", tier: "core", domain: "finance" },
  { name: "Transaction Reconciliation", tier: "core", domain: "finance" },
  { name: "Digital Asset Operations", tier: "core", domain: "finance" },
  { name: "Stablecoin Infrastructure", tier: "core", domain: "finance" },
  { name: "Blockchain Transaction Processing", tier: "core", domain: "finance" },
  { name: "TRON", tier: "core", domain: "finance" },
  { name: "Immutable Ledger Architecture", tier: "core", domain: "finance" },
  { name: "Amazon QLDB", tier: "core", domain: "finance", note: "discontinued" },

  // ── Integration Capabilities ─────────────────────────────────────
  { name: "Ethereum", tier: "integration", domain: "networks", path: siEthereum.path },
  { name: "Polygon", tier: "integration", domain: "networks", path: siPolygon.path },
  { name: "Privy", tier: "integration", domain: "custody" },
  { name: "Fireblocks", tier: "integration", domain: "custody" },
  { name: "Wallet Infrastructure", tier: "integration", domain: "custody" },
  { name: "AWS KMS", tier: "integration", domain: "trust" },
  { name: "Amazon S3 Object Lock", tier: "integration", domain: "trust" },
  { name: "Cryptographic Hashing", tier: "integration", domain: "trust" },
  { name: "Digital Signatures", tier: "integration", domain: "trust" },
  { name: "Event Sourcing", tier: "integration", domain: "trust" },
  { name: "On-chain / Off-chain Integration", tier: "integration", domain: "compliance" },
  { name: "KYC", tier: "integration", domain: "compliance" },
  { name: "KYT", tier: "integration", domain: "compliance" },
  { name: "AML", tier: "integration", domain: "compliance" },

  // ── Research & Development ───────────────────────────────────────
  { name: "Solidity", tier: "research", domain: "contracts", path: siSolidity.path },
  { name: "Rust for Smart Contracts", tier: "research", domain: "contracts", path: siRust.path },
  { name: "OpenZeppelin", tier: "research", domain: "contracts", path: siOpenzeppelin.path },
  { name: "Foundry", tier: "research", domain: "contracts" },
  { name: "Hardhat", tier: "research", domain: "contracts" },
  { name: "Slither", tier: "research", domain: "contracts" },
  { name: "Solana", tier: "research", domain: "networks", path: siSolana.path },
  { name: "Base", tier: "research", domain: "networks" },
  { name: "Hyperledger", tier: "research", domain: "networks" },
  { name: "ERC-20", tier: "research", domain: "standards" },
  { name: "ERC-721", tier: "research", domain: "standards" },
  { name: "ERC-1155", tier: "research", domain: "standards" },
  { name: "ERC-3643", tier: "research", domain: "standards" },
  { name: "ERC-4626", tier: "research", domain: "standards" },
  { name: "Chainlink", tier: "research", domain: "oracles", path: siChainlink.path },
  { name: "Proof of Reserve", tier: "research", domain: "oracles" },
  { name: "Tokenized Real World Assets", tier: "research", domain: "products" },
  { name: "Tokenized Funds", tier: "research", domain: "products" },
  { name: "Decentralized Finance", tier: "research", domain: "products" },
  { name: "BlackBull Ledger", tier: "research", domain: "products" },
  { name: "BlackBull Assets", tier: "research", domain: "products" },
];

/** Items of a tier grouped by domain, preserving the declared order. */
export function stackByTier(tier: StackTier): Array<{ domain: StackDomain; items: StackItem[] }> {
  const groups = new Map<StackDomain, StackItem[]>();
  for (const item of stack) {
    if (item.tier !== tier) continue;
    const list = groups.get(item.domain) ?? [];
    list.push(item);
    groups.set(item.domain, list);
  }
  return [...groups].map(([domain, items]) => ({ domain, items }));
}
