import { test, expect } from "@playwright/test";

test("project component renders its title and code link", async ({ page }) => {
  await page.goto("/projects");
  const project = page.locator("project-component").first();
  const item = project.locator(".project-li");

  await expect(item).toBeVisible();
  await expect(item.locator("b")).toHaveText(/\S/);
  await expect(item.getByRole("link", { name: "Code" })).toHaveAttribute("href", /^https/);
})

test("projects heading stays centered above 860px", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/projects");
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
