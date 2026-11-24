// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Add a contact without first and last name', async ({ loggedIn }) => {
    // 1. Logged in, open Add Contact, fill only #email "x@example.com", click #submit
    const add = await loggedIn.openAddContact();
    await add.submit({ email: 'x@example.com' });
    await expect(add.form.error).toHaveText(
      'Contact validation failed: firstName: Path `firstName` is required., lastName: Path `lastName` is required.',
    );
    await expect(add.page).toHaveURL(/\/addContact$/);
  });
});
