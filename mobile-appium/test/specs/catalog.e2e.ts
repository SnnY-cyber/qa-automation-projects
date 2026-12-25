import { knownBug } from '../known-bug';
import { app } from '../screens/app';
import { catalog, type Sort } from '../screens/catalog';
import { product } from '../screens/product';

describe('Product list', () => {
  beforeEach(() => app.openFresh());

  const byName = (a: string, b: string) => (a < b ? -1 : 1);
  const names: [Sort, (a: string, b: string) => number][] = [
    ['Ascending order by name', byName],
    ['Descending order by name', (a, b) => byName(b, a)],
  ];
  for (const [order, compare] of names) {
    it(`sorts: ${order}`, async () => {
      await catalog.sortBy(order);
      const shown = await catalog.names();
      expect(shown.length).toBeGreaterThan(1);
      expect(shown).toEqual([...shown].sort(compare));
    });
  }

  it('sorts: Ascending order by price', async () => {
    await catalog.sortBy('Ascending order by price');
    const shown = await catalog.prices();
    expect(shown[0]).toBe(7.99);
    expect(shown).toEqual([...shown].sort((a, b) => a - b));
  });

  it('sorts: Descending order by price', async () => {
    await catalog.sortBy('Descending order by price');
    const shown = await catalog.prices();
    expect(shown[0]).toBe(49.99);
    expect(shown).toEqual([...shown].sort((a, b) => b - a));
  });

  it('opens the first product', async () => {
    const [first] = await catalog.names();
    await catalog.tapNumber(1);
    await expect(product.name).toHaveText(first);
  });

  knownBug('opens the second product', 'the app crashes', () => catalog.tapNumber(2), async () => {
    await product.addButton.waitForDisplayed({ timeout: 8_000 });
    expect(await app.isRunning()).toBe(true);
  });

  knownBug('opens a product further down the list', 'the app crashes', () => catalog.tap('Sauce Labs Bike Light'), async () => {
    await product.addButton.waitForDisplayed({ timeout: 8_000 });
    expect(await app.isRunning()).toBe(true);
  });
});
