// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Delete a contact', async ({ loggedIn, savedContact, contactListPage }) => {
    // 1. With the saved test contact, open its details and click "Delete Contact" (#delete)
    // 2. Accept the dialog
    const details = await loggedIn.openContact(`${savedContact.firstName} ${savedContact.lastName}`);
    const message = await details.delete(true);
    expect(message).toBe('Are you sure you want to delete this contact?');
    await contactListPage.waitUntilLoaded();
    await expect(contactListPage.page).toHaveURL(/\/contactList$/);
    await expect(contactListPage.row('Ann Lee')).toHaveCount(0);
  });
});
