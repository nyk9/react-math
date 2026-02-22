import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  // CI では 1 worker、ローカルでは並列実行
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    // 事前に `bun run dev` でサーバーが起動していることを前提
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // テスト前に dev サーバーを自動起動
  webServer: {
    command: 'bun run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
