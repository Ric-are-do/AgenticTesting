// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Keep a contact when deletion is dismissed', async ({ loggedIn, savedContact }) => {
    // 1. With the saved test contact, open its details, click #delete and dismiss the dialog
    const details = await loggedIn.openContact('Ann Lee');
    await details.delete(false);
    await expect(details.page).toHaveURL(/\/contactDetails$/);
    await expect(details.fields.firstName).toHaveText(savedContact.firstName);

    // 2. Click #return
    const list = await details.returnToList();
    await expect(list.row('Ann Lee')).toBeVisible();
  });
});
