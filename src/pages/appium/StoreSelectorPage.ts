class StoreSelectorPage {
  // Locators
  get storeSelectorScreen() { return $('~store-selector-screen'); }
  get storeSearchInput() { return $('~store-search-input'); }
  get listViewButton() { return $('~list-view-button'); }
  get storeList() { return $$('~store-item'); }
  get setDefaultStoreButton() { return $('~set-default-store'); }
  get exploreTab() { return $('~explore-tab'); }

  // Métodos
  async waitForStoreSelectorScreen() {
    await this.storeSelectorScreen.waitForDisplayed();
  }

  async tapExploreTab() {
    await this.exploreTab.click();
  }

  async tapStoreSearch() {
    await this.storeSearchInput.click();
  }

  async tapListView() {
    await this.listViewButton.click();
  }

  async selectStore(index: number = 0) {
    const stores = await this.storeList;
    await stores[index].click();
  }

  async tapSetDefaultStore() {
    await this.setDefaultStoreButton.click();
  }
}

export default new StoreSelectorPage();
