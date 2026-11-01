import { test } from '@playwright/test';

const BASE = 'http://localhost:5173';
const SCREENSHOT_DIR = 'test-results/M6_screenshots';

// Take screenshots at each required viewport size for the report
test('screenshot homepage 1440x900', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/homepage-1440x900.png`, fullPage: false });
});

test('screenshot homepage 1366x768', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/homepage-1366x768.png`, fullPage: false });
});

test('screenshot homepage 768x1024', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/homepage-768x1024.png`, fullPage: false });
});

test('screenshot homepage 375x667', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/homepage-375x667.png`, fullPage: false });
});

test('screenshot debate 04 1440x900', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/#results/04`);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/debate-04-1440x900.png`, fullPage: false });
});

test('screenshot debate 02 375x667', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(`${BASE}/#results/02`);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/debate-02-375x667.png`, fullPage: false });
});
