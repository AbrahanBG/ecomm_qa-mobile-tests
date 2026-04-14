Genera un nuevo archivo de test spec para "$ARGUMENTS".

## Instrucciones

1. Determina el framework:
   - Si "$ARGUMENTS" contiene "appium", "nativo", "app" → Appium en `tests/appium/<nombre>.spec.ts`
   - Si "$ARGUMENTS" contiene "web", "playwright", "browser" → Playwright en `tests/playwright/<nombre>.spec.ts`
   - Si no es claro, pregunta al usuario
2. Crea el archivo en la ruta correspondiente (kebab-case)

## Estructura Playwright (web mobile)

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/playwright/HomePage';
// ... otros imports de pages necesarios

let homePage: HomePage;
// ... otras variables de page objects

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  // ... inicializar otros page objects
  await homePage.goto();
});

// ID_TEST_PLAN - Nombre_Del_Test
test.describe('Nombre_Del_Test', () => {
  test('Descripción del test', async ({ page }) => {
    // Paso 2: Descripción del paso
    await homePage.accion();

    // Paso 3: Descripción del paso
    await expect(homePage.locator).toBeVisible();
  });
});
```

## Estructura Appium (app nativa)

```typescript
import { HomePage } from '../../src/pages/appium/HomePage';

let homePage: HomePage;

before(async () => {
  homePage = new HomePage();
  // ... inicializar otros page objects
});

// ID_TEST_PLAN - Nombre_Del_Test
describe('Nombre_Del_Test', () => {
  it('Descripción del test', async () => {
    // Paso 2: Descripción del paso
    await homePage.accion();

    // Paso 3: Descripción del paso
    await expect(homePage.elemento).toBeDisplayed();
  });
});
```

## Reglas
- Comentario con ID del test plan antes de cada `test.describe` / `describe` (ej: `// 138081 - Prod_Ecom_Login`)
- Comentarios tipo `// Paso N:` describiendo cada paso
- Variables de entorno para credenciales: `process.env.TEST_USER_EMAIL ?? ''`
- Datos no proporcionados: `process.env.VARIABLE ?? ''` con comentario descriptivo
- Importar SOLO los page objects que se usan en los tests
- NUNCA usar locators inline en los specs — siempre a través de Page Objects
- Patrón AAA donde aplique
- Comentarios en español

Si no tengo suficiente información sobre los pasos del test, generaré la estructura con TODOs claros.
