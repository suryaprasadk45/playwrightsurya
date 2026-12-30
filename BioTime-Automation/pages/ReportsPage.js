class ReportsPage {
  constructor(page) {
    this.page = page;
  }

  async openListing() {
    await this.page.getByRole('link', { name: 'Reports', exact: true }).click();
    await this.page.getByRole('link', { name: 'Reports', exact: true }).nth(1).click();
  }

  async reportOptionsVisible() {
    return this.page.getByText('Transaction', { exact: true }).isVisible();
  }

  async categoryVisible(name) {
    return this.page.getByText(name, { exact: true }).isVisible();
  }
}

module.exports = { ReportsPage };
