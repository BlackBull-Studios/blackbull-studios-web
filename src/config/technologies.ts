import {
  siApachekafka,
  siDocker,
  siGithubactions,
  siGo,
  siKotlin,
  siKubernetes,
  siMysql,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siTerraform,
  siTypescript,
} from "simple-icons";

/**
 * Technology marks come from Simple Icons (CC0 SVG data). Trademarks belong to their owners
 * and are used nominatively. Marks Simple Icons does not distribute (AWS, DynamoDB) are
 * rendered as typographic monograms instead.
 */
export type TechGroup = "languages" | "frameworks" | "data" | "cloud";

export interface Technology {
  name: string;
  group: TechGroup;
  /** SVG path in a 24×24 viewBox, or null for a monogram. */
  path: string | null;
  monogram?: string;
}

export const techGroups: readonly TechGroup[] = ["languages", "frameworks", "data", "cloud"];

export const technologies: readonly Technology[] = [
  { name: "Java", group: "languages", path: siOpenjdk.path },
  { name: "Kotlin", group: "languages", path: siKotlin.path },
  { name: "Go", group: "languages", path: siGo.path },
  { name: "Python", group: "languages", path: siPython.path },
  { name: "TypeScript", group: "languages", path: siTypescript.path },
  { name: "Spring Boot", group: "frameworks", path: siSpringboot.path },
  { name: "React", group: "frameworks", path: siReact.path },
  { name: "Next.js", group: "frameworks", path: siNextdotjs.path },
  { name: "PostgreSQL", group: "data", path: siPostgresql.path },
  { name: "MySQL", group: "data", path: siMysql.path },
  { name: "Redis", group: "data", path: siRedis.path },
  { name: "DynamoDB", group: "data", path: null, monogram: "DDB" },
  { name: "Kafka", group: "data", path: siApachekafka.path },
  { name: "AWS", group: "cloud", path: null, monogram: "AWS" },
  { name: "Docker", group: "cloud", path: siDocker.path },
  { name: "Kubernetes", group: "cloud", path: siKubernetes.path },
  { name: "Terraform", group: "cloud", path: siTerraform.path },
  { name: "GitHub Actions", group: "cloud", path: siGithubactions.path },
];
