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
const CARD_NUMBER = process.env.TEST_CARD_NUMBER ?? '';
const CARD_EXPIRY = process.env.TEST_CARD_EXPIRY ?? '';
const CARD_CVV = process.env.TEST_CARD_CVV ?? '';

/**
 * Helper: agrega producto al carrito y selecciona recoger en tienda
 */
async function addProductAndSelectStorePickup() {
  await homePage.tapSearchBar();
  await searchPage.search(SEARCH_TERM);
  await plpPage.waitForPLP();
  await plpPage.selectProduct(0);
  await pdpPage.waitForPDP();
  await pdpPage.tapAddToCart();
  await homePage.tapCartIcon();
  await cartPage.waitForCartScreen();
  await cartPage.selectStorePickup();
  await cartPage.tapCheckout();
  await checkoutPage.waitForCheckoutScreen();
}

// TC041 - Pago con tarjeta recoger en tienda
describe('TC041 - Pago con tarjeta recoger en tienda', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con tarjeta y recoger en tienda', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir recoger en tienda
    await addProductAndSelectStorePickup();

    // Paso 6: Seleccionar pago con tarjeta
    await checkoutPage.selectPayWithCard();
    await checkoutPage.enterCardDetails(CARD_NUMBER, CARD_EXPIRY, CARD_CVV);

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC042 - Pago en Oxxo recoger en tienda
describe('TC042 - Pago en Oxxo recoger en tienda', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con Oxxo y recoger en tienda', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir recoger en tienda
    await addProductAndSelectStorePickup();

    // Paso 6: Seleccionar pago en Oxxo
    await checkoutPage.selectPayWithOxxo();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC043 - Pago con PayPal recoger en tienda
describe('TC043 - Pago con PayPal recoger en tienda', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con PayPal y recoger en tienda', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir recoger en tienda
    await addProductAndSelectStorePickup();

    // Paso 6: Seleccionar pago con PayPal e ingresar a la cuenta
    await checkoutPage.selectPayWithPaypal();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC044 - Pago con transferencia recoger en tienda
describe('TC044 - Pago con transferencia recoger en tienda', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con transferencia y recoger en tienda', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir recoger en tienda
    await addProductAndSelectStorePickup();

    // Paso 6: Seleccionar pago con transferencia
    await checkoutPage.selectPayWithTransfer();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();

    // Paso 8: Realizar transferencia
    await checkoutPage.completeTransfer();

    // Paso 9: Validar que la compra se completó
    await checkoutPage.waitForThankYouPage();
  });
});

// TC045 - Pago en tienda recoger en tienda
describe('TC045 - Pago en tienda recoger en tienda', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con pago en tienda y recoger en tienda', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir recoger en tienda
    await addProductAndSelectStorePickup();

    // Paso 6: Seleccionar pago en tienda
    await checkoutPage.selectPayInStore();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});
