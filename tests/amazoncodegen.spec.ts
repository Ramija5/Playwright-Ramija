// use npx playwright codegen to run codegen to record video in browser and locator generates
//npx playwright codegen url
//npx playwright codegen --output=acgn.spec.ts https://www.amazon.in/ 
//npx playwright codegen -o or --output= tests/aman.spec.ts https://www.amazon.in/
//codegen




import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await expect(page.getByRole('searchbox', { name: 'Search Amazon.in' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('dress');
  await page.getByRole('button', { name: 'dresses for women western' }).click();
  const getItTodayFilter = page.getByRole('link', {
    name: /Apply the filter Get It Today/,
  });
  if (await getItTodayFilter.count()) {
    await getItTodayFilter.click();
  } else {
    console.info('Get It Today filter is not available for these search results; continuing without it.');
  }

  const productLink = page.locator('a[href*="/dp/"]:visible').first();
  await expect(productLink).toBeVisible();
  const productPagePromise = page.waitForEvent('popup');
  await productLink.click();
  const productPage = await productPagePromise;

  const addToCartButton = productPage.getByRole('button', { name: /Add to Cart/i }).first();
  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();

  await expect(productPage.locator('#nav-cart')).toHaveAttribute(
    'aria-label',
    /[1-9]\d* items? in cart/i,
  );
  await productPage.goto('https://www.amazon.in/gp/cart/view.html');
  await expect(productPage.getByRole('heading', { name: 'Your Amazon Cart is empty' })).toBeHidden();
  await productPage.getByRole('button', { name: /Proceed to Buy/i }).click();
});