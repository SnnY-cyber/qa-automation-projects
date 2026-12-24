"""Runs the same checks for every SauceDemo user. Some of those users are broken on purpose."""
import time

import pytest

from pages.store import Store

USERS = ['standard_user', 'problem_user', 'performance_glitch_user', 'error_user', 'visual_user']


@pytest.fixture(params=USERS)
def store(request, driver):
    store = Store(driver).open().log_in(request.param)
    store.wait_for_products()
    return store


@pytest.mark.parametrize('username', USERS)
def test_products_open_within_3_seconds(driver, username):
    store = Store(driver).open()
    start = time.monotonic()
    store.log_in(username).wait_for_products()
    assert time.monotonic() - start < 3


def test_every_product_has_its_own_image(store):
    assert len(set(store.image_sources())) == 6


def test_sorting_by_price(store):
    store.sort_by('lohi')
    prices = store.prices()
    assert prices == sorted(prices)


def test_every_product_can_be_added(store):
    added = store.add_all()
    assert store.cart_count() == added


def test_product_can_be_removed(store):
    store.add()
    store.remove()
    assert store.cart_count() == 0


def test_customer_form_keeps_what_was_typed(store):
    store.add()
    store.open_customer_form()
    store.fill_customer()
    assert (store.field('firstName'), store.field('lastName'), store.field('postalCode')) == ('QA', 'Engineer', '06000')


def test_order_can_be_finished(store):
    store.add()
    store.open_customer_form()
    store.fill_customer()
    store.visible('continue').click()
    store.visible('finish').click()
    assert store.visible('complete-header').text == 'Thank you for your order!'
