class DevicePage {
  constructor(page) {
    this.page = page;
  }

  async openListing() {
    await this.page.getByRole('link', { name: 'Device', exact: true }).click();
  }

  async listingVisible() {
    return this.page.getByText('Device', { exact: true }).first().isVisible();
  }

  async filtersVisible() {
    return this.page.getByRole('button', { name: /Filter|Filters/i }).isVisible();
  }
}

module.exports = { DevicePage };
