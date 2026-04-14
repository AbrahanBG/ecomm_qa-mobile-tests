# ecomm_qa-mobile-tests

Tests de QA mobile para la aplicación de ecommerce usando **Playwright** y **Appium** en TypeScript.

## Estructura del proyecto

```
├── playwright.config.ts        # Config de Playwright (Mobile Chrome + Mobile Safari)
├── wdio.conf.ts                # Config de Appium/WebdriverIO (Android + iOS)
├── apps/                       # Builds de la app (APK, APP, IPA)
├── src/pages/
│   ├── playwright/             # Page objects para Playwright
│   └── appium/                 # Page objects para Appium
└── tests/
    ├── playwright/             # Tests de mobile web
    └── appium/                 # Tests de app nativa
```

## Instalación

```bash
npm install
```

## Builds de la app (Appium)

Coloca los builds en la carpeta `apps/`:

| Plataforma | Archivo por defecto       | Variable de entorno   |
|------------|---------------------------|-----------------------|
| Android    | `apps/app-debug.apk`     | `ANDROID_APP_PATH`    |
| iOS        | `apps/app-debug.app`     | `IOS_APP_PATH`        |

## Ejecución de tests

### Playwright (mobile web)

```bash
npm run test:playwright
```

Emula **Pixel 7** (Mobile Chrome) y **iPhone 14** (Mobile Safari).

### Appium (app nativa)

```bash
# Ambas plataformas
npm run test:appium

# Solo Android
PLATFORM=android npm run test:appium

# Solo iOS
PLATFORM=ios npm run test:appium
```

### Variables de entorno de Appium

| Variable            | Default          | Descripción                  |
|---------------------|------------------|------------------------------|
| `PLATFORM`          | ambos            | `android`, `ios`, o ambos    |
| `ANDROID_APP_PATH`  | `./apps/app-debug.apk` | Ruta al APK            |
| `IOS_APP_PATH`      | `./apps/app-debug.app`  | Ruta al APP/IPA       |
| `ANDROID_DEVICE`    | `emulator-5554`  | Nombre del dispositivo Android |
| `IOS_DEVICE`        | `iPhone 15`      | Nombre del simulador iOS     |
| `IOS_VERSION`       | `17.4`           | Versión de iOS del simulador |

### Todos los tests

```bash
npm test
```
