// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Cancel adding a contact', async ({ loggedIn }) => {
    // 1. Logged in, open Add Contact, fill names "Never Saved", click #cancel
    const add = await loggedIn.openAddContact();
    await add.form.fill({ firstName: 'Never', lastName: 'Saved' });
    const list = await add.cancel();
    await expect(list.page).toHaveURL(/\/contactList$/);
    await expect(list.row('Never Saved')).toHaveCount(0);
  });
});
