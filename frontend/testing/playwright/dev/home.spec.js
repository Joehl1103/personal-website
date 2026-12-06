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
  await expect(page.locator(".home-recents")).toHaveCount(0);
  await expect(page.locator(".home-stack-category")).toHaveCount(6);
  await expect(page.locator(".social-home")).not.toBeEmpty();
});

test("about and stack sections stay centered", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const selector of [".home-text", ".home-stack"]) {
      const section = page.locator(selector);
      await expect(section).toHaveCSS("text-align", "center");
      const delta = await section.evaluate((el) => {
        const sectionBox = el.getBoundingClientRect();
        const content = document.getElementById("content").getBoundingClientRect();
        return Math.abs(
          sectionBox.left +
            sectionBox.width / 2 -
            (content.left + content.width / 2)
        );
      });
      expect(delta).toBeLessThan(1);
    }
  }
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
