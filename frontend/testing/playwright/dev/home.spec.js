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

  await expect(homeText.locator("h3")).toHaveCount(3);
  await expect(homeText.locator("p")).toHaveCount(2);
  const socialLinks = page.locator(".social-home socials-component a");
  await expect(socialLinks).toHaveCount(3);
  await expect(socialLinks.nth(0)).toHaveAttribute("href", "https://www.linkedin.com/in/jkhloomis/");
  await expect(socialLinks.nth(1)).toHaveAttribute("href", "https://x.com/JosephLoom30487");
  await expect(socialLinks.nth(2)).toHaveAttribute("href", "https://github.com/Joehl1103");
})

test("footer renders social links", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer-component");
  const socialLinks = footer.getByTestId("footer-socials").getByRole("link");

  await expect(footer.locator(".footer")).toBeVisible();
  await expect(socialLinks).toHaveCount(3);
  await expect(socialLinks.nth(2)).toHaveAttribute("href", "https://github.com/Joehl1103");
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
