const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
require('dotenv').config(); // Load values from .env.

setDefaultTimeout(30000); // Give each step up to 30 seconds.

Before(async function () {
  this.browser = await chromium.launch({ headless: false }); // Open browser.
  this.page = await this.browser.newPage(); // Open a tab.
});

After(async function () {
  await this.browser.close(); // Close browser.
});