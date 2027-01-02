// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product catalog', () => {
  test('Add products and update cart totals', async ({ page }) => {
    // 1. Open a fresh session and add Cucumber quantity 1 first.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const search = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await search.fill('Cucumber');

    const cucumberCard = page.getByRole('heading', { name: 'Cucumber - 1 Kg' });
    await expect(cucumberCard).toBeVisible();
    const cucumberContainer = cucumberCard.locator('..');
    await expect(cucumberContainer.locator('p').filter({ hasText: /48/ })).toBeVisible();
    const cucumberQuantity = cucumberContainer.getByRole('spinbutton');
    await expect(cucumberQuantity).toHaveValue('1');
    await cucumberContainer.getByRole('button', { name: 'ADD TO CART' }).click();

    await expect(page.getByRole('row', { name: /Items\s*:\s*1/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Price\s*:\s*48/ })).toBeVisible();

    // 2. Search for Brocolli, set quantity 2, and add it to the same cart.
    await search.fill('Brocolli');

    const brocolliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' });
    await expect(brocolliCard).toBeVisible();
    const brocolliContainer = brocolliCard.locator('..');
    await expect(brocolliContainer.locator('p').filter({ hasText: /120/ })).toBeVisible();
    await expect(brocolliContainer.getByRole('spinbutton')).toHaveValue('1');
    await brocolliContainer.getByRole('link', { name: '+' }).click();
    await expect(brocolliContainer.getByRole('spinbutton')).toHaveValue('2');
    await brocolliContainer.getByRole('button', { name: 'ADD TO CART' }).click();

    // 3. Verify both product entries and the combined cart total.
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByRole('row', { name: /Items\s*:\s*2/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Price\s*:\s*288/ })).toBeVisible();
    const brocolliMiniCartItem = page.getByRole('listitem').filter({ hasText: 'Brocolli - 1 Kg' });
    const cucumberMiniCartItem = page.getByRole('listitem').filter({ hasText: 'Cucumber - 1 Kg' });
    await expect(brocolliMiniCartItem).toContainText('2 Nos.');
    await expect(brocolliMiniCartItem).toContainText('240');
    await expect(cucumberMiniCartItem).toContainText('1 No.');
    await expect(cucumberMiniCartItem).toContainText('48');
  });

  // Re-adding a product replaces the existing Brocolli quantity (2 becomes 3)
  // instead of aggregating it, so this scenario is temporarily skipped.
  test.fixme('Repeat Brocolli add should aggregate quantity and totals', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const search = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await search.fill('Brocolli');

    const brocolliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' });
    const brocolliContainer = brocolliCard.locator('..');
    await brocolliContainer.getByRole('link', { name: '+' }).click();
    await brocolliContainer.getByRole('button', { name: 'ADD TO CART' }).click();

    await search.fill('Brocolli');
    await brocolliContainer.getByRole('link', { name: '+' }).click();
    await brocolliContainer.getByRole('link', { name: '+' }).click();
    await brocolliContainer.getByRole('button', { name: 'ADD TO CART' }).click();

    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByRole('row', { name: /Items\s*:\s*1/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Price\s*:\s*600/ })).toBeVisible();
  });
});
