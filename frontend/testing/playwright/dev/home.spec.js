import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("home displays main elements", async ({ page }) => {
  await expect(page.locator(".main-headers")).toContainText("Joseph Loomis");
  await expect(page.locator(".home-tagline")).toHaveText(
    "Software developer building web applications and CRM integrations."
  );
  await expect(page.locator(".headshot")).toBeVisible();
  const homeText = page.locator(".home-text");
  await expect(homeText).toBeVisible();
  await expect(homeText).not.toBeEmpty();
  await expect(homeText.locator("h2")).toHaveCount(2);
  await expect(homeText.locator("p")).toHaveCount(3);
  await expect(page.locator('.home-pointer a[href="/projects"]')).toBeVisible();
  await expect(
    page.locator('.home-pointer a[href="https://github.com/Joehl1103"]')
  ).toBeVisible();
  await expect(page.locator(".social-home")).toHaveCount(0);

  const homeStack = page.locator(".home-stack");
  await expect(homeStack).toBeVisible();
  await expect(homeStack.locator("h2")).toHaveText("Stack");
  await expect(homeStack.locator(".home-stack-category")).toHaveCount(6);
})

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
