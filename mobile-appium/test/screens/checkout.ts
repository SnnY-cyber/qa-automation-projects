import { app, byId } from './app';

export const address = { fullNameET: 'Ada Test', address1ET: 'Deneme Sokak 1', cityET: 'Ankara', zipET: '06000', countryET: 'Türkiye' };
/** Made-up card details. The app never sends them anywhere. */
export const card = { nameET: 'Ada Test', cardNumberET: '4111111111111111', expirationDateET: '1230', securityCodeET: '123' };

export const checkout = {
  get toPayment() { return $('~Saves user info for checkout'); },
  get review() { return $('~Saves payment info and launches screen to review checkout data'); },
  get placeOrder() { return $('~Completes the process of checkout'); },
  get total() { return byId('totalAmountTV'); },
  get complete() { return byId('completeTV'); },
  async fillAddress() {
    for (const [id, value] of Object.entries(address)) await app.fill(id, value);
  },
  async fillCard(changes: Partial<typeof card> = {}) {
    for (const [id, value] of Object.entries({ ...card, ...changes })) if (value) await app.fill(id, value);
  },
};
