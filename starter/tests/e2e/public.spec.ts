import { expect, test } from "@playwright/test";

test("landing page shows the offer and leads to sign up", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#pricing")).toBeVisible();
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const width = await page.evaluate(() => window.innerWidth);
  expect(scrollWidth).toBeLessThanOrEqual(width);
  await page.getByRole("link", { name: /start/i }).first().click();
  await expect(page).toHaveURL(/\/signup/);
});

test("app area is protected", async ({ page }) => {
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login/);
});

test("legal pages exist", async ({ page }) => {
  for (const path of ["/terms", "/privacy", "/contact"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
  }
});
