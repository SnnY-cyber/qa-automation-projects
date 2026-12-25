import { knownBug } from '../known-bug';
import { app } from '../screens/app';
import { demoUser, login } from '../screens/login';

describe('Login', () => {
  beforeEach(async () => {
    await app.openFresh();
    await login.open();
  });

  it('signs in with the demo user', async () => {
    await login.submit(demoUser.name, demoUser.password);
    await $('~View menu').click();
    await expect($('~Logout Menu Item')).toBeDisplayed();
  });

  it('asks for the username', async () => {
    await login.submit('', demoUser.password);
    await expect(login.userError).toHaveText('Username is required');
  });

  it('asks for the password', async () => {
    await login.submit(demoUser.name, '');
    await expect(login.passwordError).toHaveText('Enter Password');
  });

  it('turns away a locked user', async () => {
    await login.submit('alice@example.com', demoUser.password);
    await expect(login.passwordError).toHaveText('Sorry this user has been locked out.');
  });

  knownBug('turns away a wrong password', 'any password works', () => login.submit(demoUser.name, 'wrong-password'), async () => {
    await driver.pause(3_000);
    await expect(login.button).toBeDisplayed({ wait: 1_000 });
  });
});
