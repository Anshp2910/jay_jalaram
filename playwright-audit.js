import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

async function auditDashboard() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Set hash to dashboard
  await page.goto('http://localhost:3000');
  await page.evaluate(() => {
    window.location.hash = '#/dashboard';
  });

  // Wait for the page to load
  await page.waitForLoadState('networkidle');

  const widths = [320, 768, 1440];
  const results = {};

  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    await page.waitForTimeout(1000); // allow any animations

    const screenshotPath = path.join('screenshots', `dashboard-${width}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    results[width] = screenshotPath;
    console.log(`Screenshot saved: ${screenshotPath}`);
  }

  await browser.close();
  fs.writeFileSync('screenshots/audit-summary.json', JSON.stringify(results, null, 2));
  console.log('Audit summary written to screenshots/audit-summary.json');
}

auditDashboard().catch(console.error);