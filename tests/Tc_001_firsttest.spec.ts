//start
import { test } from "@playwright/test"

test("test browser", async ({ page }) =>{

    await page.goto("https://www.google.com/")
})