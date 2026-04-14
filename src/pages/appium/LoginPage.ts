class LoginPage {
  // Locators
  get loginScreen() { return $('~login-screen'); }
  get emailInput() { return $('~email-input'); }
  get passwordInput() { return $('~password-input'); }
  get continueButton() { return $('~continue-button'); }
  get createAccountButton() { return $('~create-account-button'); }
  get resendCodeButton() { return $('~resend-code-button'); }
  get forgotPasswordButton() { return $('~forgot-password-button'); }

  // Métodos
  async waitForLoginScreen() {
    await this.loginScreen.waitForDisplayed();
  }

  async enterEmail(email: string) {
    await this.emailInput.setValue(email);
  }

  async enterPassword(password: string) {
    await this.passwordInput.setValue(password);
  }

  async tapContinue() {
    await this.continueButton.click();
  }

  async login(email: string, password: string) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.tapContinue();
  }

  async tapCreateAccount() {
    await this.createAccountButton.click();
  }

  async tapResendCode() {
    await this.resendCodeButton.click();
  }

  async tapForgotPassword() {
    await this.forgotPasswordButton.click();
  }
}

export default new LoginPage();
