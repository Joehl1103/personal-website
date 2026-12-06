import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  page.goto("/blog");
  await page.locator(".blog-links a.blog-list-element").first().click()
})

test("post", async ({ page }) => {
  await expect(page.locator(".post-header > *")).toHaveCount(3);
  await expect(page.locator(".post-content")).not.toBeEmpty();
  await expect(page.locator(".view-on")).toHaveCount(1);
})
