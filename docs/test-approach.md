# Test approach

## What is tested where

| What could go wrong | Where I check it | Why there |
|---|---|---|
| A customer can't buy anything | Playwright, in the browser | Login, cart and checkout all have to work together |
| A wrong password gets in, or shows no error | Selenium | The user has to see the message |
| A bug affects only some users | Selenium, with five users | The same check passes for one user and fails for another |
| A call or a lost connection breaks the app | Appium, in an Android emulator | It can't happen in a browser test |
| The API slows down when it gets busy | JMeter, 25 to 300 users | One request at a time never shows it |
| A field is missing from an API response | Postman and Playwright, without a browser | It's quicker to find there than through a page |
| A record that doesn't exist returns the wrong status | Postman and Playwright, without a browser | It needs no test data |

## Rules I follow

- On SauceDemo I find elements by `data-test`, because class names change with the design.
- Tests check what the user sees or what the API returns.
- Customer details are made up. The demo login is the one SauceDemo shows on its own page.
- The screenshot test doesn't run in GitHub Actions. The same page looks slightly different in another browser or operating system, so it would fail for no reason.

## What these tests can't tell you

- JSONPlaceholder answers `201` to a POST but doesn't save anything. The test only proves the response is right.
- The Appium tests run in an emulator with one Android version. A real phone can behave differently.
- The Jenkinsfile has never run on a Jenkins server.
