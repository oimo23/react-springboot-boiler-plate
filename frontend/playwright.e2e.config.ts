import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
  },
  webServer: {
    command: 'VITE_API_BASE_URL=http://localhost:18080 npm run dev -- --host localhost --port 5173',
    url: 'http://localhost:5173/login',
    timeout: 120_000,
    reuseExistingServer: true,
  },
})
