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
 * Helper: agrega producto al carrito y selecciona envío a domicilio
 */
async function addProductAndSelectHomeDelivery() {
  await homePage.tapSearchBar();
  await searchPage.search(SEARCH_TERM);
  await plpPage.waitForPLP();
  await plpPage.selectProduct(0);
  await pdpPage.waitForPDP();
  await pdpPage.tapAddToCart();
  await homePage.tapCartIcon();
  await cartPage.waitForCartScreen();
  await cartPage.selectHomeDelivery();
  await cartPage.tapCheckout();
  await checkoutPage.waitForCheckoutScreen();
}

// TC036 - Pago con tarjeta envío domicilio
describe('TC036 - Pago con tarjeta envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con tarjeta y envío a domicilio', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir envío domicilio
    await addProductAndSelectHomeDelivery();

    // Paso 6: Seleccionar pago con tarjeta
    await checkoutPage.selectPayWithCard();
    await checkoutPage.enterCardDetails(CARD_NUMBER, CARD_EXPIRY, CARD_CVV);

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC037 - Pago en Oxxo con envío domicilio
describe('TC037 - Pago en Oxxo con envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con Oxxo y envío a domicilio', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir envío domicilio
    await addProductAndSelectHomeDelivery();

    // Paso 6: Seleccionar pago en Oxxo
    await checkoutPage.selectPayWithOxxo();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC038 - Pago con PayPal con envío domicilio
describe('TC038 - Pago con PayPal con envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con PayPal y envío a domicilio', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir envío domicilio
    await addProductAndSelectHomeDelivery();

    // Paso 6: Seleccionar pago con PayPal e ingresar a la cuenta
    await checkoutPage.selectPayWithPaypal();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});

// TC039 - Pago con transferencia con envío domicilio
describe('TC039 - Pago con transferencia con envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con transferencia y envío a domicilio', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir envío domicilio
    await addProductAndSelectHomeDelivery();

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

// TC040 - Pago en tienda con envío domicilio
describe('TC040 - Pago en tienda con envío domicilio', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe completar compra con pago en tienda y envío a domicilio', async () => {
    // Pasos 1-5: Buscar, abrir PDP, añadir al carrito, ir al carrito, elegir envío domicilio
    await addProductAndSelectHomeDelivery();

    // Paso 6: Seleccionar pago en tienda
    await checkoutPage.selectPayInStore();

    // Paso 7: Seleccionar pagar
    await checkoutPage.tapPay();
    await checkoutPage.waitForOrderConfirmation();
  });
});
