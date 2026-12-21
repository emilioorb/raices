import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:4173';

export default defineConfig({
  testDir: './e2e',
  forbidOnly: Boolean(process.env['CI']),
  retries: 0,
  use: {
    baseURL: BASE_URL,
    locale: 'es-CR',
    timezoneId: 'America/Costa_Rica',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'tv-chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } } },
    { name: 'tv-edge', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1920, height: 1080 } } },
    { name: 'conduce-360', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 } } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: BASE_URL,
    reuseExistingServer: !process.env['CI'],
  },
});
