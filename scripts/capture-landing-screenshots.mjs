#!/usr/bin/env node
/**
 * Capture landing page screenshots at key viewport widths.
 * Usage: node scripts/capture-landing-screenshots.mjs [before|after]
 */
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const label = process.argv[2] === "before" ? "landing-before" : "landing-after";
const widths = [320, 375, 414, 768, 1024, 1280, 1440, 1920, 2560, 3840];
const outDir = join(process.cwd(), ".screenshots", label);
const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";

async function main() {
  const { chromium } = await import("playwright");
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    deviceScaleFactor: 1,
    colorScheme: "dark",
  });

  for (const width of widths) {
    const height = width >= 1920 ? 1400 : width >= 768 ? 1200 : 900;
    const page = await context.newPage();
    await page.setViewportSize({ width, height });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const path = join(outDir, `${width}px.png`);
    await page.screenshot({ path, fullPage: true });
    await page.close();
    console.log(`Saved ${path}`);
  }

  await browser.close();
  console.log(`Done — ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
