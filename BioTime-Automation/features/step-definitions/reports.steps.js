const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');
const { ReportsPage } = require('../../pages/ReportsPage');

Given('I am signed in to Reports module', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');
  await this.loginPage.enterIdentity(process.env.TEST_USERNAME, process.env.TEST_COMPANY);
  await this.loginPage.verifyCompany();
  await this.loginPage.submitPassword(process.env.TEST_PASSWORD);
});

When('I open the reports module', async function () {
  this.reportsPage = new ReportsPage(this.page);
  await this.reportsPage.openListing();
});

Then('attendance report options should be available', async function () {
  assert.ok(await this.reportsPage.reportOptionsVisible(), 'Transaction report option is missing');
});

Then('report categories should be available', async function () {
  assert.ok(await this.reportsPage.categoryVisible('Daily Attendance'), 'Daily Attendance report is missing');
  assert.ok(await this.reportsPage.categoryVisible('Attendance Summary'), 'Attendance Summary report is missing');
  assert.ok(await this.reportsPage.categoryVisible('Department Summary'), 'Department Summary report is missing');
});
