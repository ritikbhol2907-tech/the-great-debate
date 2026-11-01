import { defineConfig } from '@playwright/test';
export default defineConfig({
  testMatch: /M6_Screenshots\.spec\.ts/,
  use: {
    baseURL: 'http://localhost:5173',
  },
});
