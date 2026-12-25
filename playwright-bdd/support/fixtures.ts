import { createBdd, test as base } from 'playwright-bdd';
import { ApiClient, type Subscriber } from './api-client';
import { LinePage } from './line-page';

type Fixtures = { api: ApiClient; line: LinePage; world: { subscriber: Subscriber } };

export const test = base.extend<Fixtures>({
  api: async ({ request }, use) => use(new ApiClient(request)),
  line: async ({ page }, use) => {
    // The app must never throw, whatever state the session is in.
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await use(new LinePage(page));
    if (errors.length) throw new Error(`The app threw: ${errors.join(', ')}`);
  },
  world: async ({}, use) => use({ subscriber: { phone: '', pin: '' } }),
});

export const { Given, When, Then } = createBdd(test);
