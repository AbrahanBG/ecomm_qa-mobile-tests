Analiza y corrige los locators del archivo o Page Object indicado: "$ARGUMENTS".

## Instrucciones

1. Lee el archivo indicado (o si se indica un test que falla, identifica qué Page Object usa)
2. Determina si es Playwright (web mobile) o Appium (app nativa) por la ruta del archivo
3. Para cada locator, evalúa:
   - Es resiliente? (no depende de clases CSS generadas, IDs dinámicos, XPath frágil)
   - Usa la estrategia correcta según el framework?
   - Tiene fallback para variantes del sitio/app?
4. Sugiere correcciones específicas

## Estrategia Playwright (web mobile — orden de preferencia)
1. `page.getByRole('button', { name: /texto/i })` — Roles ARIA
2. `page.getByLabel(/texto/i)` — Labels de formulario
3. `page.getByText(/texto/i)` — Texto visible
4. `page.getByPlaceholder(/texto/i)` — Placeholders
5. `page.locator('[data-testid="..."]')` — Data attributes
6. `page.locator('css selector')` — ÚLTIMO recurso

### Red flags Playwright
- Clases MUI generadas (`.css-1a2b3c`)
- IDs dinámicos que cambian entre renders
- XPath largos y frágiles
- Locators sin regex case-insensitive

## Estrategia Appium (app nativa — orden de preferencia)
1. `$('~accessibility-id')` — Accessibility ID (funciona en ambas plataformas)
2. `$('android=new UiSelector().text("texto")')` — Android UiSelector
3. `$('-ios predicate string:name == "texto"')` — iOS NSPredicate
4. `$('-ios class chain:**/XCUIElementTypeButton[`name == "texto"`]')` — iOS Class Chain
5. `$('//*[@text="texto"]')` — XPath (ÚLTIMO recurso)

### Red flags Appium
- XPath largos con índices absolutos (`/hierarchy/android.widget.FrameLayout/...`)
- `resource-id` que incluyen hash o números dinámicos
- Locators que solo funcionan en una plataforma sin fallback
- `$('//*[@class="android.widget.TextView"][3]')` — índice frágil

### Cross-platform
Si el Page Object debe funcionar en Android e iOS:
```typescript
// PREFERIDO: accessibilityId funciona en ambos
get botonLogin() { return $('~login-button'); }

// ALTERNATIVA: condicional por plataforma
get botonLogin() {
  return driver.isAndroid
    ? $('android=new UiSelector().text("Iniciar sesión")')
    : $('-ios predicate string:name == "Iniciar sesión"');
}
```

## Reglas
- NUNCA usar selectores que dependan de clases generadas o IDs dinámicos
- Siempre regex case-insensitive `/texto/i` en Playwright
- Preferir accessibility ID sobre cualquier otra estrategia en Appium
- Usar `.or()` (Playwright) cuando el sitio tenga variantes de texto
- Usar condicional `driver.isAndroid` (Appium) cuando no haya accessibilityId compartido

Si me pasas un error de test, analiza el error para determinar qué locator falló y propón la corrección.
