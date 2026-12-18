import { expect, test } from "@playwright/test";

test.describe("digital assets section", () => {
  test("tokenization demo is labelled fictional and computes a theoretical share", async ({
    page,
  }) => {
    await page.goto("/en");
    const section = page.locator("#digital-assets");
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "Engineering the future of digital ownership.",
    );
    await expect(section.getByRole("note")).toContainText("Fictional demonstration");
    await expect(section.getByRole("note")).toContainText("not an investment offer");

    const amount = section.getByRole("spinbutton", { name: "Select an amount of tokens" });
    await amount.fill("1000");
    await expect(section.getByTestId("stake-share")).toHaveText("10%");
    await expect(section).toContainText("$50,000");

    await section.getByRole("button", { name: "Next step" }).click();
    await expect(section.getByText("Step 2 of 7")).toBeVisible();
    await section.getByRole("button", { name: /^7\. Immutable Audit Trail/ }).click();
    await expect(section.getByRole("heading", { name: "Immutable Audit Trail" })).toBeVisible();
    await expect(section.getByRole("button", { name: "Next step" })).toBeDisabled();
  });

  test("labs show both research products and the stack shows three tiers", async ({ page }) => {
    await page.goto("/es");
    const labs = page.locator("#labs");
    await expect(labs.getByRole("heading", { name: "BlackBull Ledger" })).toBeAttached();
    await expect(labs.getByRole("heading", { name: "BlackBull Assets" })).toBeAttached();
    await expect(labs.getByRole("heading", { name: "StrongSoul" })).toBeAttached();
    await expect(labs.getByRole("img", { name: "StrongSoul by BlackBull Studios" })).toBeVisible();
    await expect(labs.getByRole("link", { name: /Ver CodeReviewer/ })).toHaveAttribute(
      "href",
      "https://strongsoul.blackbull-studios.com/es#codereviewer",
    );
    const tech = page.locator("#technologies");
    for (const tier of ["Core Expertise", "Integration Capabilities", "Research & Development"]) {
      await expect(tech.getByRole("heading", { level: 3, name: tier })).toBeAttached();
    }
  });
});
