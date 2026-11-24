// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Log in with a wrong password', async ({ loginPage, account }) => {
    // 1. With an existing account, open `/`, fill its email and a wrong password, click #submit
    await loginPage.goto();
    await loginPage.submitLogin(account.email, `${account.password}-wrong`);
    await expect(loginPage.error).toHaveText('Incorrect username or password');
    await expect(loginPage.page).toHaveURL(/\/$/);
  });
});
