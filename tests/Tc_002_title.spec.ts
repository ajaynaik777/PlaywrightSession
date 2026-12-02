import {test, expect} from "@playwright/test"

test("test title validation and url ", async ({page}) =>{
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
    await expect(page).toHaveURL("https://www.google.com/")
})