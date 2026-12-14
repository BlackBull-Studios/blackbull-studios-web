import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test("validates on the client", async ({ page }) => {
    await page.goto("/en#contact");
    await page.getByRole("button", { name: "Send inquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Tell us a bit more (at least 20 characters).")).toBeVisible();
  });

  test("reports that sending is unavailable without credentials", async ({ page }) => {
    await page.goto("/es#contact");
    await page.getByLabel(/^Nombre/).fill("Ada Lovelace");
    await page.getByLabel(/^Email/).fill("ada@example.com");
    await page.getByLabel(/^Tipo de proyecto/).selectOption("fintech");
    await page.getByLabel(/^Mensaje/).fill("Necesitamos una infraestructura de pagos para LATAM.");
    await page.waitForTimeout(3100); // minimum human fill time
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    await expect(page.getByRole("status")).toContainText("no está disponible");
  });

  test("API validates on the server and rejects bots", async ({ request }) => {
    const invalid = await request.post("/api/contact", {
      data: {
        name: "",
        email: "x",
        projectType: "nope",
        message: "",
        website: "",
        startedAt: Date.now() - 10_000,
      },
    });
    expect(invalid.status()).toBe(422);
    expect((await invalid.json()).status).toBe("invalid");

    const bot = await request.post("/api/contact", {
      data: { name: "Bot", website: "http://spam", startedAt: Date.now() - 10_000 },
    });
    expect(bot.status()).toBe(400);
    expect((await bot.json()).status).toBe("spam");
  });
});
