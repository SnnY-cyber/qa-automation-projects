# Appium: a store app that crashes on 19 of 24 products

Android tests for [My Demo App](https://github.com/saucelabs/my-demo-app-android), a practice store from Sauce Labs. They run in an Android 13 emulator on GitHub Actions.

## What I found

| Bug | How it shows |
|---|---|
| 19 of 24 products crash the app | Tap the second product, or any product after the sixth |
| One Bolt T-Shirt becomes ten | Add one and the cart shows 10 |
| Remove Item freezes the screen | Nothing responds for about 5 seconds |
| Any password works | Sign in with a wrong one |
| An empty card number gives no message | The field turns red and nothing says why |
| A card number with one digit is accepted | Type `4` and go on to the order |
| The country message is cut off | It says "Please provide your" |
| The cart is lost | Close the app and open it again |

Sauce Labs put some of these in on purpose, for practice. The crash depends on a product's place in the list. Sort the list another way and different products crash.

These bugs are in the tests as known bugs. If one gets fixed, its test fails and tells me to make it a normal test.

## Only on a phone

`interruptions.e2e.ts` covers what a browser test can't:

- the app stays in the background for 10 seconds
- a call comes in while a form is half filled
- the connection is gone
- the app is closed and opened again

## Is it really a crash?

At first my test only checked that the product page didn't open. That could also mean a slow phone or a missed tap. Now it checks if the app's process has ended. After a few crashes Android shows "keeps stopping" and leaves the process running until someone closes that window, so the test looks for the window too.

## How it is set up

| Folder | What is in it |
|---|---|
| `test/specs` | Tests for the product list, cart, login, checkout and interruptions |
| `test/screens` | One file for each screen |
| `test/known-bug.ts` | How a known bug is tested |
| `scripts/get-app.mjs` | Downloads version 2.3.0 of the app and checks the file |

Every test starts with a freshly cleared app.

## Run

Requires Node.js 24, Java 17 and Android Studio with an emulator running. The incoming call needs an emulator, the rest also works on a phone with USB debugging.

```bash
cd mobile-appium
npm install
npm test
npm test -- --spec test/specs/login.e2e.ts   # one file
```

`ANDROID_HOME` has to point to the Android SDK. All tests together take about 15 minutes, half of it for opening the 24 products one by one.

The card and address in the tests are made up. The password is the one the app shows on its login screen.
