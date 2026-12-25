# Playwright: web and API tests

UI tests for [SauceDemo](https://www.saucedemo.com/), a practice store, and API tests for [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

| File | What it checks |
|---|---|
| `ui.spec.ts` | Sign in, add a product and finish the order. A wrong login shows an error. |
| `api.spec.ts` | A post has the right fields, a new post returns what was sent, a missing post returns 404 |
| `visual.spec.ts` | The product page looks the same as its saved screenshot |

I also wrote [a test case and a bug report](manual-qa-samples.md) for the same store.

## Run

Requires Node.js 20+.

```bash
npm install
npx playwright install chromium
npm test            # UI and API
npm run test:ui
npm run test:api
npm run report      # open the HTML report
```

GitHub Actions runs `npm test` and uploads the report. Failed tests come with a screenshot and a trace.

## Screenshot test

It isn't part of `npm test`, because the page looks a little different on every operating system. Save a screenshot on your own machine first, look at it, then compare:

```bash
npx playwright test tests/visual.spec.ts --update-snapshots
npm run test:visual
```
