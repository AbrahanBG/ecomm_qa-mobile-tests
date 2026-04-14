class CreateAccountPage {
  // Locators
  get createAccountScreen() { return $('~create-account-screen'); }
  get nameInput() { return $('~name-input'); }
  get lastNameInput() { return $('~last-name-input'); }
  get emailInput() { return $('~register-email-input'); }
  get passwordInput() { return $('~register-password-input'); }
  get confirmPasswordInput() { return $('~confirm-password-input'); }
  get createButton() { return $('~create-account-submit'); }
  get accountCreatedSuccess() { return $('~account-created-success'); }

  // Métodos
  async waitForCreateAccountScreen() {
    await this.createAccountScreen.waitForDisplayed();
  }

  async enterName(name: string) {
    await this.nameInput.setValue(name);
  }

  async enterLastName(lastName: string) {
    await this.lastNameInput.setValue(lastName);
  }

  async enterEmail(email: string) {
    await this.emailInput.setValue(email);
  }

  async enterPassword(password: string) {
    await this.passwordInput.setValue(password);
  }

  async enterConfirmPassword(password: string) {
    await this.confirmPasswordInput.setValue(password);
  }

  async tapCreate() {
    await this.createButton.click();
  }

  async fillAndSubmit(name: string, lastName: string, email: string, password: string) {
    await this.enterName(name);
    await this.enterLastName(lastName);
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.enterConfirmPassword(password);
    await this.tapCreate();
  }
}

export default new CreateAccountPage();
