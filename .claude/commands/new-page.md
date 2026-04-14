Genera un nuevo Page Object para la página "$ARGUMENTS".

## Instrucciones

1. Determina el framework:
   - Si "$ARGUMENTS" contiene "appium", "nativo", "app" → `src/pages/appium/<NombrePage>.ts`
   - Si "$ARGUMENTS" contiene "web", "playwright", "browser" → `src/pages/playwright/<NombrePage>.ts`
   - Si no es claro, genera AMBOS (Playwright + Appium) del mismo page
2. Crea el archivo en la ruta correspondiente (PascalCase + "Page" suffix)

## Estructura Playwright (web mobile)

```typescript
import { Page, Locator } from '@playwright/test';

export class <NombrePage> {
  readonly page: Page;

  // Sección 1 - Descripción
  readonly locator1: Locator;
  readonly locator2: Locator;

  constructor(page: Page) {
    this.page = page;

    // Sección 1
    this.locator1 = page.getByRole('...', { name: /texto/i });
    this.locator2 = page.getByLabel(/texto/i);
  }

  // MÉTODOS
  async goto() {
    await this.page.goto('/ruta');
  }

  async accion() {
    await this.locator1.click();
  }
}
```

### Locators Playwright (orden de preferencia)
1. `page.getByRole('button', { name: /texto/i })` — Roles ARIA
2. `page.getByLabel(/texto/i)` — Labels de formulario
3. `page.getByText(/texto/i)` — Texto visible
4. `page.getByPlaceholder(/texto/i)` — Placeholders
5. `page.locator('[data-testid="..."]')` — Data attributes
6. `page.locator('css selector')` — ÚLTIMO recurso

## Estructura Appium (app nativa — WebdriverIO)

```typescript
class <NombrePage> {
  // Sección 1 - Descripción
  get locator1() { return $('~accessibility-id'); }
  get locator2() { return $('android=new UiSelector().text("texto")'); }

  // MÉTODOS
  async accion() {
    await this.locator1.click();
  }

  async waitForPage() {
    await this.locator1.waitForDisplayed({ timeout: 10000 });
  }
}

export default new <NombrePage>();
```

### Locators Appium (orden de preferencia)
1. `$('~accessibility-id')` — Accessibility ID (funciona en Android e iOS)
2. `$('android=new UiSelector().text("texto")')` — Android UiSelector
3. `$('-ios predicate string:name == "texto"')` — iOS NSPredicate
4. `$('//*[@text="texto"]')` — XPath (ÚLTIMO recurso, lento)

### Cross-platform
Si el Page Object debe funcionar en Android e iOS, usar accessibilityId cuando sea posible:
```typescript
get botonLogin() { return $('~login-button'); }
```
Si no hay accessibilityId, usar getter con condicional:
```typescript
get botonLogin() {
  return driver.isAndroid
    ? $('android=new UiSelector().text("Iniciar sesión")')
    : $('-ios predicate string:name == "Iniciar sesión"');
}
```

## Reglas
- Locators como `readonly` (Playwright) o `get` (Appium) — nunca variables sueltas
- Agrupar locators por sección con comentarios en español
- Regex case-insensitive `/texto/i` en Playwright
- Métodos async para cada acción del usuario
- Comentarios en español
- El sitio/app es Home Depot Mexico, los textos están en español

Si no especifiqué la ruta de la página, pregúntame. Si no especifiqué qué elementos tiene, analiza páginas similares del proyecto y genera una estructura inicial razonable.
