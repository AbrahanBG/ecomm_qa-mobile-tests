class NotificationsPage {
  // Locators
  get notificationsScreen() { return $('~notifications-screen'); }
  get notificationsList() { return $$('~notification-item'); }

  // Métodos
  async waitForNotificationsScreen() {
    await this.notificationsScreen.waitForDisplayed();
  }

  async getNotificationCount(): Promise<number> {
    const items = await this.notificationsList;
    return items.length;
  }
}

export default new NotificationsPage();
