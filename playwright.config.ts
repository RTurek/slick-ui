import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:6007';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] }
  ],
  // Test the static build, because that is what Netlify deploys
  webServer: {
    command: 'npm run build-storybook -- --quiet && http-server static-storybook --port 6007 --silent',
    url: baseURL,
    timeout: 120_000
  }
});
