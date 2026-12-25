# Playwright BDD: a mobile carrier app

22 Gherkin scenarios for a small carrier app that lives in this folder: sign in, top up, buy a package, switch to eSIM. The app runs locally, so a demo site being down never breaks the tests.

[Latest report](https://snny-cyber.github.io/qa-portfolio/reports/bdd/)

## Why eSIM has its own feature

At work I found an app that crashed after the switch to eSIM and never opened again. The user came back from a payment page through a deep link and the app couldn't validate the session. [`features/ui/esim.feature`](features/ui/esim.feature) covers that situation in an app I can show. If the app stops handling an expired session, two of its scenarios fail.

## How it is set up

| Folder | What is in it |
|---|---|
| `features/api`, `features/ui` | Scenarios |
| `steps` | Step definitions |
| `support` | API client, page object and fixtures |
| `app` | The app under test, Node.js without dependencies |

- There are three Playwright projects. `api` never opens a browser. `desktop` and `mobile` run the same UI scenarios at two screen sizes, which makes 30 tests in total.
- Every scenario creates its own subscriber, so they can run in parallel and in any order.
- A UI scenario also fails if the page throws a JavaScript error.

## Run

Requires Node.js 20+.

```bash
cd playwright-bdd
npm install
npx playwright install chromium
npm test            # everything
npm run test:api    # API only
npm run app         # open the app at http://localhost:4180/app
```

The Cucumber report is written to `reports/index.html`. To sign in by hand, create a subscriber first:

```bash
curl -X POST localhost:4180/test/subscribers -d '{"balance":300}'
```
