// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Sign up a new user', async ({ loginPage, newUser }) => {
    // 1. Open `/` and click "Sign up" (#signup)
    await loginPage.goto();
    const addUser = await loginPage.openSignup();
    await expect(addUser.page).toHaveURL(/\/addUser$/);
    await expect(addUser.heading).toBeVisible();
    await expect(addUser.intro).toBeVisible();

    // 2. Fill #firstName, #lastName, a new #email and a 7+ character #password; click #submit
    const list = await addUser.signUp(newUser);
    await expect(list.page).toHaveURL(/\/contactList$/);
    await expect(list.heading).toBeVisible();
    await expect(list.addContactButton).toBeVisible();
    await expect(list.contactRows).toHaveCount(0);
  });
});
