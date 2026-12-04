import { test, expect } from '@playwright/test';

test("Verify page title", async ({ page }) => {
    await page.goto("https://pgorantla.blogspot.com/");
    const title = await page.title();
    expect(title).toBe('Software Testing');
    console.log("page title is:", title );
})



