import { test, expect } from '@playwright/test';

// ============================================
// ĐỔI EMAIL VÀ PASSWORD CỦA BẠN Ở ĐÂY
// ============================================
const EMAIL    = 'admin@socialloft.com';
const PASSWORD = '123456';
// ============================================

test('Đăng nhập thành công', async ({ page }) => {
  await page.goto('https://stage.shaunsocial.com/php82/shaun1n69/login');

  await page.getByPlaceholder('Email or username').fill(EMAIL);
  await page.locator('input[type="password"]').fill(PASSWORD);
  await page.locator('button.btn-primary').click();

  await expect(page).not.toHaveURL(/login/);
});

test('Đăng nhập thất bại - sai mật khẩu', async ({ page }) => {
  await page.goto('https://stage.shaunsocial.com/php82/shaun1n69/login');

  await page.getByPlaceholder('Email or username').fill(EMAIL);
  await page.locator('input[type="password"]').fill('sai-mat-khau-123');
  await page.locator('button.btn-primary').click();

  // Kiểm tra toast lỗi hiện ra
  await expect(page.locator('.p-toast-detail')).toBeVisible();
  await expect(page.locator('.p-toast-detail')).toContainText('incorrect');
});

test('Đăng nhập thất bại - bỏ trống email và password', async ({ page }) => {
  await page.goto('https://stage.shaunsocial.com/php82/shaun1n69/login');

  await page.locator('button.btn-primary').click();

  await expect(page).toHaveURL(/login/);
});
