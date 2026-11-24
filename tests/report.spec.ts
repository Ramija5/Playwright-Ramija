// use npx playwright test --reporter=list or go to config
//reporter:[['html','list']],
//line- npx playwright test --reporter=line 
//dot - npx playwright test --reporter=dot
//html - npx playwright show-report
//json - ['json',{outputFile:'results.json'}] -npx playwright test
//junit - ['junit',{outputFile:'results.xml'}] -npx playwright test


import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await expect(page.getByRole('searchbox', { name: 'Search Amazon.in' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('dress');
  await page.getByRole('button', { name: 'dresses for women western' }).click();
  await page.getByRole('link', { name: 'Apply the filter Get It Today' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.locator('.a-link-normal', { hasText: 'Get It Today' }).first().click();
  const page1 = await page1Promise;
  await page.locator('#a-autoid-91-announce').click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Go to Cart' }).click();
  await page.getByRole('button', { name: 'Proceed to Buy Buy Amazon' }).click();
});