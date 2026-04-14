class ListsPage {
  // Locators
  get listsScreen() { return $('~lists-screen'); }
  get createListButton() { return $('~create-list-button'); }
  get listNameInput() { return $('~list-name-input'); }
  get saveListButton() { return $('~save-list-button'); }
  get listItems() { return $$('~list-item'); }
  get listCreatedSuccess() { return $('~list-created-success'); }

  // Métodos
  async waitForListsScreen() {
    await this.listsScreen.waitForDisplayed();
  }

  async tapCreateList() {
    await this.createListButton.click();
  }

  async enterListName(name: string) {
    await this.listNameInput.setValue(name);
  }

  async tapSaveList() {
    await this.saveListButton.click();
  }

  async createList(name: string) {
    await this.tapCreateList();
    await this.enterListName(name);
    await this.tapSaveList();
  }
}

export default new ListsPage();
