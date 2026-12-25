import type { Page } from '@playwright/test';

/** Page object for the "My line" app. */
export class LinePage {
  readonly alert;
  readonly status;
  readonly balance;
  readonly signInButton;

  constructor(private readonly page: Page) {
    this.alert = page.getByRole('alert');
    this.status = page.getByRole('status');
    this.balance = page.getByTestId('balance');
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
  }

  async open() {
    await this.page.goto('/app');
  }

  async signIn(phone: string, pin: string) {
    await this.page.getByLabel('Phone number').fill(phone);
    await this.page.getByLabel('PIN').fill(pin);
    await this.signInButton.click();
  }

  async topUp(amount: number) {
    await this.page.getByLabel('Amount (TL)').fill(String(amount));
    await this.page.getByRole('button', { name: 'Top up' }).click();
  }

  async buy(name: string) {
    await this.page.getByRole('button', { name: `Buy ${name}` }).click();
  }

  async openEsimPayment() {
    await this.page.getByRole('button', { name: 'Switch to eSIM' }).click();
    await this.page.getByRole('heading', { name: 'eSIM payment' }).waitFor();
  }

  async returnFromPayment() {
    await this.page.getByRole('button', { name: 'Return to the app' }).click();
  }

  async damageSavedSession() {
    await this.page.evaluate(() => localStorage.setItem('session', '{"token":'));
  }
}
