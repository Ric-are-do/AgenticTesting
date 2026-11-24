// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';
import { annLee } from '@apps/contact-list/data/contacts';

test.describe('Contacts', () => {
  test('Add a contact with every field', async ({ loggedIn }) => {
    // 1. Logged in, on `/contactList`, click "Add a New Contact" (#add-contact)
    const add = await loggedIn.openAddContact();
    await expect(add.page).toHaveURL(/\/addContact$/);
    await expect(add.heading).toBeVisible();

    // 2. Fill all 11 fields with the test contact and click #submit
    const list = await add.add(annLee);
    await expect(list.page).toHaveURL(/\/contactList$/);
    await expect(list.contactRows).toHaveCount(1);
    expect(await list.rowCells('Ann Lee')).toEqual([
      'Ann Lee', '1990-05-10', 'ann.lee@example.com', '8005551234',
      '1 Main St Apt 2', 'Austin TX 78701', 'USA',
    ]);
  });
});
