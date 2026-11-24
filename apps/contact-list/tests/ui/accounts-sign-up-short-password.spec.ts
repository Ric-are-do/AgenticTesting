// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Sign up with a password shorter than 7 characters', async ({ addUserPage, newUser }) => {
    // 1. Open `/addUser`, fill names and a new email, password "abc12"; click #submit
    await addUserPage.goto();
    await addUserPage.submit({ ...newUser, password: 'abc12' });
    await expect(addUserPage.error).toContainText('is shorter than the minimum allowed length (7)');
    await expect(addUserPage.page).toHaveURL(/\/addUser$/);
  });
});
