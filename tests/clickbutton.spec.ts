import {test, expect} from '@playwright/test';

test('click on button', async({page}) => {
  await page.goto('https://www.facebook.com/');
  await page.getByRole('textbox',{name:'email'}).fill('raju');
  await page.getByRole('textbox',{name:'password'}).fill('12345');
  await page.getByRole('link',{name:'Forgotten password?'}).click();
  await page.getByRole('textbox', {name:'Mobile number or email address'}).fill('raju1');    
  await page.getByRole('button', {name:'Continue'}).click();
  await page.getByRole('button', {name:'Not you?'}).click();
});