import { describe, expect, it } from "vitest";
import { labProjects } from "@/config/labs";
import { mainNav, sectionIds } from "@/config/navigation";
import { serviceIds } from "@/config/services";
import { stack, stackByTier, stackDomains, stackTiers } from "@/config/stack";

const names = (tier: string) => stack.filter((i) => i.tier === tier).map((i) => i.name);

describe("content config", () => {
  it("keeps every existing technology in Core Expertise", () => {
    const existing = [
      "Java",
      "Kotlin",
      "Go",
      "Python",
      "TypeScript",
      "Spring Boot",
      "React",
      "Next.js",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "DynamoDB",
      "Kafka",
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
    ];
    for (const name of existing) expect(names("core")).toContain(name);
  });

  it("classifies the specialised stack as agreed", () => {
    expect(names("core")).toEqual(
      expect.arrayContaining([
        "SQS",
        "SNS",
        "Aurora",
        "TRON",
        "Stablecoin Infrastructure",
        "Amazon QLDB",
      ]),
    );
    expect(names("integration")).toEqual(
      expect.arrayContaining([
        "Privy",
        "Fireblocks",
        "Ethereum",
        "Polygon",
        "AWS KMS",
        "KYC",
        "KYT",
        "AML",
      ]),
    );
    expect(names("research")).toEqual(
      expect.arrayContaining([
        "Solidity",
        "ERC-3643",
        "Chainlink",
        "BlackBull Ledger",
        "BlackBull Assets",
      ]),
    );
    expect(stack.find((i) => i.name === "Amazon QLDB")?.note).toBe("discontinued");
  });

  it("lists each technology once, in a valid tier and domain", () => {
    const all = stack.map((i) => i.name);
    expect(new Set(all).size).toBe(all.length);
    for (const item of stack) {
      expect(stackTiers).toContain(item.tier);
      expect(stackDomains).toContain(item.domain);
    }
  });

  it("groups a tier by domain without losing items", () => {
    for (const tier of stackTiers) {
      const grouped = stackByTier(tier).flatMap((g) => g.items.map((i) => i.name));
      expect(grouped).toEqual(names(tier));
    }
  });

  it("offers both new specialisations and both research products", () => {
    expect(serviceIds).toEqual(expect.arrayContaining(["trust", "tokenization", "fintech"]));
    expect(labProjects.filter((p) => p.status === "research").map((p) => p.id)).toEqual([
      "ledger",
      "assets",
    ]);
    expect(labProjects.map((p) => p.id)).toEqual(
      expect.arrayContaining(["nido", "strongsoul", "openSource"]),
    );
  });

  it("navigates to existing section ids", () => {
    const ids = Object.values(sectionIds);
    for (const item of mainNav) expect(ids).toContain(item.id);
  });
});

describe("hero hotspots and SEO topics", () => {
  it("place every hotspot inside the isotype and link somewhere", async () => {
    const { hotspots } = await import("@/config/hotspots");
    expect(new Set(hotspots.map((h) => h.id)).size).toBe(hotspots.length);
    for (const h of hotspots) {
      expect(h.x).toBeGreaterThanOrEqual(0);
      expect(h.x).toBeLessThanOrEqual(100);
      expect(h.href.startsWith("#")).toBe(true);
    }
  });

  it("declare the requested tokenization keywords", async () => {
    const { seoTopics } = await import("@/config/seo-topics");
    expect(seoTopics).toEqual(
      expect.arrayContaining([
        "RWA Tokenization Development",
        "Real World Asset Tokenization",
        "Stablecoin Infrastructure",
        "Blockchain Software Development",
      ]),
    );
  });
});
