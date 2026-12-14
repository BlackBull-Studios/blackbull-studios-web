import { describe, expect, it } from "vitest";
import { mainNav, sectionIds } from "@/config/navigation";
import { techGroups, technologies } from "@/config/technologies";

describe("content config", () => {
  it("lists every required technology with a mark or monogram", () => {
    const required = [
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
    expect(technologies.map((t) => t.name).sort()).toEqual([...required].sort());
    for (const tech of technologies) {
      expect(tech.path ?? tech.monogram).toBeTruthy();
      expect(techGroups).toContain(tech.group);
    }
  });

  it("navigates to existing section ids", () => {
    const ids = Object.values(sectionIds);
    for (const item of mainNav) expect(ids).toContain(item.id);
  });
});
