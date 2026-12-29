import { test, expect, type Page } from '@playwright/test';

const PRODUCTS = [
  { id: 1, title: 'Test Product A', price: 10, image: '' },
  { id: 2, title: 'Test Product B', price: 20, image: '' },
];

async function openApp(page: Page) {
  await page.route('**/products*', (route) => route.fulfill({ json: PRODUCTS }));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForLoadState('networkidle');
}

test.describe('Mini-shop', () => {
  test('add to cart updates count', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/iu })
      .first()
      .click();
    await expect(page.getByTestId('cart-flyout')).toContainText('Cart (1)');
  });

  test('change quantity updates total', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/iu })
      .first()
      .click();

    await page.getByRole('button', { name: /toggle cart/iu }).click();

    await page.getByRole('button', { name: '+' }).first().click();
    await expect(page.getByTestId('qty-1')).toHaveText('2');
    await expect(page.getByTestId('cart-total')).toContainText('$20.00');
  });

  test('cart persists across navigation', async ({ page }) => {
    await openApp(page);
    await page
      .getByRole('button', { name: /add to cart/iu })
      .first()
      .click();

    await page.goto('/about');
    await page.goto('/');

    await page.getByRole('button', { name: /toggle cart/iu }).click();
    await expect(page.getByTestId('cart-flyout')).toContainText('Cart (1)');
  });

  test('theme toggle changes html attribute', async ({ page }) => {
    await openApp(page);
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /toggle theme/iu }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
