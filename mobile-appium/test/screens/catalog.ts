import { byId } from './app';

export type Sort = 'Ascending order by name' | 'Descending order by name' | 'Ascending order by price' | 'Descending order by price';

export const catalog = {
  get list() { return $('~Displays all products of catalog'); },
  async sortBy(order: Sort) {
    await $('~Shows current sorting order and displays available sorting options').click();
    await $(`~${order}`).click();
    await $(`~${order}`).waitForDisplayed({ reverse: true });
  },
  async names() { return $$('~Product Title').map((el) => el.getText()); },
  async prices() { return $$('~Product Price').map(async (el) => Number((await el.getText()).replace(/[^\d.]/g, ''))); },
  /** Opens a product by its place in the list. The first one is 1. */
  async tapNumber(place: number) { await $$('~Product Image')[place - 1].click(); },
  async tap(name: string) {
    await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${name}"))`);
    await $(`//android.widget.TextView[@text="${name}"]/parent::*//*[@content-desc="Product Image"]`).click();
  },
  async openCart() { await $('~View cart').click(); },
  get badge() { return byId('cartTV'); },
};
