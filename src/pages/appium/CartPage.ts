class CartPage {
  // Locators
  get cartScreen() { return $('~cart-screen'); }
  get cartItems() { return $$('~cart-item'); }
  get homeDeliveryOption() { return $('~home-delivery-option'); }
  get storePickupOption() { return $('~store-pickup-option'); }
  get checkoutButton() { return $('~checkout-button'); }
  get loginButton() { return $('~cart-login-button'); }
  get emptyCartMessage() { return $('~empty-cart'); }

  // Métodos
  async waitForCartScreen() {
    await this.cartScreen.waitForDisplayed();
  }

  async getCartItemCount(): Promise<number> {
    const items = await this.cartItems;
    return items.length;
  }

  async selectHomeDelivery() {
    await this.homeDeliveryOption.click();
  }

  async selectStorePickup() {
    await this.storePickupOption.click();
  }

  async tapCheckout() {
    await this.checkoutButton.click();
  }

  async tapLogin() {
    await this.loginButton.click();
  }

  async isProductInCart(): Promise<boolean> {
    const items = await this.cartItems;
    return items.length > 0;
  }
}

export default new CartPage();
