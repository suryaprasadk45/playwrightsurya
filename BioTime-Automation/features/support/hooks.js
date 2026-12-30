const { Before, After, BeforeAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

setDefaultTimeout(30 * 1000);

BeforeAll(async function () {
  fs.mkdirSync(path.join(process.cwd(), 'reports'), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'screenshots'), { recursive: true });
});

Before(async function ({ pickle }) {
  this.browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
  this.context = await this.browser.newContext({ viewport: { width: 1280, height: 720 } });
  this.page = await this.context.newPage();
  this.scenarioName = pickle.name;
});

After(async function (scenario) {
  if (scenario.result.status === 'FAILED') {
    const safeName = this.scenarioName.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    const screenshotPath = path.join(process.cwd(), 'screenshots', `${safeName}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    await this.attach(fs.readFileSync(screenshotPath), 'image/png');
  }
  await this.context.close();
  await this.browser.close();
});
