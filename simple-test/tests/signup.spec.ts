import { test, expect } from '@playwright/test';

// ============================================
// THÔNG TIN ĐĂNG KÝ - ĐỔI THEO Ý BẠN
// ============================================
const NAME     = 'Test User';
const USERNAME = 'testuser123';
const EMAIL    = 'testuser123@gmail.com';
const PASSWORD = 'Test@12345';
// ============================================

test('Đăng ký thành công', async ({ page }) => {
  await page.goto('https://stage.shaunsocial.com/php82/shaun1n69/signup');

  await page.locator('input[placeholder="Name"]').first().fill(NAME);
  await page.locator('input[placeholder="Username"]').first().fill(USERNAME);
  await page.locator('input[placeholder="Email"]').first().fill(EMAIL);
  await page.locator('input[type="password"]').first().fill(PASSWORD);
  await page.locator('button.btn-primary').click();

  // Sau khi đăng ký thành công sẽ thoát khỏi trang signup
  await expect(page).not.toHaveURL(/signup/);
});