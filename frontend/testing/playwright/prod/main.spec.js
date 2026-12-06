import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/");
});

test("expect heading nav and footer to be present on every page", async ({
  page,
  baseURL,
}) => {
  const pageData = {
    home: {
      "nav-link": "home-link",
      "header-text": "Joseph Loomis",
      route: "/",
    },
    projects: {
      "nav-link": "projects-link",
      "header-text": "Projects",
      route: "/projects",
    },
    blog: { "nav-link": "blog-link", "header-text": "Blog", route: "/blog" },
  };
  for (const value of Object.values(pageData)) {
    const { "nav-link": navLink, "header-text": headerText, route } = value;
    await page.getByTestId(navLink).click();
    const header = page.getByRole("heading", {
      level: 1,
      name: headerText,
    });
    expect(page.url()).toBe(`${baseURL}${route}`);
    expect(await header.textContent()).toBe(headerText);
    const socialsDiv = page.getByTestId("footer-socials");
    await expect(socialsDiv).toBeVisible();
    const nav = page.getByTestId("navbar");
    await expect(nav).toBeVisible();
  }
});

test("home page has headshot", async ({ page }) => {
  const headshot = page.getByAltText("headshot");
  await expect(headshot).toBeVisible();
});

test("home recents links navigate to blog post", async ({ page }) => {
  const recents = page.locator(".home-recent-link");
  await expect(recents).toHaveCount(3);
  const firstHref = await recents.first().getAttribute("href");
  expect(firstHref).toMatch(/^\/blog\/.+/);
  await recents.first().click();
  await page.waitForURL(/\/blog\/.+/);
  await expect(page.locator(".post-title")).toBeVisible();
});

test("home projects pointer navigates to projects page", async ({
  page,
  baseURL,
}) => {
  await page.locator('.home-pointer a[href="/projects"]').click();
  expect(page.url()).toBe(`${baseURL}/projects`);
  await expect(page.getByRole("heading", { level: 1, name: "Projects" })).toBeVisible();
});

test("all links on projects 200", async ({ page }) => {
  await page.goto("/projects");
  const mainHeader = page.getByTestId("main-header");
  await expect(mainHeader).toHaveText("Projects");
  const content = page.getByTestId("content");
  const allLinks = await content.getByRole("link").all();
  for (const li of allLinks) {
    const text = await li.innerText();
    const href = await li.getAttribute("href");
    if (!href) {
      console.warn(`No link for ${text}`);
    }
    const res = await page.request.get(href);
    expect(res.ok(),`${href} res is not ok.`).toBe(true);
  }
});
