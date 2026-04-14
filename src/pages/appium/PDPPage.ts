class PDPPage {
  // Locators
  get pdpScreen() { return $('~pdp-screen'); }
  get addToCartButton() { return $('~pdp-add-to-cart'); }
  get wishlistButton() { return $('~pdp-wishlist-button'); }
  get productTitle() { return $('~product-title'); }
  get productPrice() { return $('~product-price'); }

  // Métodos
  async waitForPDP() {
    await this.pdpScreen.waitForDisplayed();
  }

  async tapAddToCart() {
    await this.addToCartButton.click();
  }

  async tapWishlist() {
    await this.wishlistButton.click();
  }

  async getProductTitle(): Promise<string> {
    return await this.productTitle.getText();
  }

  async getProductPrice(): Promise<string> {
    return await this.productPrice.getText();
  }
}

export default new PDPPage();
