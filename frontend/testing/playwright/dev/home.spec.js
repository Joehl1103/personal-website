import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("home displays main elements", async ({ page }) => {
  await expect(page.locator(".main-headers")).toContainText("Joseph Loomis");
  await expect(page.locator(".home-tagline")).toBeVisible();
  await expect(page.locator(".headshot")).toBeVisible();
  const homeText = page.locator(".home-text");
  await expect(homeText).toBeVisible();
  await expect(homeText).not.toBeEmpty();

  await expect(homeText.locator("h2")).toHaveCount(2);
  await expect(homeText.locator("p")).toHaveCount(3);
  await expect(page.locator(".home-recent-link")).toHaveCount(3);
  await expect(page.locator(".home-stack-category")).toHaveCount(6);
  await expect(page.locator(".social-home")).not.toBeEmpty();
});

test("home heading stays centered above 860px", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/");
  const delta = await page.evaluate(() => {
    const heading = document.querySelector(".main-headers");
    const range = document.createRange();
    range.selectNodeContents(heading);
    const text = range.getBoundingClientRect();
    const content = document.getElementById("content").getBoundingClientRect();
    return Math.abs(
      text.left + text.width / 2 - (content.left + content.width / 2)
    );
  });
  expect(delta).toBeLessThan(1);
});
