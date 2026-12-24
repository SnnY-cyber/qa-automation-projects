"""Bugs the suite found in the SauceDemo store. The store leaves them in on purpose for practice."""

KNOWN_BUGS = {
    'test_products_open_within_3_seconds[performance_glitch_user]': 'Products take over 5 seconds to open',
    'test_every_product_has_its_own_image[problem_user]': 'All six products show the same image',
    'test_sorting_by_price[problem_user]': 'Sorting changes nothing',
    'test_sorting_by_price[error_user]': 'Sorting changes nothing',
    'test_sorting_by_price[visual_user]': 'Prices are out of order after sorting',
    'test_every_product_can_be_added[problem_user]': 'Only 3 of 6 products reach the cart',
    'test_every_product_can_be_added[error_user]': 'Only 3 of 6 products reach the cart',
    'test_product_can_be_removed[problem_user]': 'Remove leaves the product in the cart',
    'test_product_can_be_removed[error_user]': 'Remove leaves the product in the cart',
    'test_customer_form_keeps_what_was_typed[problem_user]': 'Typing a last name overwrites the first name',
    'test_customer_form_keeps_what_was_typed[error_user]': 'The last name field stays empty',
    'test_order_can_be_finished[problem_user]': 'The order confirmation never appears',
    'test_order_can_be_finished[error_user]': 'The order confirmation never appears',
}
