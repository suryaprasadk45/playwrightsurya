class CheckoutPage {
  constructor(page) {
    this.page = page; // Save the browser tab.
  }

  async placeOrder() {
    await this.page.locator('li button').filter({ hasText: 'Cart' }).click(); // Open the cart.

    await this.page.getByRole('button', { name: 'Checkout' }).click(); // Go to checkout.

    await this.page.getByPlaceholder('Select Country').pressSequentially('India', { delay: 150 }); // Enter the country.

    await this.page.getByRole('button', { name: 'India' }).nth(1).click(); // Select India from the list.

    await this.page.getByText('Place Order').click(); // Submit the order.
  }
}

module.exports = { CheckoutPage }; // Make this page object available to other files.