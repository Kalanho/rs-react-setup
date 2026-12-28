import { test, expect, type Page } from '@playwright/test';

const PRODUCTS = [
  { id: 1, title: 'Test Product A', price: 10, image: '' },
  { id: 2, title: 'Test Product B', price: 20, image: '' },
];

async function openApp(page: Page) {
  await page.route('**/products', (route) => route.fulfill({ json: PRODUCTS }));
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
}

test.describe('Mini-shop', () => {
  test('add to cart updates count', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/i })
      .first()
      .click();
    await expect(page.getByTestId('cart-flyout')).toContainText('Cart (1)');
  });

  test('change quantity updates total', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/i })
      .first()
      .click();
    await page.getByRole('button', { name: '+' }).click();
    await expect(page.getByTestId('qty-1')).toHaveText('2');
    await expect(page.getByTestId('cart-total')).toContainText('$20.00');
  });

  test('cart persists across navigation', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/i })
      .first()
      .click();
    await page.getByRole('link', { name: /about/i }).click();
    await page.getByRole('link', { name: /catalog/i }).click();
    await expect(page.getByTestId('cart-flyout')).toContainText('Cart (1)');
  });

  test('theme toggle changes html attribute', async ({ page }) => {
    await openApp(page);
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /toggle theme/i }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
