import homePage from '../../src/pages/appium/HomePage';
import loginPage from '../../src/pages/appium/LoginPage';
import searchPage from '../../src/pages/appium/SearchPage';
import plpPage from '../../src/pages/appium/PLPPage';
import pdpPage from '../../src/pages/appium/PDPPage';
import cartPage from '../../src/pages/appium/CartPage';
import checkoutPage from '../../src/pages/appium/CheckoutPage';

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? '';
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD ?? '';
const SEARCH_TERM = process.env.SEARCH_TERM ?? '';

// TC005 - Compra envío domicilio
describe('TC005 - Compra envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar una compra con envío a domicilio', async () => {
    // Paso 1: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 2: Abrir PDP
    await plpPage.selectProduct(0);
    await pdpPage.waitForPDP();

    // Paso 3: Añadir al carrito
    await pdpPage.tapAddToCart();

    // Paso 4: Ir al carrito
    await homePage.tapCartIcon();
    await cartPage.waitForCartScreen();
    await expect(cartPage.cartItems[0]).toBeDisplayed();

    // Paso 5: Elegir envío a domicilio
    await cartPage.selectHomeDelivery();

    // Paso 6: Pagar
    await cartPage.tapCheckout();
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC006 - Compra pickup
describe('TC006 - Compra pickup', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar una compra con recoger en tienda', async () => {
    // Paso 1: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 2: Abrir PDP
    await plpPage.selectProduct(0);
    await pdpPage.waitForPDP();

    // Paso 3: Añadir al carrito
    await pdpPage.tapAddToCart();

    // Paso 4: Ir al carrito
    await homePage.tapCartIcon();
    await cartPage.waitForCartScreen();

    // Paso 5: Seleccionar "Recoger en tienda"
    await cartPage.selectStorePickup();

    // Paso 6: Finalizar compra
    await cartPage.tapCheckout();
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});
