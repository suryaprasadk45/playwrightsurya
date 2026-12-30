const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert');
const { LoginPage } = require('../../pages/LoginPage');
const { CompanyPage } = require('../../pages/CompanyPage');

Given('I am signed in to Company module', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open(process.env.BASE_URL || 'https://biotime.mx');
  await this.loginPage.enterIdentity(process.env.TEST_USERNAME, process.env.TEST_COMPANY);
  await this.loginPage.verifyCompany();
  await this.loginPage.submitPassword(process.env.TEST_PASSWORD);
});

When('I open the company module', async function () {
  this.companyPage = new CompanyPage(this.page);
  await this.companyPage.openDepartmentList();
});

Then('company and department information should be available', async function () {
  assert.ok(await this.companyPage.departmentListingVisible(), 'Department listing is not visible');
  assert.ok(await this.companyPage.departmentTableVisible(), 'Department table is not visible');
});

Then('department listing controls should be available', async function () {
  assert.ok(await this.companyPage.filterControlsVisible(), 'Department filter controls are missing');
  assert.ok(await this.companyPage.addControlVisible(), 'Department Add control is missing');
});
