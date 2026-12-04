import { test, expect, Locator } from '@playwright/test';

test('Form Automation Test', async ({ page }) => {
    // Navigate to the form page  
    page.goto('https://testautomationpractice.blogspot.com/');

    // Fill out the form fields

    await page.getByRole('textbox', { name: 'Enter Name' }).fill('John');
    await page.getByRole('textbox', { name: 'Enter EMail' }).fill('raju@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('123456');
    await page.getByRole('textbox', { name: 'Address:' }).fill('123 Main St');

    let maleRadioButton: Locator = page.locator('#male');
    await expect(maleRadioButton).toBeVisible();
    await expect(maleRadioButton).toBeEnabled();
    expect(await maleRadioButton.isChecked()).toBe(false);
    await maleRadioButton.check();
    await page.getByLabel('Sunday').check();

    await page.waitForTimeout(3000);

    //await page.locator('#sunday').check();


});