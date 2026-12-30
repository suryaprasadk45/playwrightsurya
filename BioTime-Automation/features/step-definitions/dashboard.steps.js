const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');

async function signInToBioTime(world) {
  world.loginPage = new LoginPage(world.page);
  await world.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');

  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;
  const company = process.env.TEST_COMPANY;
  assert.ok(username && password && company,
    'Set TEST_USERNAME, TEST_PASSWORD, and TEST_COMPANY in the environment');

  await world.loginPage.enterIdentity(username, company);
  await world.loginPage.verifyCompany();
  await world.loginPage.submitPassword(password);

  try {
    await world.page.waitForURL(
      (url) => url.hostname.includes('.biotime.mx') &&
        url.pathname === '/' &&
        !url.pathname.includes('/accounts/check_pwd'),
      { timeout: 15000 }
    );
  } catch (error) {
    const bodyText = await world.page.locator('body').innerText();
    throw new Error(`Login did not reach the dashboard. URL: ${world.page.url()}. Body: ${bodyText.slice(0, 500)}`);
  }
}

Given('I am signed in to BioTime', async function () {
  await signInToBioTime(this);
});

When('I open the dashboard', async function () {
  this.dashboardPage = new DashboardPage(this.page);
  await this.dashboardPage.open();
});

Then('the dashboard title should be visible', async function () {
  assert.ok(await this.dashboardPage.titleVisible(), 'Dashboard title is not visible');
});

Then('the dashboard should show attendance summary widgets', async function () {
  assert.ok(await this.dashboardPage.attendanceWidgetsVisible(),
    'Employee, On Time, Absent, or Late Arrival widget is missing');
});

Then('the dashboard should show charts or monitoring sections', async function () {
  assert.ok(await this.dashboardPage.monitoringSectionsVisible(),
    'Dashboard chart or Real Time Monitoring section is missing');
});

When('I refresh the dashboard', async function () {
  this.dashboardPage = new DashboardPage(this.page);
  await this.dashboardPage.refresh();
});

Then('the dashboard should remain available', async function () {
  assert.ok(await this.dashboardPage.contentAvailable(), 'Dashboard unavailable after refresh');
});
