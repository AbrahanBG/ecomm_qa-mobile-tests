import homePage from '../../src/pages/appium/HomePage';
import loginPage from '../../src/pages/appium/LoginPage';
import myAccountPage from '../../src/pages/appium/MyAccountPage';
import addressPage from '../../src/pages/appium/AddressPage';
import ordersPage from '../../src/pages/appium/OrdersPage';
import profilePage from '../../src/pages/appium/ProfilePage';
import securityPage from '../../src/pages/appium/SecurityPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? '';
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD ?? '';

// TC003 - Agregar dirección
describe('TC003 - Agregar dirección', () => {
  const ADDRESS_STREET = process.env.TEST_ADDRESS_STREET ?? '';
  const ADDRESS_CITY = process.env.TEST_ADDRESS_CITY ?? '';
  const ADDRESS_STATE = process.env.TEST_ADDRESS_STATE ?? '';
  const ADDRESS_ZIP = process.env.TEST_ADDRESS_ZIP ?? '';

  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
  });

  it('Debe permitir agregar una dirección nueva', async () => {
    // Paso 1: Ir a Mi cuenta
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();

    // Paso 2: Entrar a "Mis direcciones"
    await myAccountPage.tapAddresses();
    await addressPage.waitForAddressList();

    // Paso 3: Tocar "Agregar dirección"
    await addressPage.tapAddAddress();
    await expect(addressPage.addressForm).toBeDisplayed();

    // Paso 4: Llenar campos
    await addressPage.fillAddressForm(ADDRESS_STREET, ADDRESS_CITY, ADDRESS_STATE, ADDRESS_ZIP);

    // Paso 5: Guardar
    await addressPage.tapSave();
    await expect(addressPage.successMessage).toBeDisplayed();
  });
});

// TC017 - Popup biométricos
describe('TC017 - Popup biométricos', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();
  });

  it('Debe mostrar el popup de biométricos al activarlos', async () => {
    // Paso 1: Ir a Mi cuenta
    await expect(myAccountPage.myAccountScreen).toBeDisplayed();

    // Paso 2: Abrir Privacidad y seguridad
    await myAccountPage.tapPrivacySecurity();
    await securityPage.waitForSecurityScreen();

    // Paso 3: Activar biométricos
    await securityPage.tapBiometricsToggle();
    await expect(securityPage.biometricsPopup).toBeDisplayed();
  });
});

// TC018 - Mis órdenes
describe('TC018 - Mis órdenes', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();
  });

  it('Debe mostrar el listado y detalle de órdenes', async () => {
    // Paso 1: Abrir Mis órdenes
    await myAccountPage.tapOrders();
    await ordersPage.waitForOrdersScreen();

    // Paso 2: Abrir detalle
    await ordersPage.selectOrder(0);
    await expect(ordersPage.orderDetail).toBeDisplayed();
  });
});

// TC026 - Compra con perfil
describe('TC026 - Compra con perfil', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
  });

  it('Debe permitir comprar con un perfil activo', async () => {
    // Paso 1: Ir a Mi cuenta
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();

    // Paso 2: Seleccionar perfil
    await myAccountPage.tapProfiles();
    await profilePage.waitForProfilesScreen();
    await profilePage.selectProfile(0);

    // Paso 3: Activarlo
    await profilePage.tapActivateProfile();

    // Paso 4: Comprar (navegar a home y realizar compra con perfil activo)
    await navigationBar.tapHome();
    await homePage.waitForHomeScreen();
    // TODO: Completar flujo de compra con perfil activo
  });
});

// TC027 - Crear perfil de compra
describe('TC027 - Crear perfil de compra', () => {
  const PROFILE_NAME = process.env.TEST_PROFILE_NAME ?? '';

  before(async () => {
    await homePage.waitForHomeScreen();
    await homePage.tapLogin();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
  });

  it('Debe permitir crear un perfil de compra', async () => {
    // Paso 1: Ir a Mis perfiles de compra
    await navigationBar.tapMyAccount();
    await myAccountPage.tapProfiles();
    await profilePage.waitForProfilesScreen();

    // Paso 2: Seleccionar "Crear perfil"
    await profilePage.tapCreateProfile();
    await expect(profilePage.profileForm).toBeDisplayed();

    // Paso 3: Capturar datos
    await profilePage.enterProfileName(PROFILE_NAME);

    // Paso 4: Guardar
    await profilePage.tapSaveProfile();
    await expect(profilePage.profileCreatedSuccess).toBeDisplayed();
  });
});
