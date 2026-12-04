import { test, expect } from "@playwright/test";


test.beforeEach(async ({ page }) => {
  page.localStorage.clear()
})

test.describe("toggle mode", () => {
  test.only("page starts on dark", async ({ page }) => {
    const content = page.getById("content")
    console.log(content)
  })
})

