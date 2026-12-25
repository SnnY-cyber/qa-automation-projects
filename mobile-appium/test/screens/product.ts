import { byId, scrollToId } from './app';

export const product = {
  get name() { return byId('productTV'); },
  get quantity() { return byId('noTV'); },
  get addButton() { return $('~Tap to add product to cart'); },
  async add(quantity = 1) {
    await scrollToId('cartBt');
    for (let i = 1; i < quantity; i++) await $('~Increase item quantity').click();
    await this.addButton.click();
  },
  async decrease() {
    await scrollToId('cartBt');
    await $('~Decrease item quantity').click();
  },
};
