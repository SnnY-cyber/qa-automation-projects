import { randomUUID } from 'node:crypto';
import { expect } from '@playwright/test';
import { Given, Then, When } from '../support/fixtures';

Given('a subscriber with {int} TL', async ({ api, world }, balance: number) => {
  world.subscriber = await api.createSubscriber(balance);
});

Given('a signed-in subscriber with {int} TL', async ({ api, world }, balance: number) => {
  world.subscriber = await api.createSubscriber(balance);
  await api.signIn(world.subscriber.phone, world.subscriber.pin);
});

Given('their session has expired', async ({ api, world }) => {
  await api.expireSessions(world.subscriber);
});

When('they sign in with the right PIN', async ({ api, world }) => {
  await api.signIn(world.subscriber.phone, world.subscriber.pin);
});

When('they sign in with a wrong PIN', async ({ api, world }) => {
  await api.signIn(world.subscriber.phone, '0000');
});

When('they sign in with a wrong PIN {int} times', async ({ api, world }, times: number) => {
  for (let i = 0; i < times; i++) await api.signIn(world.subscriber.phone, '0000');
});

When('they ask for their balance', async ({ api }) => {
  await api.askForBalance();
});

When('they top up {int} TL', async ({ api }, amount: number) => {
  await api.topUp(amount);
});

When('they buy the {string} package', async ({ api }, id: string) => {
  await api.buy(id);
});

When('they send the same purchase of {string} twice', async ({ api }, id: string) => {
  const key = randomUUID();
  await api.buy(id, key);
  await api.buy(id, key);
});

Then('the response status is {int}', async ({ api }, status: number) => {
  expect(api.response.status()).toBe(status);
});

Then('the balance is {int} TL', async ({ api }, balance: number) => {
  expect(await api.balance()).toBe(balance);
});

Then('their session can read the balance', async ({ api }) => {
  expect(await api.balance()).toBe(100);
});
