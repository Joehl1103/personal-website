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

  async function openPageWithImages(page){
    await page.getByRole("link", { name: "A journey up and down the stack"}).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A journey up and down the stack");
  }

  async function openDialog(page){
    const postImageColumn = page.locator(".post-image-column");
    const firstRow = postImageColumn.locator(".post-image-row").first();
    await firstRow.getByRole("img").first().click();
  }

  test('dialog opens image that is larger than the one displayed on the page', async ({ page }) => {
    await openPageWithImages(page);
    const postImageColumn = page.locator(".post-image-column");
    const firstRow = postImageColumn.locator(".post-image-row").first();
    let naturalWidth;
    await firstRow.evaluate((el) => {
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
  })

  test("clicking on close closes the dialog", async ({ page }) => {
    await openPageWithImages(page);
    await openDialog(page);
    await page.locator(".child-div").getByRole("button").click()
    expect(page.getByTestId("child")).not.toBeVisible()
  })

  test("clicking outside dialog closes dialog", async ({ page }) => {
    await openPageWithImages(page);
    await openDialog(page);
    const dialog = page.locator("dialog[open]")
    const box = await dialog.boundingBox()
    await page.mouse.click(box.x / 2, box.y + box.height / 2)
    await expect(dialog.getByTestId("child")).not.toBeVisible()
  })
})
