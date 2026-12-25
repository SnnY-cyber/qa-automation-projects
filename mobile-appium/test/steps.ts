import { app } from './screens/app';
import { cart } from './screens/cart';
import { catalog } from './screens/catalog';
import { checkout } from './screens/checkout';
import { demoUser, login } from './screens/login';
import { product } from './screens/product';

/** Steps that more than one spec starts with. */
export async function openCartWithBackpack(quantity = 1) {
  await app.openFresh();
  await catalog.tapNumber(1);
  await product.add(quantity);
  await catalog.openCart();
  await cart.itemName.waitForDisplayed();
}

export async function openAddressForm() {
  await openCartWithBackpack();
  await cart.checkout();
  await login.submit(demoUser.name, demoUser.password);
  await checkout.toPayment.waitForDisplayed();
}

export async function openPaymentForm() {
  await openAddressForm();
  await checkout.fillAddress();
  await checkout.toPayment.click();
  await checkout.review.waitForDisplayed();
}
