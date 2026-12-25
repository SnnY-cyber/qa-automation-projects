import { expect } from '@playwright/test';
import { Given, Then, When } from '../support/fixtures';

Given('they are signed in to the app', async ({ line, world }) => {
  await line.open();
  await line.signIn(world.subscriber.phone, world.subscriber.pin);
  await expect(line.balance).toBeVisible();
});

Given('they are on the eSIM payment page', async ({ line }) => {
  await line.openEsimPayment();
});

Given('the session saved on the phone is damaged', async ({ line }) => {
  await line.damageSavedSession();
});

When('they sign in to the app', async ({ line, world }) => {
  await line.open();
  await line.signIn(world.subscriber.phone, world.subscriber.pin);
});

When('they sign in to the app with PIN {string}', async ({ line, world }, pin: string) => {
  await line.open();
  await line.signIn(world.subscriber.phone, pin);
});

When('they top up {int} TL in the app', async ({ line }, amount: number) => {
  await line.topUp(amount);
});

When('they buy {string} in the app', async ({ line }, name: string) => {
  await line.buy(name);
});

When('they return to the app', async ({ line }) => {
  await line.returnFromPayment();
});

When('they close and reopen the app', async ({ line }) => {
  await line.open();
});

Then('the app shows a balance of {string}', async ({ line }, balance: string) => {
  await expect(line.balance).toHaveText(balance);
});

Then('the app says {string}', async ({ line }, message: string) => {
  await expect(line.alert).toHaveText(message);
});

Then('the app confirms {string}', async ({ line }, message: string) => {
  await expect(line.status).toHaveText(message);
});

Then('the app asks them to sign in again', async ({ line }) => {
  await expect(line.alert).toHaveText('Your session has expired. Sign in again.');
  await expect(line.signInButton).toBeVisible();
});

Then('the app shows the sign-in form', async ({ line }) => {
  await expect(line.signInButton).toBeVisible();
});
