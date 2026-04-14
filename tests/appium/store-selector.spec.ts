import homePage from '../../src/pages/appium/HomePage';
import storeSelectorPage from '../../src/pages/appium/StoreSelectorPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

// TC015 - Store Selector
describe('TC015 - Store Selector', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe mostrar el buscador de tiendas y list view', async () => {
    // Paso 1: Ir a Explorar
    await navigationBar.tapExplore();

    // Paso 2: Abrir buscador de tiendas
    await storeSelectorPage.tapStoreSearch();
    await storeSelectorPage.waitForStoreSelectorScreen();

    // Paso 3: Ver list view
    await storeSelectorPage.tapListView();
    const stores = await storeSelectorPage.storeList;
    await expect(stores.length).toBeGreaterThan(0);
  });
});

// TC016 - Default store por ubicación
describe('TC016 - Default store por ubicación', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe asignar tienda por defecto por ubicación', async () => {
    // Paso 1: Abrir Home
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Permitir ubicación
    await homePage.allowLocationPermission();

    // Paso 3: Set default store
    await storeSelectorPage.tapSetDefaultStore();
    // Verificar que la tienda fue asignada
  });
});
