import pytest

from pages.store import Store


@pytest.mark.parametrize(
    ('username', 'password', 'message'),
    [
        ('wrong_user', 'wrong_password', 'Username and password do not match'),
        ('locked_out_user', 'secret_sauce', 'this user has been locked out'),
        ('', 'secret_sauce', 'Username is required'),
        ('standard_user', '', 'Password is required'),
    ],
)
def test_login_error(driver, username, password, message):
    store = Store(driver).open().log_in(username, password)
    assert message in store.error()
    assert not store.all('.inventory_item')
