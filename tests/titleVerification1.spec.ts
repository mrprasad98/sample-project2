import {test, expect} from '@playwright/test';

test('Verify title of the page', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/tests/app.html');
  await page.getByTitle('Home page link').click();  
})