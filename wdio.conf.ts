import type { Options } from "@wdio/types";

export const config: Options.Testrunner = {
  runner: "local",
  autoCompileOpts: {
    tsNodeOpts: {
      project: "./tsconfig.json",
    },
  },
  specs: ["./tests/appium/**/*.spec.ts"],
  maxInstances: 1,
  capabilities: [
    ...(process.env.PLATFORM !== "ios"
      ? [
          {
            platformName: "Android",
            "appium:deviceName":
              process.env.ANDROID_DEVICE || "emulator-5554",
            "appium:automationName": "UiAutomator2",
            "appium:app":
              process.env.ANDROID_APP_PATH || "./apps/app-debug.apk",
          },
        ]
      : []),
    ...(process.env.PLATFORM !== "android"
      ? [
          {
            platformName: "iOS",
            "appium:deviceName":
              process.env.IOS_DEVICE || "iPhone 15",
            "appium:platformVersion":
              process.env.IOS_VERSION || "17.4",
            "appium:automationName": "XCUITest",
            "appium:app":
              process.env.IOS_APP_PATH || "./apps/app-debug.app",
          },
        ]
      : []),
  ],
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
  services: ["appium"],
};
