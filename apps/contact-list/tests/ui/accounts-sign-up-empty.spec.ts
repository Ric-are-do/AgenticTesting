// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Sign up with all fields empty', async ({ addUserPage }) => {
    // 1. Open `/addUser` and click #submit without filling anything
    await addUserPage.goto();
    await addUserPage.submit({});
    await expect(addUserPage.error).toContainText('User validation failed');
    await expect(addUserPage.error).toContainText('Path `firstName` is required.');
    await expect(addUserPage.error).toContainText('Path `lastName` is required.');
    await expect(addUserPage.error).toContainText('Email is invalid');
    await expect(addUserPage.error).toContainText('Path `password` is required.');
    await expect(addUserPage.page).toHaveURL(/\/addUser$/);
  });
});
