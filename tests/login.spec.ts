import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  // buka website saucedemo
  await page.goto('https://www.saucedemo.com/');

  // isi username & password
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // klik login
  await page.getByRole('button', { name: 'Login' }).click();

  // verifikasi berhasil login (URL berubah ke inventory)
  await expect(page).toHaveURL(/.*inventory/);

  // verifikasi ada teks produk
  await expect(page.getByText('Products')).toBeVisible();
});