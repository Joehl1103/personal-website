import { test, expect } from "@playwright/test";

test.beforeEach(async() => ({ page}) => {
  page.goto("/");
})

test("home displays main elements", async ({ page }) => {
  page.goto("/");
  await expect(page.locator(".main-headers")).toContainText("Home");
  await expect(page.locator(".headshot")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Joseph Loomis" })).toBeVisible();
  const homeText = await page.locator(".home-text");
  await expect(homeText).toBeVisible();
  await expect(homeText).not.toBeEmpty()

  await expect(homeText.locator("h3")).toHaveCount(3);
  await expect(homeText.locator("p")).toHaveCount(2);
  await expect(page.locator(".social-home")).not.toBeEmpty();
})
