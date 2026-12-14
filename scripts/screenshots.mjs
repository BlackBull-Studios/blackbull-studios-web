// Captures full-page and per-section screenshots for visual QA.
// Usage: node scripts/screenshots.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const outDir = process.argv[3] ?? "docs/screenshots";
const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 820, height: 1180 },
  mobile: { width: 390, height: 844 },
};
const sections = ["top", "services", "labs", "technologies", "process", "about", "contact"];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const locale of ["en", "es"]) {
  for (const [name, viewport] of Object.entries(viewports)) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: name === "desktop" ? 1 : 2,
      isMobile: name === "mobile",
      hasTouch: name !== "desktop",
    });
    const page = await context.newPage();
    await page.goto(`${baseUrl}/${locale}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2600); // hero construction animation

    // Hero viewport shot first.
    await page.screenshot({ path: `${outDir}/${locale}-${name}-hero.png` });

    // Scroll through to trigger reveal animations.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += Math.round(viewport.height * 0.6)) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(900);

    if (process.env.SECTIONS) {
      // Fixed header would be stitched into tall element captures; hide it for section shots.
      const style = await page.addStyleTag({ content: "header{visibility:hidden!important}" });
      for (const id of sections) {
        const el = page.locator(`#${id}`);
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        await el.screenshot({ path: `${outDir}/${locale}-${name}-section-${id}.png` });
      }
      await style.evaluate((node) => node.remove());
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${outDir}/${locale}-${name}-full.png`, fullPage: true });
    if (name === "mobile") {
      await page.getByRole("button", { name: /menu|menú/i }).click();
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${outDir}/${locale}-mobile-menu.png` });
    }
    await context.close();
    console.log(`captured ${locale} ${name}`);
  }
}
await browser.close();
