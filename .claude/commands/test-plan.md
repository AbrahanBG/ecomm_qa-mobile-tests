Convierte el test plan proporcionado en estructura de test cases para el proyecto mobile.

El usuario proporcionará un archivo Excel/CSV o pegará el contenido de un test plan. Convierte cada test case a la estructura del proyecto, eligiendo Playwright (web mobile) o Appium (app nativa) según el contexto.

## Instrucciones

1. Lee el test plan proporcionado en "$ARGUMENTS" (puede ser ruta a archivo Excel/CSV o contenido pegado)
2. Si es un archivo, léelo. Si es contenido pegado, parsea las columnas
3. Determina si los tests son para **web mobile** (Playwright) o **app nativa** (Appium):
   - Si el plan menciona "navegador", "chrome", "safari", URLs, o flujos web → **Playwright** (`tests/playwright/`)
   - Si el plan menciona "app", "nativa", "APK", "IPA", o flujos nativos → **Appium** (`tests/appium/`)
   - Si no es claro, pregunta al usuario
4. Para cada test case, genera la estructura correspondiente

## Estructura Playwright (web mobile)

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/playwright/HomePage';

let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.goto();
});

// {ID} - {Nombre_del_test}
test.describe('{Nombre_del_test}', () => {
  test('{Descripcion}', async ({ page }) => {
    // Paso N: {Descripción del paso del test plan}
    await homePage.accion();

    // Paso N+1: {Descripción del siguiente paso}
    await expect(homePage.locator).toBeVisible();
  });
});
```

## Estructura Appium (app nativa)

```typescript
describe('{ID} - {Nombre_del_test}', () => {
  // Variables necesarias
  const SKU = process.env.SKU ?? '';

  it('{Descripcion}', async () => {
    // Paso N: {Descripción del paso del test plan}
    await homePage.accion();

    // Paso N+1: {Descripción del siguiente paso}
    await expect(homePage.locator).toBeDisplayed();
  });
});
```

## Reglas CRÍTICAS

### Variables vacías para datos no definidos
- Si el test plan menciona un **SKU** pero no lo especifica: usar `process.env.VARIABLE ?? ''`
- Credenciales: `process.env.TEST_USER_EMAIL ?? ''` y `process.env.TEST_USER_PASSWORD ?? ''`
- Cualquier dato no definido: `process.env.NOMBRE_VARIABLE ?? ''` con comentario descriptivo en `.env.example`

### Patrón POM obligatorio — NUNCA usar locators inline

**REGLA ABSOLUTA:** Los archivos `.spec.ts` NUNCA deben contener locators directos. Toda interacción con la UI debe pasar por métodos de los Page Objects.

**Si una acción no tiene método en el Page Object:**
1. **Primero** agrega el locator en el Page Object correspondiente
2. **Después** crea el método que usa ese locator
3. **Finalmente** llama al método desde el `.spec.ts`

### Page Objects según framework

**Playwright** → `src/pages/playwright/NombrePage.ts`
- Locators: `getByRole`, `getByLabel`, `getByText`, `locator()`
- Assertions: `expect(locator).toBeVisible()`

**Appium (WebdriverIO)** → `src/pages/appium/NombrePage.ts`
- Locators Android: `$('~accessibility-id')`, `$('android=new UiSelector().text("texto")')`, `$('//*[@text="texto"]')`
- Locators iOS: `$('~accessibility-id')`, `$('-ios predicate string:name == "texto"')`, `$('-ios class chain:**/XCUIElementTypeButton[`name == "texto"`]')`
- Assertions: `expect(element).toBeDisplayed()`

### Estructura del archivo
- `beforeEach` (Playwright) o `before` (Appium) inicializa page objects y navega a home
- Imports solo de los page objects que se usan
- Comentario con ID del test plan antes de cada `test.describe` / `describe`
- Comentarios `// Paso N:` por cada paso del plan
- Comentarios en español

Después de generar el archivo, muestra un resumen de:
- Cuántos test cases se generaron
- Framework elegido (Playwright o Appium) y por qué
- Qué variables quedaron pendientes para `.env`
- Qué acciones no tenían Page Object y necesitan implementación
