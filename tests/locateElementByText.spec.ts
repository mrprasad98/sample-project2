import {test, expect} from '@playwright/test';

test('Locate element by text', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  const isVisible = await page.getByText('Log in to Facebook').isVisible();
   expect(isVisible).toBe(true);
});

test('Click on Image', async ({ page }) => {
  await page.goto('https://www.wakefit.co/');
  await page.getByAltText('Living Made Easy Sale mattress').click();
   
});