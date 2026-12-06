import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("footer renders social links", async ({ page }) => {
  const footer = page.locator("footer-component");
  const socialLinks = footer.getByTestId("footer-socials").getByRole("link");

  await expect(footer.locator(".footer")).toBeVisible();
  await expect(socialLinks).toHaveCount(4);
  await expect(socialLinks.nth(2)).toHaveAttribute("href", "https://github.com/Joehl1103");
});
