import { test, expect } from "@playwright/test";


test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await page.localStorage.clear()
})

const DARK_RGB = "rgb(37, 37, 33)";
const LIGHT_RGB = "rgb(230, 228, 220)";

async function getBackgroundColor(page){
  const content = page.locator('.wrapper');
  return await content.evaluate((el) => {
    return getComputedStyle(el).backgroundColor;
  })
}

async function getAndToggleMode(page){
  const nav = page.getByTestId("navbar");
  const toggleButton = nav.locator(".mode-toggle");
  await toggleButton.click();
}

test.describe("toggle mode", () => {
  test("navigation renders site links", async ({ page }) => {
    const nav = page.getByTestId("navbar");

    await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    await expect(nav.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    await expect(nav.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
  })

  test("page starts on light", async ({ page }) => {
    const content = await page.locator(".wrapper")
    page.on("console",(message)=>{
      console.log(message)
    })
    const bgColor = await content.evaluate(async (el) => {
       return getComputedStyle(el).backgroundColor
    })
    expect(bgColor).toBe(LIGHT_RGB);
  })

  test("toggling switches to dark", async ({ page }) => {
    await getAndToggleMode(page);
    const bgColor = await getBackgroundColor(page);
    expect(bgColor).toBe(DARK_RGB);
  })

  test("toggling multiple times between light and dark maintains color state", async ({ page }) => {
    let i = 0;
    while(i < 4){
      for(const k of [DARK_RGB,LIGHT_RGB]){
        await getAndToggleMode(page);
        const bgColor = await getBackgroundColor(page);
        expect(bgColor).toBe(k);
      }
      i++;
    }
  })
})

