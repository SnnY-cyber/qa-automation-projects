import { knownBug } from '../known-bug';
import { byId, scrollToId } from '../screens/app';
import { checkout } from '../screens/checkout';
import { openAddressForm, openPaymentForm } from '../steps';

describe('Checkout', () => {
  it('finishes an order and adds the delivery fee', async () => {
    await openPaymentForm();
    await checkout.fillCard();
    await checkout.review.click();
    await expect(checkout.total).toHaveText('$ 35.98'); // 29.99 + 5.99
    await checkout.placeOrder.click();
    await expect(checkout.complete).toHaveText('Checkout Complete');
  });

  it('names every required address field that is empty', async () => {
    await openAddressForm();
    await checkout.toPayment.click();
    for (const [id, message] of [
      ['fullNameErrorTV', 'Please provide your full name.'],
      ['address1ErrorTV', 'Please provide your address.'],
      ['cityErrorTV', 'Please provide your city.'],
      ['zipErrorTV', 'Please provide your zip'],
    ]) await expect(await scrollToId(id)).toHaveText(message);
  });

  knownBug('says that the country is missing', 'the message stops at "Please provide your"', async () => {
    await openAddressForm();
    await checkout.toPayment.click();
    await scrollToId('countryErrorTV');
  }, async () => { await expect(byId('countryErrorTV')).toHaveText(/country/i, { wait: 3_000 }); });

  knownBug('shows an error for an empty card number', 'there is no message', async () => {
    await openPaymentForm();
    await checkout.fillCard({ cardNumberET: '' });
    await checkout.review.click();
    await scrollToId('cardNumberET');
  }, async () => { await expect(byId('cardNumberErrorTV')).toBeDisplayed({ wait: 3_000 }); });

  knownBug('rejects a card number with one digit', 'it is accepted', async () => {
    await openPaymentForm();
    await checkout.fillCard({ cardNumberET: '4' });
    await checkout.review.click();
    await driver.pause(3_000);
  }, async () => { await expect(checkout.placeOrder).not.toBeDisplayed({ wait: 1_000 }); });
});
