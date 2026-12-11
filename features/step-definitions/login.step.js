const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../../pages/LoginPage');

// Open the login page.
Given('the user is on the login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

// Enter your practice account details and click Login.
When('the user logs in with valid credentials', async function () {
  await this.loginPage.login('suryaprasad.qa@gmail.com', 'Tester@123');
  //await this.loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
});

// Check that sign-in worked.
Then('the product page should be displayed', async function () {
  await this.page.getByText('Sign Out').waitFor();
});
