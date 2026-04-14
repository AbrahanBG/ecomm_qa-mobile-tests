class MyAccountPage {
  // Locators
  get myAccountScreen() { return $('~my-account-screen'); }
  get loginButton() { return $('~account-login-button'); }
  get addressesOption() { return $('~my-addresses'); }
  get notificationsOption() { return $('~notifications-center'); }
  get listsOption() { return $('~my-lists'); }
  get ordersOption() { return $('~my-orders'); }
  get profilesOption() { return $('~my-purchase-profiles'); }
  get privacySecurityOption() { return $('~privacy-security'); }
  get loggedInUserLabel() { return $('~logged-in-user'); }

  // Métodos
  async waitForMyAccountScreen() {
    await this.myAccountScreen.waitForDisplayed();
  }

  async tapLogin() {
    await this.loginButton.click();
  }

  async tapAddresses() {
    await this.addressesOption.click();
  }

  async tapNotifications() {
    await this.notificationsOption.click();
  }

  async tapLists() {
    await this.listsOption.click();
  }

  async tapOrders() {
    await this.ordersOption.click();
  }

  async tapProfiles() {
    await this.profilesOption.click();
  }

  async tapPrivacySecurity() {
    await this.privacySecurityOption.click();
  }

  async isUserLoggedIn(): Promise<boolean> {
    return await this.loggedInUserLabel.isDisplayed();
  }
}

export default new MyAccountPage();
