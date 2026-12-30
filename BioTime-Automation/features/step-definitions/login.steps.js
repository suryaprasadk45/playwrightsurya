const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');

Given('I am on the BioTime login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');
});

When('I leave the login fields empty and verify the company', async function () {
  await this.loginPage.verifyCompany();
});

Then('the required fields should remain invalid', async function () {
  assert.ok(await this.loginPage.requiredFieldsInvalid() >= 2, 'Both required fields should be invalid');
});

When('I enter an unknown employee ID and company name', async function (table) {
  const values = Object.fromEntries(table.raw());
  await this.loginPage.enterIdentity(values.username, values.companyName);
});

When('I verify the company', async function () {
  await this.loginPage.verifyCompany();
});

Then('login should fail with an error or remain on the login page', async function () {
  await this.page.waitForTimeout(1500);
  const url = this.page.url();
  assert.ok(url.includes('/login') || (await this.loginPage.hasError()),
    `Unexpected navigation: ${url}`);
});

When('I enter authorized test credentials', async function () {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;
  const company = process.env.TEST_COMPANY;
  assert.ok(username && password && company, 'Set TEST_USERNAME, TEST_PASSWORD, and TEST_COMPANY in .env');
  await this.loginPage.enterIdentity(username, company);
});

Then('I should be signed in', async function () {
  await this.loginPage.submitPassword(process.env.TEST_PASSWORD);
  try {
    await this.page.waitForURL(
      (url) => url.hostname.includes('.biotime.mx') &&
        url.pathname === '/' &&
        !url.pathname.includes('/accounts/check_pwd'),
      { timeout: 15000 }
    );
  } catch (error) {
    const bodyText = await this.page.locator('body').innerText();
    throw new Error(`Login did not reach the dashboard. URL: ${this.page.url()}. Body: ${bodyText.slice(0, 500)}`);
  }
  assert.equal(await this.page.title(), 'BioTime Cloud');
});
