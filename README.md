# QA Automation Lab

[![Playwright](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/tests.yml) [![Selenium](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/selenium-python.yml/badge.svg?branch=main)](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/selenium-python.yml) [![Appium](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/mobile-appium.yml/badge.svg?branch=main)](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/mobile-appium.yml) [![Newman](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/postman-newman.yml/badge.svg?branch=main)](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/postman-newman.yml) [![JMeter](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/jmeter-load.yml/badge.svg?branch=main)](https://github.com/SnnY-cyber/qa-automation-projects/actions/workflows/jmeter-load.yml)

My test automation projects: web, API, load and mobile. Most of them test public practice sites, and two test small apps I keep in this repo. None of the code comes from my job.

## Projects

| Folder | What it tests | Run |
|---|---|---|
| [`python-selenium`](python-selenium/README.md) | One store with five different users. Finds 13 bugs. | `pytest python-selenium` |
| [`mobile-appium`](mobile-appium/README.md) | A store app on Android. 19 of its 24 products crash it. | `npm test` |
| [`playwright-bdd`](playwright-bdd/README.md) | A small carrier app, with 22 Gherkin scenarios for API and UI | `npm test` |
| [`performance-jmeter`](performance-jmeter/README.md) | How many users a small API can handle, from 25 to 300 | `./performance-jmeter/run.sh` |
| [`web-api-automation`](web-api-automation/README.md) | Buying a product in Playwright, plus API checks and a screenshot test | `npm test` |
| [`postman`](postman/README.md) | Three API requests, run with Newman | `newman run postman/QA-API-Checks.postman_collection.json` |

Each folder's README has the install steps. Run the `npm` commands inside the project folder and the others from the repo root.

GitHub Actions runs everything except the screenshot test. The Appium tests run in an Android emulator there. The [`Jenkinsfile`](Jenkinsfile) has the Selenium and Newman steps, but I haven't run it on a Jenkins server.

If a run fails, check first that the practice site is up. SauceDemo and JSONPlaceholder aren't mine and they sometimes change.

[Why I test each thing where I do](docs/test-approach.md)
