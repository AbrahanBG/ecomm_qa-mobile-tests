import homePage from '../../src/pages/appium/HomePage';
import loginPage from '../../src/pages/appium/LoginPage';
import cartPage from '../../src/pages/appium/CartPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

// TC034 - Reenviar código al cambiar contraseña desde el Home
describe('TC034 - Reenviar código al cambiar contraseña desde el Home', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe reenviar el código correctamente desde Home', async () => {
    // Paso 1: Seleccionar "Iniciar sesión"
    await homePage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 2: Seleccionar reenviar código
    await loginPage.tapForgotPassword();
    await loginPage.tapResendCode();
    await expect(loginPage.resendCodeButton).toBeDisplayed();
  });
});

// TC035 - Reenviar código al cambiar contraseña desde el carrito
describe('TC035 - Reenviar código al cambiar contraseña desde el carrito', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe reenviar el código correctamente desde el carrito', async () => {
    // Paso 1: Ir al carrito y seleccionar "Iniciar sesión"
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    await cartPage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 2: Seleccionar reenviar código
    await loginPage.tapForgotPassword();
    await loginPage.tapResendCode();
    await expect(loginPage.resendCodeButton).toBeDisplayed();
  });
});
