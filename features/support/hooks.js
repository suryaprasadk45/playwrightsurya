
const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
require('dotenv').config();

setDefaultTimeout(30000);

Before(async function () {
  this.browser = await chromium.launch({
    headless: !!process.env.CI
  });

  this.page = await this.browser.newPage();
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});
