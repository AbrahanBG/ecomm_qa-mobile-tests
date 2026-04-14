import homePage from '../../src/pages/appium/HomePage';
import myAccountPage from '../../src/pages/appium/MyAccountPage';
import notificationsPage from '../../src/pages/appium/NotificationsPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

// TC007 - Notificaciones desde Mi cuenta
describe('TC007 - Notificaciones desde Mi cuenta', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe abrir centro de notificaciones desde Mi cuenta', async () => {
    // Paso 1: Ir a Mi cuenta
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();

    // Paso 2: Abrir "Centro de notificaciones"
    await myAccountPage.tapNotifications();
    await notificationsPage.waitForNotificationsScreen();
    await expect(notificationsPage.notificationsScreen).toBeDisplayed();
  });
});

// TC008 - Notificaciones desde Home
describe('TC008 - Notificaciones desde Home', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe abrir centro de notificaciones desde Home', async () => {
    // Paso 1: Abrir menú en Home
    await homePage.tapMenu();

    // Paso 2: Abrir centro de notificaciones
    await homePage.tapNotificationsIcon();
    await notificationsPage.waitForNotificationsScreen();
    await expect(notificationsPage.notificationsScreen).toBeDisplayed();
  });
});
