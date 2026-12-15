import { test, expect } from "@playwright/test";

test("home title is the site name", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Joseph Loomis");
});

test("projects title names the projects page", async ({ page }) => {
  await page.goto("/projects");
  await expect(page).toHaveTitle("Projects | Joseph Loomis");
});

test("blog title names the blog", async ({ page }) => {
  await page.goto("/blog");
  await expect(page).toHaveTitle("Blog | Joseph Loomis");
});

test("post title uses the post title", async ({ page }) => {
  await page.goto("/blog/04-2026-12-11-patientor-redux-blog-list");
  await expect(page).toHaveTitle(
    "A journey up and down the stack | Joseph Loomis"
  );
});

test("missing page title names the 404", async ({ page }) => {
  await page.goto("/404");
  await expect(page).toHaveTitle("404 - Page Not Found | Joseph Loomis");
});

test("titles change when moving between pages", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Joseph Loomis");

  await page.getByTestId("blog-link").click();
  await expect(page).toHaveTitle("Blog | Joseph Loomis");

  await page.getByTestId("projects-link").click();
  await expect(page).toHaveTitle("Projects | Joseph Loomis");

  await page.getByTestId("home-link").click();
  await expect(page).toHaveTitle("Joseph Loomis");
});
