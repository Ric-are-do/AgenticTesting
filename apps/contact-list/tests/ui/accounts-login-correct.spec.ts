// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Log in with correct email and password', async ({ loginPage, account }) => {
    // 1. With an existing, logged-out account, open `/`
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.loginLabel).toBeVisible();

    // 2. Fill #email and #password with the account's values and click #submit
    const list = await loginPage.login(account.email, account.password);
    await expect(list.page).toHaveURL(/\/contactList$/);
    await expect(list.heading).toBeVisible();
  });
});
