class EmployeePage {
  constructor(page) {
    this.page = page;
  }

  async openListing() {
    await this.page.getByRole('link', { name: 'Employee', exact: true }).click();
    await this.page.getByRole('link', { name: 'Employees', exact: true }).click();
  }

  async listingVisible() {
    return this.page.getByText('Employees', { exact: true }).first().isVisible();
  }

  async filtersVisible() {
    return this.page.getByRole('button', { name: /Filter|Filters/i }).isVisible();
  }
}

module.exports = { EmployeePage };
