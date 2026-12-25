export const appId = 'com.saucelabs.mydemoapp.android';

/** Finds an element by its Android resource id. */
export const byId = (id: string) => $(`android=new UiSelector().resourceId("${appId}:id/${id}")`);
export const byText = (text: string) => $(`android=new UiSelector().text("${text}")`);

/** Scrolls until an element with this resource id is on the screen. */
export const scrollToId = (id: string) =>
  $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().resourceId("${appId}:id/${id}"))`);

export const app = {
  /** Clears everything the app has saved and opens it on the product list. */
  async openFresh() {
    await driver.execute('mobile: terminateApp', { appId });
    await driver.execute('mobile: clearApp', { appId });
    await this.open();
  },
  async open() {
    await driver.execute('mobile: activateApp', { appId });
    await $('~Displays all products of catalog').waitForDisplayed({ timeout: 40_000 });
  },
  async isRunning() {
    return (await driver.execute('mobile: queryAppState', { appId })) === 4;
  },
  /** Fills a field and closes the keyboard, which can cover the next one. */
  async fill(id: string, value: string) {
    await (await scrollToId(id)).setValue(value);
    if (await driver.execute('mobile: isKeyboardShown')) await driver.execute('mobile: hideKeyboard');
  },
};
