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
  /** The texts on the screen, for a readable failure message. */
  async screenText() {
    const source = await driver.getPageSource();
    return [...source.matchAll(/ text="([^"]+)"/g)].map((match) => match[1]).join(' | ');
  },
  /** Closes the app the way Android does, without asking it, and opens it again. */
  async restart() {
    await driver.execute('mobile: terminateApp', { appId });
    await this.open();
  },
  /** The process id of the app, or an empty string if it isn't running. */
  async processId() {
    const output = await driver.execute('mobile: shell', { command: 'pidof', args: [appId, '||', 'true'] });
    return String(output).trim();
  },
  /**
   * Android can reopen an app after a crash, so a closed screen proves nothing. What counts is that the process ended.
   * After repeated crashes Android shows "keeps stopping" first and ends the process when that is closed.
   */
  async crashesAfter(action: () => Promise<void>) {
    const before = await this.processId();
    if (!before) throw new Error('The app was not running before the action');
    await action();
    await driver.pause(3_000);
    const closeApp = $('android=new UiSelector().resourceId("android:id/aerr_close")');
    if (await closeApp.isDisplayed()) {
      await closeApp.click();
      return true;
    }
    return (await this.processId()) !== before;
  },
  /** Fills a field and closes the keyboard, which can cover the next one. */
  async fill(id: string, value: string) {
    await (await scrollToId(id)).setValue(value);
    if (await driver.execute('mobile: isKeyboardShown')) await driver.execute('mobile: hideKeyboard');
  },
};
