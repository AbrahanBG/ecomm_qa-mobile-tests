import homePage from '../../src/pages/appium/HomePage';
import myAccountPage from '../../src/pages/appium/MyAccountPage';
import listsPage from '../../src/pages/appium/ListsPage';
import searchPage from '../../src/pages/appium/SearchPage';
import plpPage from '../../src/pages/appium/PLPPage';
import pdpPage from '../../src/pages/appium/PDPPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

const SEARCH_TERM = process.env.SEARCH_TERM ?? '';
const LIST_NAME = process.env.TEST_LIST_NAME ?? '';

// TC009 - Crear lista desde Mi cuenta
describe('TC009 - Crear lista desde Mi cuenta', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe crear una lista desde Mi cuenta', async () => {
    // Paso 1: Ir a Mi cuenta
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();

    // Paso 2: Abrir "Mis listas"
    await myAccountPage.tapLists();
    await listsPage.waitForListsScreen();

    // Paso 3: Seleccionar "Crear lista"
    await listsPage.tapCreateList();

    // Paso 4: Guardar lista
    await listsPage.enterListName(LIST_NAME);
    await listsPage.tapSaveList();
    await expect(listsPage.listCreatedSuccess).toBeDisplayed();
  });
});

// TC010 - Crear lista desde PLP
describe('TC010 - Crear lista desde PLP', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe crear una lista desde el PLP', async () => {
    // Paso 1: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 2: Seleccionar ícono de lista
    await plpPage.tapListIcon(0);
    await expect(plpPage.createListPopup).toBeDisplayed();

    // Paso 3: Crear nueva lista
    await plpPage.tapCreateList();
    await expect(listsPage.listCreatedSuccess).toBeDisplayed();
  });
});

// TC012 - Wishlist PLP
describe('TC012 - Wishlist PLP', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe agregar producto a wishlist desde PLP', async () => {
    // Paso 1: Buscar producto
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();

    // Paso 2: Seleccionar wishlist
    await plpPage.tapWishlistIcon(0);
    // Verificar que el producto fue añadido (ícono cambia de estado)
  });
});

// TC013 - Wishlist PDP
describe('TC013 - Wishlist PDP', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe agregar producto a wishlist desde PDP', async () => {
    // Paso 1: Abrir PDP
    await plpPage.selectProduct(0);
    await pdpPage.waitForPDP();

    // Paso 2: Seleccionar wishlist
    await pdpPage.tapWishlist();
    // Verificar que el producto fue añadido
  });
});
