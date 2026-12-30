const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');
const { DevicePage } = require('../../pages/DevicePage');

Given('I am signed in to Device module', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');
  await this.loginPage.enterIdentity(process.env.TEST_USERNAME, process.env.TEST_COMPANY);
  await this.loginPage.verifyCompany();
  await this.loginPage.submitPassword(process.env.TEST_PASSWORD);
});

When('I open the device module', async function () {
  this.devicePage = new DevicePage(this.page);
  await this.devicePage.openListing();
});

Then('the device listing should be available', async function () {
  assert.ok(await this.devicePage.listingVisible(), 'Device listing is not visible');
});

Then('device filter controls should be available', async function () {
  assert.ok(await this.devicePage.filtersVisible(), 'Device filter controls are missing');
});
