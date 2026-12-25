import { defineConfig, devices } from '@playwright/test';
import { cucumberReporter, defineBddProject } from 'playwright-bdd';

const channel = process.env.PW_CHANNEL;
const steps = ['steps/*.ts', 'support/fixtures.ts'];
const ui = { features: 'features/ui/*.feature', steps };

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['json', { outputFile: 'reports/results.json' }],
    cucumberReporter('html', { outputFile: 'reports/index.html' }),
  ],
  use: { baseURL: 'http://127.0.0.1:4180', trace: 'retain-on-failure', screenshot: 'only-on-failure', channel },
  projects: [
    // API scenarios never open a browser.
    { ...defineBddProject({ name: 'api', features: 'features/api/*.feature', steps }) },
    { ...defineBddProject({ name: 'desktop', ...ui }), use: { ...devices['Desktop Chrome'], channel } },
    { ...defineBddProject({ name: 'mobile', ...ui }), use: { ...devices['Pixel 7'], channel } },
  ],
  webServer: { command: 'node app/server.js', url: 'http://127.0.0.1:4180', reuseExistingServer: !process.env.CI },
});
