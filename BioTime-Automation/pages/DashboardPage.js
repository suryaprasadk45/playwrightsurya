class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async refresh() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  async titleVisible() {
    return this.page.getByText('Dashboard', { exact: true }).first().isVisible();
  }

  async contentAvailable() {
    return (await this.page.locator('body').innerText()).trim().length > 0;
  }

  async textVisible(text) {
    return this.page.getByText(text, { exact: true }).first().isVisible();
  }

  async attendanceWidgetsVisible() {
    return await this.textVisible('Total Employee') &&
      await this.textVisible('On Time') &&
      await this.textVisible('Absent') &&
      await this.textVisible('Late Arrival');
  }

  async monitoringSectionsVisible() {
    return await this.textVisible('Present Check In Staff (% & Qty)') &&
      await this.textVisible('Absent Staff No Check In (% & Qty)') &&
      await this.textVisible('Real Time Monitoring');
  }
}

module.exports = { DashboardPage };
