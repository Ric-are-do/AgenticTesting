// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Log out', async ({ loggedIn, contactListPage }) => {
    // 1. Log in and add a contact "Logout Check"
    const add = await loggedIn.openAddContact();
    const list = await add.add({ firstName: 'Logout', lastName: 'Check' });
    await expect(list.row('Logout Check')).toBeVisible();

    // 2. Click "Logout" (#logout)
    const login = await list.logout();
    await expect(login.page).toHaveURL(/\/$/);
    await expect(login.email).toBeVisible();

    // 3. Open `/contactList`
    await contactListPage.open();
    await expect(contactListPage.table).toBeHidden();
    await expect(contactListPage.row('Logout Check')).toHaveCount(0);
  });
});
