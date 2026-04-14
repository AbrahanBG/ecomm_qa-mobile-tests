import homePage from '../../src/pages/appium/HomePage';
import loginPage from '../../src/pages/appium/LoginPage';
import searchPage from '../../src/pages/appium/SearchPage';
import plpPage from '../../src/pages/appium/PLPPage';
import pdpPage from '../../src/pages/appium/PDPPage';
import cartPage from '../../src/pages/appium/CartPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? '';
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD ?? '';
const SEARCH_TERM = process.env.SEARCH_TERM ?? '';

// TC028 - Añadir artículo desde el Home como guest
describe('TC028 - Añadir artículo desde el Home como guest', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde Home sin sesión', async () => {
    // Paso 1: Abrir la app
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Seleccionar "añadir al carrito" desde un artículo del Home
    await homePage.addToCartFromHome(0);

    // Paso 3: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});

// TC029 - Añadir artículo desde PDP como guest
describe('TC029 - Añadir artículo desde PDP como guest', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde PDP sin sesión', async () => {
    // Paso 1: Abrir la app
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 3: Seleccionar "añadir al carrito" desde PLP
    await plpPage.addToCartFromPLP(0);

    // Paso 4: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});

// TC030 - Añadir artículo desde PLP como guest
describe('TC030 - Añadir artículo desde PLP como guest', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde PDP sin sesión', async () => {
    // Paso 1: Abrir la app
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 3: Seleccionar un artículo
    await plpPage.selectProduct(0);
    await pdpPage.waitForPDP();

    // Paso 4: Seleccionar "añadir al carrito" desde PDP
    await pdpPage.tapAddToCart();

    // Paso 5: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});

// TC031 - Añadir artículo desde el Home con sesión iniciada
describe('TC031 - Añadir artículo desde el Home con sesión iniciada', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde Home con sesión', async () => {
    // Paso 1: Abrir la app
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Iniciar sesión desde el Home
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();

    // Paso 3: Seleccionar "añadir al carrito" desde un artículo del Home
    await homePage.addToCartFromHome(0);

    // Paso 4: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});

// TC032 - Añadir artículo desde PDP con sesión iniciada
describe('TC032 - Añadir artículo desde PDP con sesión iniciada', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde PLP con sesión', async () => {
    // Paso 1: Abrir la app
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 3: Seleccionar "añadir al carrito" desde PLP
    await plpPage.addToCartFromPLP(0);

    // Paso 4: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});

// TC033 - Añadir artículo desde PDP con sesión iniciada
describe('TC033 - Añadir artículo desde PDP con sesión iniciada', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });

  it('Debe añadir un artículo al carrito desde PDP con sesión', async () => {
    // Paso 1: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 2: Seleccionar un artículo
    await plpPage.selectProduct(0);
    await pdpPage.waitForPDP();

    // Paso 3: Seleccionar "añadir al carrito" desde PDP
    await pdpPage.tapAddToCart();

    // Paso 4: Ir al carrito y validar que se haya añadido
    await navigationBar.tapCart();
    await cartPage.waitForCartScreen();
    const hasProduct = await cartPage.isProductInCart();
    await expect(hasProduct).toBe(true);
  });
});
