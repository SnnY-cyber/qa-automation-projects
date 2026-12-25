# Selenium: one store, five users

SauceDemo is a practice store with users that are broken on purpose. I sign in as each one and run the same seven checks. If a check passes for one user and fails for another, there is a bug.

| Check | standard | problem | performance_glitch | error | visual |
|---|---|---|---|---|---|
| Products open within 3 seconds | pass | pass | **bug** | pass | pass |
| Every product has its own image | pass | **bug** | pass | pass | pass |
| Sorting by price | pass | **bug** | pass | **bug** | **bug** |
| Every product can be added to the cart | pass | **bug** | pass | **bug** | pass |
| A product can be removed | pass | **bug** | pass | **bug** | pass |
| The customer form keeps what was typed | pass | **bug** | pass | **bug** | pass |
| The order can be finished | pass | **bug** | pass | **bug** | pass |

The 13 bugs are listed in [`known_bugs.py`](known_bugs.py) and marked as expected failures. A new bug fails the run. So does a fixed one, which keeps the list up to date.

`tests/test_login.py` covers four login errors: wrong password, locked user, empty username and empty password.

## Six failures that weren't bugs

The first runs had 19 failures, and some of them moved to a different test on the next run. The demo password is on Chrome's list of leaked passwords. Chrome's warning covered the page and the tests' clicks never reached the store. With the warning turned off in [`tests/conftest.py`](tests/conftest.py), 13 failures were left and they were the same in every run.

## Run

Requires Python 3.11+ and Google Chrome.

```bash
python -m pip install -r python-selenium/requirements.txt
pytest python-selenium
```

GitHub Actions adds the table above to each run page and uploads screenshots of unexpected failures.
