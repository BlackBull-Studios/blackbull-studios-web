import { describe, expect, it } from "vitest";
import en from "../messages/en.json";
import es from "../messages/es.json";
import { labProjects } from "@/config/labs";
import { processSteps } from "@/config/process";
import { serviceIds } from "@/config/services";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function shape(value: Json, path = ""): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k));
  }
  return [path];
}

describe("translations", () => {
  it("EN and ES have exactly the same keys and array lengths", () => {
    expect(shape(es as Json).sort()).toEqual(shape(en as Json).sort());
  });

  it("have no empty strings", () => {
    const empty = (v: Json): boolean =>
      typeof v === "string"
        ? v.trim() === ""
        : Array.isArray(v)
          ? v.some(empty)
          : v && typeof v === "object"
            ? Object.values(v).some(empty)
            : false;
    expect(empty(en as Json)).toBe(false);
    expect(empty(es as Json)).toBe(false);
  });

  it("cover every configured service, lab and process step", () => {
    for (const id of serviceIds) expect(en.Services.items[id].bullets.length).toBeGreaterThan(0);
    for (const lab of labProjects) expect(en.Labs.items[lab.id].name).toBeTruthy();
    for (const step of processSteps) expect(es.Process.steps[step].title).toBeTruthy();
  });

  it("keep the required hero copy", () => {
    expect(`${en.Hero.titleLine1} ${en.Hero.titleLine2} ${en.Hero.titleAccent}`).toBe(
      "We build what others imagine.",
    );
    expect(`${es.Hero.titleLine1} ${es.Hero.titleLine2} ${es.Hero.titleAccent}`).toBe(
      "Construimos lo que otros imaginan.",
    );
  });
});
