const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');
const { EmployeePage } = require('../../pages/EmployeePage');

Given('I am signed in to Employee module', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');
  await this.loginPage.enterIdentity(process.env.TEST_USERNAME, process.env.TEST_COMPANY);
  await this.loginPage.verifyCompany();
  await this.loginPage.submitPassword(process.env.TEST_PASSWORD);
});

When('I open the employee module', async function () {
  this.employeePage = new EmployeePage(this.page);
  await this.employeePage.openListing();
});

Then('the employee listing should be available', async function () {
  assert.ok(await this.employeePage.listingVisible(), 'Employee listing is not visible');
});

Then('employee filter controls should be available', async function () {
  assert.ok(await this.employeePage.filtersVisible(), 'Employee filter controls are missing');
});
