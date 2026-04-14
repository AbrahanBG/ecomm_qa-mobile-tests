class OnboardingPage {
  // Locators
  get onboardingScreen() { return $('~onboarding-screen'); }
  get loginButton() { return $('~onboarding-login-button'); }
  get nextButton() { return $('~onboarding-next'); }
  get skipButton() { return $('~onboarding-skip'); }

  // Métodos
  async waitForOnboarding() {
    await this.onboardingScreen.waitForDisplayed();
  }

  async tapLogin() {
    await this.loginButton.click();
  }

  async tapNext() {
    await this.nextButton.click();
  }

  async tapSkip() {
    await this.skipButton.click();
  }
}

export default new OnboardingPage();
