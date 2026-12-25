import { appendFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/**/*.e2e.ts'],
  maxInstances: 1,
  framework: 'mocha',
  mochaOpts: { timeout: 600_000 },
  waitforTimeout: 15_000,
  logLevel: 'warn',
  services: [['appium', { args: { relaxedSecurity: true, log: './results/appium.log' } }]],
  reporters: ['spec'],
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': join(process.cwd(), 'app/demo-store.apk'),
    'appium:appWaitActivity': '*.MainActivity',
    'appium:disableWindowAnimation': true,
    'appium:newCommandTimeout': 240,
    'appium:uiautomator2ServerInstallTimeout': 120_000,
    'appium:adbExecTimeout': 120_000,
  }],
  onPrepare: () => {
    rmSync('./results', { recursive: true, force: true });
    mkdirSync('./results/screenshots', { recursive: true });
  },
  afterTest: async (test, _context, { passed }) => {
    appendFileSync('./results/tests.jsonl', JSON.stringify({ screen: test.parent, title: test.title, passed }) + '\n');
    if (!passed) await driver.saveScreenshot(`./results/screenshots/${test.title.replace(/\W+/g, '-').slice(0, 80)}.png`);
  },
};
