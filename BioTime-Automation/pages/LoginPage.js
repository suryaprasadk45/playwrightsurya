class LoginPage {
  constructor(page) {
    this.page = page;
  }

  usernameInput() {
    return this.page.locator('#username');
  }

  companyInput() {
    return this.page.locator('#company_name');
  }

  verifyCompanyButton() {
    return this.page.getByRole('button', {
      name: /verify company|verificar empresa/i,
    });
  }

  passwordInput() {
    return this.page.locator('#password, input[name="password"], input[type="password"]').first();
  }

  async open(baseUrl) {
    await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async enterIdentity(username, companyName) {
    await this.usernameInput().fill(username);
    await this.companyInput().fill(companyName);
  }

  async verifyCompany() {
    await this.verifyCompanyButton().click();
  }

  async requiredFieldsInvalid() {
    return this.page.evaluate(() =>
      Array.from(document.querySelectorAll('input[required]'))
        .filter((input) => !input.checkValidity()).length
    );
  }

  async submitPassword(password) {
    await this.passwordInput().waitFor({ state: 'visible', timeout: 10000 });
    await this.passwordInput().fill(password);

    const privacyCheckbox = this.page.locator('#termsCheckbox');
    if (await privacyCheckbox.isVisible().catch(() => false) &&
        !(await privacyCheckbox.isChecked())) {
      await privacyCheckbox.check();
    }

    await this.page.getByRole('button', {
      name: /sign in|login|submit|iniciar sesi[oó]n/i,
    }).first().click();
  }

  async hasError() {
    const text = await this.page.locator('body').innerText();
    return /invalid|incorrect|not found|does not exist|error/i.test(text);
  }
}

module.exports = { LoginPage };
