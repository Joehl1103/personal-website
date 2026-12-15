import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    page.goto("/blog");
  })


test.describe("general post", () => {
  test("post", async ({ page }) => {
    await page.locator(".blog-links a.blog-list-element").first().click()
    await expect(page.locator(".post-header > *")).toHaveCount(3);
    await expect(page.locator(".post-content")).not.toBeEmpty();
    await expect(page.locator(".view-on")).toHaveCount(1);
  })
})


test.describe("dialog",() => {
  test.only('dialog opens image that is larger than the one displayed on the page', async ({ page }) => {
    page.on('console',(content)=>{
      console.log(content)
    })
    await page.getByRole("link", { name: "A journey up and down the stack"}).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A journey up and down the stack");
    const postImageColumn = page.locator(".post-image-column");
    const firstRow = postImageColumn.locator(".post-image-row").first();
    let naturalWidth;
    await firstRow.evaluate((el) => {
      console.log(el.role)
      if(el.role === "img"){
        naturalWidth = el.naturalWidth
      }
    })
    await firstRow.getByRole("img").first().click();
    const imgDiv = page.locator(".child-div")
    imgDiv.evaluate((el) => {
      if(el.role === "img"){
        expect(el.naturalWidth).toBeGreaterThan(naturalWidth)
      }
    })
    await imgDiv.getByRole("button").click()
    await expect(page.getByTestId("child")).not.toBeVisible()
  })
})
