/**
 * A bug the demo store is known to have. `reach` gets to the screen and has to work.
 * `check` describes the right behaviour, so it has to fail. If it passes, the bug is gone and the test fails.
 */
export function knownBug(title: string, bug: string, reach: () => Promise<void>, check: () => Promise<void>) {
  it(`${title} [known bug: ${bug}]`, async () => {
    await reach();
    const symptom = await check().then(() => null, (error: Error) => error.message);
    if (symptom === null) throw new Error(`This bug is gone, so it can be a normal test now: ${bug}`);
    console.log(`Known bug seen: ${bug}\n${symptom}`);
  });
}
