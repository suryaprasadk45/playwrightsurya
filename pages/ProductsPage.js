class ProductsPage {
  constructor(page) {
    this.page = page; // Keep the browser tab.
  }

  async addToCart(productName) {
    // Find the product card and click its Add To Cart button.
    await this.page.locator('.card-body').filter({ hasText: productName }).getByText('Add To Cart').click();
  }
}

module.exports = { ProductsPage };