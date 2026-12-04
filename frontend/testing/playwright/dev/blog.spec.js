import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  page.goto("/blog");
})

test("blog home page", async ({ page }) => {
  page.on("console",(msg) => {
    console.log(msg)
  })
  await expect(page.locator(".main-headers")).toContainText("Blog");
  await expect(page.locator(".blog-top > *")).toHaveCount(3);
  await expect(page.locator(".blog-divider")).toBeVisible();
  await expect(await page.locator(".blog-links > *").count()).toBeGreaterThan(0);
  const blogListSubstack = await page.locator(".blog-list-substack > *");
  await expect(blogListSubstack).toHaveCount(2);
  await expect(blogListSubstack.getByText("Substack")).toBeTruthy();
})
