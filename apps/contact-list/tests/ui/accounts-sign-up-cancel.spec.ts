// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Cancel sign up returns to login', async ({ addUserPage }) => {
    // 1. Open `/addUser`, type a first name, click #cancel
    await addUserPage.goto();
    await addUserPage.firstName.fill('Never');
    const login = await addUserPage.cancel();
    await expect(login.page).toHaveURL(/\/login$/);
    await expect(login.heading).toBeVisible();
    await expect(login.email).toBeVisible();
    await expect(login.password).toBeVisible();
  });
});
