# Test Login Đơn Giản

## Cài đặt (chỉ làm 1 lần)

```
npm install
npx playwright install chromium
```

## Trước khi chạy

Mở file `tests/login.spec.ts`, sửa 2 dòng này:

```
const EMAIL    = 'your@email.com';   // ← email của bạn
const PASSWORD = 'yourpassword';     // ← password của bạn
```

## Chạy test

```
npm test
```

Hoặc muốn xem Chrome mở lên chạy:

```
npm run test:headed
```
