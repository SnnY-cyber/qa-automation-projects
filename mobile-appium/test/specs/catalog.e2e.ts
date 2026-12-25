import { knownBug } from '../known-bug';
import { app } from '../screens/app';
import { allProducts, catalog, type Sort } from '../screens/catalog';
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
    expect(await app.crashesAfter(() => catalog.tapNumber(1))).toBe(false);
    await expect(product.name).toHaveText(first);
  });

  let crashed = true;
  knownBug('opens the second product', 'the app crashes', async () => {
    crashed = await app.crashesAfter(() => catalog.tapNumber(2));
  }, async () => { expect(crashed).toBe(false); });

  const crashing: string[] = [];
  knownBug('opens every product', '19 of 24 crash the app', async () => {
    for (const name of allProducts) {
      if (await app.crashesAfter(() => catalog.tap(name))) crashing.push(name);
      else if ((await product.name.getText().catch(() => '')) !== name) throw new Error(`${name} did not open. On the screen: ${await app.screenText()}`);
      await app.restart(); // the list starts from the top again
    }
    console.log(`Opened without a crash: ${allProducts.filter((name) => !crashing.includes(name)).join(', ')}`);
    expect([0, 19]).toContain(crashing.length);
  }, async () => { expect(crashing).toEqual([]); });
});
