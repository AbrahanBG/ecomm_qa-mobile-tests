class PLPPage {
  // Locators
  get plpScreen() { return $('~plp-screen'); }
  get productList() { return $$('~product-card'); }
  get filterButton() { return $('~filter-button'); }
  get filterPanel() { return $('~filter-panel'); }
  get applyFilterButton() { return $('~apply-filter'); }
  get activeFilterBadge() { return $('~active-filter-badge'); }
  get listIcon() { return $('~list-add-icon'); }
  get wishlistIcon() { return $('~wishlist-icon'); }
  get createListPopup() { return $('~create-list-popup'); }
  get createListButton() { return $('~create-list-button'); }

  // Métodos
  async waitForPLP() {
    await this.plpScreen.waitForDisplayed();
  }

  async selectProduct(index: number = 0) {
    const products = await this.productList;
    await products[index].click();
  }

  async addToCartFromPLP(index: number = 0) {
    const addButtons = await $$('~plp-add-to-cart');
    await addButtons[index].click();
  }

  async tapFilter() {
    await this.filterButton.click();
  }

  async applyFilter() {
    await this.applyFilterButton.click();
  }

  async isFilterActive(): Promise<boolean> {
    return await this.activeFilterBadge.isDisplayed();
  }

  async tapListIcon(productIndex: number = 0) {
    const icons = await $$('~list-add-icon');
    await icons[productIndex].click();
  }

  async tapWishlistIcon(productIndex: number = 0) {
    const icons = await $$('~wishlist-icon');
    await icons[productIndex].click();
  }

  async tapCreateList() {
    await this.createListButton.click();
  }

  async getProductPrice(index: number = 0): Promise<string> {
    const prices = await $$('~product-price');
    return await prices[index].getText();
  }

  async getProductRibbon(index: number = 0): Promise<string> {
    const ribbons = await $$('~product-ribbon');
    return await ribbons[index].getText();
  }

  async getPromoIcon(index: number = 0) {
    const promos = await $$('~promo-icon');
    return promos[index];
  }

  async getStoreOnlyLabel(index: number = 0) {
    const labels = await $$('~store-only-label');
    return labels[index];
  }

  async getComboPrice(index: number = 0): Promise<string> {
    const comboPrices = await $$('~combo-price');
    return await comboPrices[index].getText();
  }

  async getMeasurementUnit(index: number = 0): Promise<string> {
    const units = await $$('~measurement-unit');
    return await units[index].getText();
  }
}

export default new PLPPage();
