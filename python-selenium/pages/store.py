"""Page object for the SauceDemo store."""
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait

BASE_URL = 'https://www.saucedemo.com/'
PASSWORD = 'secret_sauce'
WAIT_SECONDS = 12


def test_id(value):
    return By.CSS_SELECTOR, f'[data-test="{value}"]'


test_id.__test__ = False


class Store:
    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, WAIT_SECONDS)

    def open(self):
        self.driver.get(BASE_URL)
        return self

    def log_in(self, username, password=PASSWORD):
        self.visible('username').send_keys(username)
        self.visible('password').send_keys(password)
        self.visible('login-button').click()
        return self

    def visible(self, name):
        return self.wait.until(EC.visibility_of_element_located(test_id(name)))

    def all(self, selector):
        return self.driver.find_elements(By.CSS_SELECTOR, selector)

    def error(self):
        return self.visible('error').text

    def wait_for_products(self):
        self.wait.until(lambda _: len(self.all('.inventory_item')) == 6)

    def image_sources(self):
        return [image.get_attribute('src') for image in self.all('.inventory_item img')]

    def prices(self):
        return [float(price.text.strip('$')) for price in self.all('.inventory_item_price')]

    def sort_by(self, value):
        Select(self.visible('product-sort-container')).select_by_value(value)
        self.dismiss_alert()

    def dismiss_alert(self):
        try:
            WebDriverWait(self.driver, 0.5).until(EC.alert_is_present()).accept()
        except TimeoutException:
            pass

    def cart_count(self):
        badges = self.all('[data-test="shopping-cart-badge"]')
        return int(badges[0].text) if badges else 0

    def add_all(self):
        names = [button.get_attribute('data-test') for button in self.all('button[data-test^="add-to-cart"]')]
        for name in names:
            self.driver.find_element(*test_id(name)).click()
            self.dismiss_alert()
        return len(names)

    def add(self, product='sauce-labs-backpack'):
        self.driver.find_element(*test_id(f'add-to-cart-{product}')).click()

    def remove(self, product='sauce-labs-backpack'):
        self.driver.find_element(*test_id(f'remove-{product}')).click()

    def open_customer_form(self):
        self.visible('shopping-cart-link').click()
        self.visible('checkout').click()

    def fill_customer(self):
        for name, value in (('firstName', 'QA'), ('lastName', 'Engineer'), ('postalCode', '06000')):
            self.visible(name).send_keys(value)

    def field(self, name):
        return self.visible(name).get_attribute('value')
