// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Cancel editing a contact', async ({ loggedIn, savedContact }) => {
    // 1. With the saved test contact, open Edit Contact, change #lastName to "Changed", click #cancel
    const edit = await (await loggedIn.openContact('Ann Lee')).edit();
    await edit.form.fill({ lastName: 'Changed' });
    const details = await edit.cancel();
    await expect(details.page).toHaveURL(/\/contactDetails$/);
    await expect(details.fields.lastName).toHaveText(savedContact.lastName);
  });
});
