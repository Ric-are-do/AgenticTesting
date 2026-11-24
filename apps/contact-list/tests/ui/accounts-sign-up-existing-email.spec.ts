// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Sign up with an email already in use', async ({ addUserPage, account }) => {
    // 1. With an existing account, open `/addUser` and sign up again with the same email
    await addUserPage.goto();
    await addUserPage.submit(account);
    await expect(addUserPage.error).toHaveText('Email address is already in use');
    await expect(addUserPage.page).toHaveURL(/\/addUser$/);
  });
});
