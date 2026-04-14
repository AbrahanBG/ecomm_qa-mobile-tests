class HomePage {
  // Locators
  get homeScreen() { return $('~home-screen'); }
  get loginButton() { return $('~login-button'); }
  get searchBar() { return $('~search-bar'); }
  get cartIcon() { return $('~cart-icon'); }
  get cartBadge() { return $('~cart-badge'); }
  get menuButton() { return $('~menu-button'); }
  get notificationsIcon() { return $('~notifications-icon'); }
  get locationPermissionAllow() { return $('~allow-location'); }

  // Métodos
  async waitForHomeScreen() {
    await this.homeScreen.waitForDisplayed();
  }

  async tapLogin() {
    await this.loginButton.click();
  }

  async tapSearchBar() {
    await this.searchBar.click();
  }

  async tapCartIcon() {
    await this.cartIcon.click();
  }

  async getCartBadgeCount(): Promise<string> {
    return await this.cartBadge.getText();
  }

  async tapMenu() {
    await this.menuButton.click();
  }

  async tapNotificationsIcon() {
    await this.notificationsIcon.click();
  }

  async allowLocationPermission() {
    await this.locationPermissionAllow.click();
  }

  async addToCartFromHome(productIndex: number = 0) {
    const addButtons = await $$('~add-to-cart-button');
    await addButtons[productIndex].click();
  }
}

export default new HomePage();
