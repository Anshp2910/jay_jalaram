const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('http://localhost:3000/dashboard');
  await page.waitForLoadState('networkidle');

  const html = await page.content();
  fs.writeFileSync(path.join('screenshots', 'dashboard-full.html'), html);
  console.log('HTML saved to screenshots/dashboard-full.html');
  await browser.close();
})();