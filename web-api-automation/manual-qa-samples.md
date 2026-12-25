# Manual test samples

Both are for [SauceDemo](https://www.saucedemo.com/), a practice store.

## Test case: buy one product

**ID:** WEB-CHECKOUT-001  
**Priority:** High  
**Before you start:** Signed in as `standard_user`, on the product page, with an empty cart.

| Step | Action | Expected result |
|---|---|---|
| 1 | Add a product to the cart | The cart badge shows 1 |
| 2 | Open the cart and click Checkout | The customer form opens |
| 3 | Fill in first name, last name and postal code, then click Continue | The order overview opens |
| 4 | Click Finish | "Thank you for your order!" is shown |

## Bug report: last name overwrites first name

**User:** `problem_user`  
**Browser:** Chrome  
**Severity:** High. This user can't finish an order.

**Steps**

1. Sign in as `problem_user`.
2. Add a product to the cart, open the cart and click Checkout.
3. Type `QA` as the first name.
4. Type `Engineer` as the last name.

**Expected:** The first name stays `QA` and the last name is `Engineer`.  
**Actual:** What is typed as the last name goes into the first name field.  
**Compare:** The form works for `standard_user`.

SauceDemo leaves this bug in on purpose. My [Selenium tests](../python-selenium/README.md) found it, and `test_customer_form_keeps_what_was_typed` checks for it.
