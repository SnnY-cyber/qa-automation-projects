import { knownBug } from '../known-bug';
import { app, appId, byId } from '../screens/app';
import { cart } from '../screens/cart';
import { catalog } from '../screens/catalog';
import { product } from '../screens/product';
import { openAddressForm, openCartWithBackpack } from '../steps';

/** Things that happen on a phone but not in a browser. */
describe('Interruptions', () => {
  it('keeps the cart after 10 seconds in the background', async () => {
    await openCartWithBackpack(2);
    await driver.execute('mobile: backgroundApp', { seconds: 10 });
    await expect(cart.count).toHaveText('2 Items');
  });

  it('keeps a half-filled form when a call comes in', async () => {
    await openAddressForm();
    await app.fill('fullNameET', 'Ada Test');
    const phoneNumber = '5550000000';
    const crashed = await app.crashesAfter(async () => {
      await driver.execute('mobile: gsmCall', { phoneNumber, action: 'call' });
      await driver.pause(4_000);
      await driver.execute('mobile: gsmCall', { phoneNumber, action: 'cancel' });
    });
    await expect(byId('fullNameET')).toHaveText('Ada Test');
    expect(crashed).toBe(false);
  });

  it('can still add to the cart without a connection', async () => {
    await app.openFresh();
    await driver.execute('mobile: setConnectivity', { wifi: false, data: false });
    try {
      await catalog.tapNumber(1);
      await product.add();
      await expect(catalog.badge).toHaveText('1');
    } finally {
      await driver.execute('mobile: setConnectivity', { wifi: true, data: true });
    }
  });

  knownBug('keeps the cart after the app is closed', 'the cart is empty', async () => {
    await openCartWithBackpack();
    await driver.execute('mobile: terminateApp', { appId });
    await app.open();
  }, async () => { await expect(catalog.badge).toHaveText('1', { wait: 3_000 }); });
});
