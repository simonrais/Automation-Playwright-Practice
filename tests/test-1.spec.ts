import { test, expect } from '@playwright/test';

test('community', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Community' }).click();
  await page.getByLabel('Docs sidebar').getByRole('link', { name: 'Ambassadors' }).click();
  await page.getByRole('heading', { name: 'Ambassadors', exact: true }).click();
  await expect(page.locator('div').filter({ hasText: /^Andrew KnightNorth CarolinaUSAEnglish$/ }).nth(1)).toBeVisible();
  await page.getByRole('link', { name: 'Previous « Welcome' }).click();
});