class ProfilePage {
  // Locators
  get profilesScreen() { return $('~profiles-screen'); }
  get createProfileButton() { return $('~create-profile-button'); }
  get profileForm() { return $('~profile-form'); }
  get profileNameInput() { return $('~profile-name-input'); }
  get saveProfileButton() { return $('~save-profile-button'); }
  get profileList() { return $$('~profile-item'); }
  get activateProfileButton() { return $('~activate-profile-button'); }
  get profileCreatedSuccess() { return $('~profile-created-success'); }

  // Métodos
  async waitForProfilesScreen() {
    await this.profilesScreen.waitForDisplayed();
  }

  async tapCreateProfile() {
    await this.createProfileButton.click();
  }

  async enterProfileName(name: string) {
    await this.profileNameInput.setValue(name);
  }

  async tapSaveProfile() {
    await this.saveProfileButton.click();
  }

  async selectProfile(index: number = 0) {
    const profiles = await this.profileList;
    await profiles[index].click();
  }

  async tapActivateProfile() {
    await this.activateProfileButton.click();
  }
}

export default new ProfilePage();
