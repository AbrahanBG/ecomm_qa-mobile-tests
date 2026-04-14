class CheckoutPage {
  // Locators
  get checkoutScreen() { return $('~checkout-screen'); }
  get payWithCardOption() { return $('~pay-with-card'); }
  get payWithOxxoOption() { return $('~pay-with-oxxo'); }
  get payWithPaypalOption() { return $('~pay-with-paypal'); }
  get payWithTransferOption() { return $('~pay-with-transfer'); }
  get payInStoreOption() { return $('~pay-in-store'); }
  get payButton() { return $('~pay-button'); }
  get cardNumberInput() { return $('~card-number-input'); }
  get cardExpiryInput() { return $('~card-expiry-input'); }
  get cardCvvInput() { return $('~card-cvv-input'); }
  get orderConfirmation() { return $('~order-confirmation'); }
  get transferScreen() { return $('~transfer-screen'); }
  get completeTransferButton() { return $('~complete-transfer'); }
  get thankYouPage() { return $('~thank-you-page'); }

  // Métodos
  async waitForCheckoutScreen() {
    await this.checkoutScreen.waitForDisplayed();
  }

  async selectPayWithCard() {
    await this.payWithCardOption.click();
  }

  async selectPayWithOxxo() {
    await this.payWithOxxoOption.click();
  }

  async selectPayWithPaypal() {
    await this.payWithPaypalOption.click();
  }

  async selectPayWithTransfer() {
    await this.payWithTransferOption.click();
  }

  async selectPayInStore() {
    await this.payInStoreOption.click();
  }

  async enterCardDetails(cardNumber: string, expiry: string, cvv: string) {
    await this.cardNumberInput.setValue(cardNumber);
    await this.cardExpiryInput.setValue(expiry);
    await this.cardCvvInput.setValue(cvv);
  }

  async tapPay() {
    await this.payButton.click();
  }

  async completeTransfer() {
    await this.completeTransferButton.click();
  }

  async waitForOrderConfirmation() {
    await this.orderConfirmation.waitForDisplayed();
  }

  async waitForThankYouPage() {
    await this.thankYouPage.waitForDisplayed();
  }
}

export default new CheckoutPage();
