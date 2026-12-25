import { knownBug } from '../known-bug';
import { app } from '../screens/app';
import { cart } from '../screens/cart';
import { catalog } from '../screens/catalog';
import { product } from '../screens/product';
import { openCartWithBackpack } from '../steps';

/** How long the cart takes to show that it is empty after a tap. */
async function secondsUntilEmpty(tap: () => Promise<void>) {
  const start = Date.now();
  await tap();
  await cart.empty.waitForDisplayed({ timeout: 30_000 });
  return (Date.now() - start) / 1000;
}

describe('Cart', () => {
  it('shows the added product and its price', async () => {
    await openCartWithBackpack();
    await expect(cart.itemName).toHaveText('Sauce Labs Backpack');
    await expect(cart.count).toHaveText('1 Items');
    await expect(cart.total).toHaveText('$ 29.99');
  });

  it('multiplies the price by the quantity', async () => {
    await openCartWithBackpack(3);
    await expect(cart.count).toHaveText('3 Items');
    await expect(cart.total).toHaveText('$ 89.97');
  });

  it('does not add a product with quantity 0', async () => {
    await app.openFresh();
    await catalog.tapNumber(1);
    await product.decrease();
    await expect(product.quantity).toHaveText('0');
    await expect(product.addButton).toBeDisabled();
  });

  it('empties when the quantity goes down to 0', async () => {
    await openCartWithBackpack();
    expect(await secondsUntilEmpty(() => cart.decrease.click())).toBeLessThan(5);
  });

  let seconds = 0;
  knownBug('Remove Item answers in 5 seconds', 'the screen freezes', async () => {
    await openCartWithBackpack();
    seconds = await secondsUntilEmpty(() => cart.remove.click());
  }, async () => { expect(seconds).toBeLessThan(5); });

  knownBug('adds one Bolt T-Shirt', '10 are added', async () => {
    await app.openFresh();
    await catalog.sortBy('Ascending order by price');
    await catalog.tap('Sauce Labs Bolt T-Shirt');
    await product.add();
    await catalog.badge.waitForDisplayed();
  }, async () => { await expect(catalog.badge).toHaveText('1', { wait: 3_000 }); });
});
