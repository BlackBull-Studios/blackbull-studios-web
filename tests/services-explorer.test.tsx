import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ServicesExplorer } from "@/components/sections/services-explorer";

beforeAll(() => {
  vi.stubGlobal(
    "matchMedia",
    vi
      .fn()
      .mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
  );
});

const items = [
  {
    id: "software" as const,
    title: "Software Engineering",
    summary: "s1",
    bullets: ["APIs and integrations"],
  },
  {
    id: "ai" as const,
    title: "Artificial Intelligence",
    summary: "s2",
    bullets: ["Intelligent agents"],
  },
];

describe("ServicesExplorer", () => {
  it("expands the first practice and switches on click", async () => {
    const user = userEvent.setup();
    render(
      <ServicesExplorer
        items={items}
        listLabel="Practice areas"
        ctaLabel="Discuss"
        ctaHref="#contact"
      />,
    );
    const software = screen.getByRole("button", { name: /Software Engineering/ });
    const ai = screen.getByRole("button", { name: /Artificial Intelligence/ });
    expect(software).toHaveAttribute("aria-expanded", "true");
    expect(ai).toHaveAttribute("aria-expanded", "false");

    await user.click(ai);
    expect(ai).toHaveAttribute("aria-expanded", "true");
    expect(software).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByText("Intelligent agents").length).toBeGreaterThan(0);
  });
});
