Ejecuta los tests y analiza los resultados.

## Instrucciones

1. Determina qué ejecutar según "$ARGUMENTS":
   - Si contiene "appium" o "nativo" → `npm run test:appium`
   - Si contiene "playwright" o "web" → `npm run test:playwright`
   - Si especifica un archivo → ejecuta solo ese archivo
   - Si está vacío → pregunta si quiere Playwright, Appium o ambos

2. Comandos por framework:
   - **Playwright:** `npx playwright test tests/playwright/<archivo>.spec.ts --reporter=list`
   - **Appium:** `npx wdio run wdio.conf.ts --spec tests/appium/<archivo>.spec.ts`
   - **Test específico Playwright:** `npx playwright test -g "<nombre del test>"`

3. Analiza los resultados:
   - Si TODOS pasan: reporta resumen breve
   - Si hay FALLOS: para cada test que falló:
     a. Identifica qué paso falló (locator timeout, assertion, navigation, connection)
     b. Identifica el Page Object y locator involucrado
     c. Sugiere la causa probable y la corrección
     d. Si es un locator roto, sugiere el fix específico

## Causas comunes por framework

### Playwright (web mobile)
- Locator timeout → locator roto o página no cargó
- Navigation timeout → URL incorrecta o red lenta
- Viewport issues → elemento fuera del viewport mobile

### Appium (app nativa)
- Element not found → accessibility ID incorrecto o elemento no renderizado
- Session not created → dispositivo/emulador no disponible o app path incorrecto
- Timeout → app lenta o animación bloqueando el elemento
- Stale element → la vista cambió y el elemento ya no existe

## Formato de reporte

```
FRAMEWORK: Playwright | Appium
RESULTADOS: X passed, Y failed, Z skipped

FALLOS:
1. [Test Name] - Línea XX
   Error: <mensaje de error resumido>
   Causa probable: <análisis>
   Fix sugerido: <corrección específica>
```

Si hay más de 3 fallos con el mismo patrón (ej: mismo locator roto, misma app crash), agrúpalos y sugiere un solo fix.
