// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Add a contact with only the required names', async ({ loggedIn }) => {
    // 1. Logged in, open Add Contact, fill only #firstName "Solo" and #lastName "Name", click #submit
    const add = await loggedIn.openAddContact();
    const list = await add.add({ firstName: 'Solo', lastName: 'Name' });
    await expect(list.page).toHaveURL(/\/contist$/);
    const [name, birthdate, email, phone, , , country] = await list.rowCells('Solo Name');
    expect(name).toBe('Solo Name');
    expect([birthdate, email, phone, country]).toEqual(['', '', '', '']);
  });
});
