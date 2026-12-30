class CompanyPage {
  constructor(page) {
    this.page = page;
  }

  companyMenu() {
    return this.page.getByRole('link', { name: 'Company', exact: true });
  }

  async openDepartmentList() {
    await this.companyMenu().click();
    await this.page.getByRole('link', { name: /Company Structure/i }).click();
    await this.page.getByRole('link', { name: 'Department', exact: true }).click();
  }

  async departmentListingVisible() {
    return this.page.getByText('Department', { exact: true }).last().isVisible();
  }

  async departmentTableVisible() {
    return this.page.getByRole('table').last().isVisible();
  }

  async filterControlsVisible() {
    return this.page.getByRole('button', { name: /Filter|Filters/i }).isVisible();
  }

  async addControlVisible() {
    return this.page.getByText('Add', { exact: true }).first().isVisible();
  }
}

module.exports = { CompanyPage };
