import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/blog");
})

test("blog home page", async ({ page }) => {
  page.on("console",(msg) => {
    console.log(msg)
  })
  await expect(page.locator(".main-headers")).toContainText("Blog");
  await expect(page.locator(".blog-top > *")).toHaveCount(3);
  await expect(page.locator(".blog-divider")).toBeVisible();
  await expect(await page.locator(".blog-links > *").count()).toBeGreaterThan(0);
  const blogListSubstack = page.locator(".blog-list-substack > *");
  await expect(blogListSubstack).toHaveCount(2);
  await expect(blogListSubstack.getByText("Substack")).toBeTruthy();
})

test("blog heading stays centered above 860px", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/blog");
  const delta = await page.evaluate(() => {
    const heading = document.querySelector(".main-headers");
    const range = document.createRange();
    range.selectNodeContents(heading);
    const text = range.getBoundingClientRect();
    const content = document.getElementById("content").getBoundingClientRect();
    return Math.abs((text.left + text.width / 2) - (content.left + content.width / 2));
  });
  expect(delta).toBeLessThan(1);
})

test("renders a blog-list element", async ({ page }) => {
  const element = page.locator("blog-list-element").first();
  const link = element.getByRole("link");
  const title = link.locator(".blog-list-title");
  const date = link.locator(".blog-list-date");

  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /^\/blog\/[^/]+$/);
  await expect(title).toHaveText(/\S/);
  await expect(date).toHaveText(/\S/);
})
