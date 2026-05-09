import { test, expect } from '@playwright/test';

test.describe('EPAM website navigation', () => {
  test('should open Client Work page from Services menu', async ({ page }) => {
    await test.step('Navigate to EPAM homepage', async () => {
      await page.goto('https://www.epam.com/');
      await expect(page).toHaveURL('https://www.epam.com/');
    });

    await test.step('Select Services from the header menu', async () => {
      await page.getByRole('link', { name: 'Services' }).click();
      await expect(page).toHaveURL(/\/services/);
    });

    await test.step('Click Explore Our Client Work link', async () => {
      await page.getByRole('link', { name: /Explore Our Client Work/i }).click();
      await expect(page).toHaveURL(/\/services\/client-work/);
    });

    await test.step('Verify Client Work text is visible', async () => {
      await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
    });
  });
});