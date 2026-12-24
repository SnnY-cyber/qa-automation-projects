import pytest
from pathlib import Path
from selenium import webdriver

from known_bugs import KNOWN_BUGS

ARTIFACTS = Path(__file__).parent.parent / 'artifacts'

@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument('--headless=new')
    options.add_argument('--no-sandbox')
    options.add_argument('--disable-dev-shm-usage')
    # The demo password is on Chrome's leaked list. Its warning covers the page and swallows clicks.
    options.add_experimental_option('prefs', {
        'credentials_enable_service': False,
        'profile.password_manager_enabled': False,
        'profile.password_manager_leak_detection': False,
    })
    browser = webdriver.Chrome(options=options)
    browser.set_window_size(1440, 1000)
    yield browser
    browser.quit()

@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()
    if report.when == 'call' and report.failed:
        browser = item.funcargs.get('driver')
        if browser:
            ARTIFACTS.mkdir(exist_ok=True)
            browser.save_screenshot(str(ARTIFACTS / f'{item.name}.png'))


def pytest_collection_modifyitems(items):
    # A known bug doesn't turn the run red. If it gets fixed, xfail_strict does, so the list stays true.
    for item in items:
        if item.name in KNOWN_BUGS:
            item.add_marker(pytest.mark.xfail(reason=KNOWN_BUGS[item.name]))
