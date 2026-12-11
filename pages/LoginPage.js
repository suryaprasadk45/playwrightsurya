class LoginPage {
  constructor(page) {
    this.page = page; // Keep the browser tab.
  }

  async open() {
    // Open the login page.
    await this.page.goto(
      'https://rahulshettyacademy.com/client/#/auth/login'
    );
  }

  async login(email, password) {
    // Enter login details and click Login.
    await this.page.getByPlaceholder('email@example.com').fill(email);
    await this.page.getByPlaceholder('enter your passsword').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}

module.exports = { LoginPage };