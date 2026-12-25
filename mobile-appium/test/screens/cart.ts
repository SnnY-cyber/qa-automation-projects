import { byId } from './app';

export const cart = {
  get empty() { return byId('noItemTitleTV'); },
  get itemName() { return byId('titleTV'); },
  get count() { return byId('itemsTV'); },
  get total() { return byId('totalPriceTV'); },
  get decrease() { return $('~Decrease item quantity'); },
  get remove() { return $('~Removes product from cart'); },
  async checkout() { await $('~Confirms products for checkout').click(); },
};
