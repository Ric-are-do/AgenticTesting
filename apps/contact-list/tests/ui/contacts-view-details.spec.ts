// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';
import { contactFields } from '@apps/contact-list/data/contacts';

test.describe('Contacts', () => {
  test("View a contact's details", async ({ loggedIn, savedContact }) => {
    // 1. With the saved test contact, click its row on the contact list
    const details = await loggedIn.openContact('Ann Lee');
    await expect(details.page).toHaveURL(/\/contactDetails$/);
    await expect(details.heading).toBeVisible();
    for (const field of contactFields) {
      await expect(details.fields[field]).toHaveText(savedContact[field]!);
    }

    // 2. Click "Return to Contact List" (#return)
    const list = await details.returnToList();
    await expect(list.page).toHaveURL(/\/contactList$/);
    await expect(list.row('Ann Lee')).toBeVisible();
  });
});
