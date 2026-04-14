class SearchPage {
  // Locators
  get searchInput() { return $('~search-input'); }
  get searchSubmitButton() { return $('~search-submit'); }
  get searchSuggestions() { return $('~search-suggestions'); }

  // Métodos
  async enterSearchTerm(term: string) {
    await this.searchInput.setValue(term);
  }

  async submitSearch() {
    await this.searchSubmitButton.click();
  }

  async search(term: string) {
    await this.enterSearchTerm(term);
    await this.submitSearch();
  }
}

export default new SearchPage();
