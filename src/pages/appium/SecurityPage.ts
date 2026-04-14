class SecurityPage {
  // Locators
  get securityScreen() { return $('~security-screen'); }
  get biometricsToggle() { return $('~biometrics-toggle'); }
  get biometricsPopup() { return $('~biometrics-popup'); }

  // Métodos
  async waitForSecurityScreen() {
    await this.securityScreen.waitForDisplayed();
  }

  async tapBiometricsToggle() {
    await this.biometricsToggle.click();
  }

  async isBiometricsPopupDisplayed(): Promise<boolean> {
    return await this.biometricsPopup.isDisplayed();
  }
}

export default new SecurityPage();
