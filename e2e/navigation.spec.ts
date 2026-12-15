import { expect, test } from "@playwright/test";

test.describe("navigation & i18n", () => {
  test("redirects / to a locale based on Accept-Language", async ({ browser }) => {
    const context = await browser.newContext({
      locale: "es-AR",
      extraHTTPHeaders: { "Accept-Language": "es-AR,es;q=0.9" },
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await context.close();
  });

  test("renders the English hero immediately with SEO metadata", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /We build what\s*others imagine\./,
    );
    await expect(page).toHaveTitle(/BlackBull Studios/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
    await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute(
      "href",
      /\/es$/,
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  });

  test("switches language keeping the page", async ({ page, isMobile }) => {
    await page.goto("/en");
    const scope = isMobile ? page.getByRole("dialog", { name: "Menu" }) : page.getByRole("banner");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await scope.getByRole("link", { name: /Español/ }).click();
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /Construimos lo que\s*otros imaginan\./,
    );
  });

  test("hero vertices open the matching practice", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: /^Artificial Intelligence —/ }).click();
    const ai = page.locator("#service-ai");
    await expect(ai).toHaveAttribute("aria-expanded", "true");
    await expect(ai).toBeInViewport();
  });

  test("switching language keeps the scroll position", async ({ page, isMobile }) => {
    await page.goto("/en");
    const scope = isMobile ? page.getByRole("dialog", { name: "Menu" }) : page.getByRole("banner");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await scope.getByRole("link", { name: /Español/ }).click();
    await expect(page).toHaveURL(/\/es$/);
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50);
    await expect(page.locator("#contact")).not.toBeInViewport();
  });

  test("header links scroll to every section", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop navigation");
    await page.goto("/en");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [label, id] of [
      ["Services", "services"],
      ["Products", "labs"],
      ["Technologies", "technologies"],
      ["About us", "about"],
      ["Contact", "contact"],
    ] as const) {
      await nav.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test("unknown paths render a localized 404", async ({ page }) => {
    const response = await page.goto("/es/no-existe");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Esta página no existe." })).toBeVisible();
  });

  test("serves robots and sitemap", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain("Sitemap:");
    const sitemap = await request.get("/sitemap.xml");
    const xml = await sitemap.text();
    expect(xml).toContain("/en</loc>");
    expect(xml).toContain("/es</loc>");
  });
});
