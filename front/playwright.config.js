import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: 'http://127.0.0.1:15173',
    launchOptions: { executablePath: process.env.NAVER_CHROME_EXECUTABLE || undefined },
  },
  reporter: 'list',
});
