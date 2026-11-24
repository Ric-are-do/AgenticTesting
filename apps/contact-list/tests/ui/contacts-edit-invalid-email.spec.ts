// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Edit a contact with an invalid email', async ({ loggedIn, savedContact }) => {
    // 1. With the saved test contact, open Edit Contact, set #email "bad", click #submit
    const edit = await (await loggedIn.openContact('Ann Lee')).edit();
    await edit.submit({ email: 'bad' });
    await expect(edit.form.error).toHaveText('Validation failed: email: Email is invalid');
    await expect(edit.page).toHaveURL(/\/editContact$/);

    // 2. Click #cancel
    const details = await edit.cancel();
    await expect(details.page).toHaveURL(/\/contactDetails$/);
    await expect(details.fields.email).toHaveText(savedContact.email!);
  });
});
