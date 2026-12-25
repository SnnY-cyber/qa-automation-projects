import { app, byId } from './app';

export const login = {
  get button() { return $('~Tap to login with given credentials'); },
  get userError() { return byId('nameErrorTV'); },
  get passwordError() { return byId('passwordErrorTV'); },
  async open() {
    await $('~View menu').click();
    await $('~Login Menu Item').click();
    await this.button.waitForDisplayed();
  },
  async submit(user: string, password: string) {
    if (user) await app.fill('nameET', user);
    if (password) await app.fill('passwordET', password);
    await this.button.click();
  },
};

/** The demo account that the app itself shows on its login screen. */
export const demoUser = { name: 'bod@example.com', password: '10203040' };
