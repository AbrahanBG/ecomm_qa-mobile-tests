class AddressPage {
  // Locators
  get addressListScreen() { return $('~address-list-screen'); }
  get addAddressButton() { return $('~add-address-button'); }
  get addressForm() { return $('~address-form'); }
  get streetInput() { return $('~street-input'); }
  get cityInput() { return $('~city-input'); }
  get stateInput() { return $('~state-input'); }
  get zipCodeInput() { return $('~zip-code-input'); }
  get saveButton() { return $('~save-address-button'); }
  get successMessage() { return $('~address-saved-success'); }

  // Métodos
  async waitForAddressList() {
    await this.addressListScreen.waitForDisplayed();
  }

  async tapAddAddress() {
    await this.addAddressButton.click();
  }

  async fillAddressForm(street: string, city: string, state: string, zipCode: string) {
    await this.streetInput.setValue(street);
    await this.cityInput.setValue(city);
    await this.stateInput.setValue(state);
    await this.zipCodeInput.setValue(zipCode);
  }

  async tapSave() {
    await this.saveButton.click();
  }
}

export default new AddressPage();
