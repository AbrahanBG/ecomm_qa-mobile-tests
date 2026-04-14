class NavigationBar {
  // Locators
  get homeTab() { return $('~home-tab'); }
  get exploreTab() { return $('~explore-tab'); }
  get cartTab() { return $('~cart-tab'); }
  get myAccountTab() { return $('~my-account-tab'); }

  // Métodos
  async tapHome() {
    await this.homeTab.click();
  }

  async tapExplore() {
    await this.exploreTab.click();
  }

  async tapCart() {
    await this.cartTab.click();
  }

  async tapMyAccount() {
    await this.myAccountTab.click();
  }
}

export default new NavigationBar();
