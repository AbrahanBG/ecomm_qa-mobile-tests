import homePage from '../../src/pages/appium/HomePage';
import loginPage from '../../src/pages/appium/LoginPage';
import onboardingPage from '../../src/pages/appium/OnboardingPage';
import myAccountPage from '../../src/pages/appium/MyAccountPage';
import createAccountPage from '../../src/pages/appium/CreateAccountPage';
import navigationBar from '../../src/pages/appium/NavigationBar';

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? '';
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD ?? '';

// TC001 - Login desde Home
describe('TC001 - Login desde Home', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe permitir iniciar sesión desde el Home', async () => {
    // Paso 1: Abrir la app y estar en Home
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Seleccionar "Iniciar sesión"
    await homePage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 3: Ingresar email y contraseña
    await loginPage.enterEmail(TEST_EMAIL);
    await loginPage.enterPassword(TEST_PASSWORD);

    // Paso 4: Tocar "Continuar"
    await loginPage.tapContinue();
    await homePage.waitForHomeScreen();
  });
});

// TC002 - Login desde Onboarding
describe('TC002 - Login desde Onboarding', () => {
  it('Debe permitir iniciar sesión desde el onboarding', async () => {
    // Paso 1: Abrir app por primera vez
    await onboardingPage.waitForOnboarding();

    // Paso 2: Navegar a "Iniciar sesión"
    await expect(onboardingPage.loginButton).toBeDisplayed();

    // Paso 3: Seleccionar "Iniciar sesión"
    await onboardingPage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 4: Ingresar credenciales
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await homePage.waitForHomeScreen();
  });
});

// TC003 - Login desde Mi cuenta
describe('TC003 - Login desde Mi cuenta', () => {
  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe permitir iniciar sesión desde Mi cuenta', async () => {
    // Paso 1: Ir a Home
    await expect(homePage.homeScreen).toBeDisplayed();

    // Paso 2: Ir a "Mi cuenta"
    await navigationBar.tapMyAccount();
    await myAccountPage.waitForMyAccountScreen();

    // Paso 3: Seleccionar "Iniciar sesión"
    await myAccountPage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 4: Ingresar credenciales
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await expect(myAccountPage.loggedInUserLabel).toBeDisplayed();
  });
});

// TC011 - Crear cuenta
describe('TC011 - Crear cuenta', () => {
  const NEW_USER_NAME = process.env.NEW_USER_NAME ?? '';
  const NEW_USER_LAST_NAME = process.env.NEW_USER_LAST_NAME ?? '';
  const NEW_USER_EMAIL = process.env.NEW_USER_EMAIL ?? '';
  const NEW_USER_PASSWORD = process.env.NEW_USER_PASSWORD ?? '';

  before(async () => {
    await homePage.waitForHomeScreen();
  });

  it('Debe permitir crear una cuenta nueva', async () => {
    // Paso 1: Abrir login desde Home
    await homePage.tapLogin();
    await loginPage.waitForLoginScreen();

    // Paso 2: Seleccionar "Crear cuenta"
    await loginPage.tapCreateAccount();
    await createAccountPage.waitForCreateAccountScreen();

    // Paso 3: Capturar datos
    await createAccountPage.enterName(NEW_USER_NAME);
    await createAccountPage.enterLastName(NEW_USER_LAST_NAME);
    await createAccountPage.enterEmail(NEW_USER_EMAIL);
    await createAccountPage.enterPassword(NEW_USER_PASSWORD);
    await createAccountPage.enterConfirmPassword(NEW_USER_PASSWORD);

    // Paso 4: Crear cuenta
    await createAccountPage.tapCreate();
    await expect(createAccountPage.accountCreatedSuccess).toBeDisplayed();
  });
});
