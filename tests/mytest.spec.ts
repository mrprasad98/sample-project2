import { test, expect } from '@playwright/test';

test('Verify page title', async ({ page }) => {
    await page.goto('https://www.facebook.com/');
    const title1 = await page.title();
    expect(title1).toBe('Facebook');

})