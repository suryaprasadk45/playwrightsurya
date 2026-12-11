const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');

// Log in before this scenario.
Given('the user is logged in', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();

  // Use the same practice-account details as your login step.
  await this.loginPage.login('suryaprasad.qa@gmail.com', 'Tester@123');
  //await this.loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
});

// Add the product named in the feature file.
When('the user adds {string} to the cart', async function (productName) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.addToCart(productName);
});

// Open the cart and check that the product is listed.
Then('the cart should contain {string}', async function (productName) {
  await this.page.locator('li button').filter({ hasText: 'Cart' }).click();
  await this.page.getByText(productName).waitFor();
  });

// Complete checkout and place the order.
When('the user completes checkout with valid details', async function () {
  const checkoutPage = new CheckoutPage(this.page);
  await checkoutPage.placeOrder();
});

// Check that the confirmation appears.
Then('the order confirmation should be displayed', async function () {
  await this.page.getByText('Thankyou for the order.').waitFor();
});