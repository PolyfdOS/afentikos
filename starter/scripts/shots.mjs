// Screenshots of key pages on phone and desktop for the design review: npm run shots [path ...]
import { chromium, devices } from "@playwright/test";
import fs from "node:fs";

const base = process.env.BASE_URL ?? `http://localhost:${process.env.PORT ?? "3000"}`;
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/login", "/signup"];
fs.mkdirSync("shots", { recursive: true });
const browser = await chromium.launch();
for (const [name, opts] of [["phone", devices["iPhone 13"]], ["desktop", { viewport: { width: 1440, height: 900 } }]]) {
  const page = await (await browser.newContext(opts)).newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    const file = `shots/${name}${p === "/" ? "-home" : p.replaceAll("/", "-")}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
}
await browser.close();
