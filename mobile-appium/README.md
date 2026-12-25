# Appium starter for Android

The setup for Android tests with WebdriverIO and Appium, and one example test that opens the app and waits for its first screen. There is no app in the repo, so the test can't run until you add one.

## What you need

- Node.js 20+
- Android Studio with an emulator, or a phone with USB debugging on
- An APK you are allowed to test

## Run

```bash
npm install
npx appium driver install uiautomator2
```

Start the emulator, then point `APP_PATH` to the APK. WebdriverIO starts Appium by itself.

```bash
export APP_PATH=/path/to/demo.apk            # macOS, Linux
$env:APP_PATH = 'C:\path\to\demo.apk'        # Windows PowerShell
npm test
```

The test looks for an element with the accessibility id `home-screen`. Change it in [`test/pages/home.page.ts`](test/pages/home.page.ts) to one your app has.
