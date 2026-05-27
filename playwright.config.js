// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  // 1. Встановлюємо загальний таймаут на один тест (30 секунд)
  timeout: 30000,

  expect: {
    // 2. Таймаут на кожну окрему перевірку (5 секунд)
    timeout: 5000,
  },

  use: {
    // 3. Додаємо базовий URL проекту (зміни на той сайт, який будеш тестувати)
    baseURL: 'https://example.com',

    // 4. Налаштовуємо розмір вікна браузера за замовчуванням
    viewport: { width: 1280, height: 720 },

    // 5. Робимо автоматичні скріншоти та відео, ЯКЩО тест упав (дуже допоможе при налагодженні)
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
