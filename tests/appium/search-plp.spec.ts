import homePage from '../../src/pages/appium/HomePage';
import searchPage from '../../src/pages/appium/SearchPage';
import plpPage from '../../src/pages/appium/PLPPage';

const SEARCH_TERM = process.env.SEARCH_TERM ?? '';
const SEARCH_TERM_COMBOS = process.env.SEARCH_TERM_COMBOS ?? '';

// TC004 - Búsqueda desde Home
describe('TC004 - Búsqueda desde Home', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe buscar un producto desde el Home', async () => {
    // Paso 1: Seleccionar barra de búsqueda
    await homePage.tapSearchBar();

    // Paso 2: Ingresar producto
    await searchPage.enterSearchTerm(SEARCH_TERM);

    // Paso 3: Confirmar búsqueda
    await searchPage.submitSearch();
    await plpPage.waitForPLP();
    const products = await plpPage.productList;
    await expect(products.length).toBeGreaterThan(0);
  });
});

// TC019 - Validar NLP prices
describe('TC019 - Validar NLP prices', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar precios NLP correctos', async () => {
    // Paso 1: Buscar producto
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Ver precio NLP
    const price = await plpPage.getProductPrice(0);
    await expect(price).not.toBe('');
  });
});

// TC020 - Validar Ribbon icons
describe('TC020 - Validar Ribbon icons', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar ribbons correctamente en PLP', async () => {
    // Paso 1: Buscar producto
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Revisar ribbons
    const ribbon = await plpPage.getProductRibbon(0);
    await expect(ribbon).not.toBe('');
  });
});

// TC021 - Validar Promo icons
describe('TC021 - Validar Promo icons', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar íconos promocionales correctamente', async () => {
    // Paso 1: Buscar producto
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Validar íconos promocionales
    const promoIcon = await plpPage.getPromoIcon(0);
    await expect(promoIcon).toBeDisplayed();
  });
});

// TC022 - Validar Store Only
describe('TC022 - Validar Store Only', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar etiqueta "Solo en tienda"', async () => {
    // Paso 1: Buscar producto
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Validar etiqueta "Solo en tienda"
    const storeOnlyLabel = await plpPage.getStoreOnlyLabel(0);
    await expect(storeOnlyLabel).toBeDisplayed();
  });
});

// TC023 - Validar Combos
describe('TC023 - Validar Combos', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM_COMBOS);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar combos con formato correcto', async () => {
    // Paso 1: Buscar combos
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Validar precios/estilo
    const comboPrice = await plpPage.getComboPrice(0);
    await expect(comboPrice).not.toBe('');
  });
});

// TC024 - Validar Measurement Units
describe('TC024 - Validar Measurement Units', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe mostrar unidades de medida correctas', async () => {
    // Paso 1: Buscar producto
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Validar unidad
    const unit = await plpPage.getMeasurementUnit(0);
    await expect(unit).not.toBe('');
  });
});

// TC025 - Validar Filtros
describe('TC025 - Validar Filtros', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapSearchBar();
    await searchPage.search(SEARCH_TERM);
    await plpPage.waitForPLP();
  });

  it('Debe aplicar filtros correctamente', async () => {
    // Paso 1: Abrir PLP
    await expect(plpPage.plpScreen).toBeDisplayed();

    // Paso 2: Aplicar filtro
    await plpPage.tapFilter();
    await expect(plpPage.filterPanel).toBeDisplayed();
    await plpPage.applyFilter();

    // Paso 3: Validar estado del filtro
    const isActive = await plpPage.isFilterActive();
    await expect(isActive).toBe(true);
  });
});
