// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Add a contact with invalid birthdate, email and phone', async ({ loggedIn }) => {
    // 1. Logged in, open Add Contact, fill names, #birthdate "1990-13-45", #email "bad", #phone "abc"; click #submit
    const add = await loggedIn.openAddContact();
    await add.submit({ firstName: 'Bad', lastName: 'Values', birthdate: '1990-13-45', email: 'bad', phone: 'abc' });
    await expect(add.form.error).toContainText('Birthdate is invalid');
    await expect(add.form.error).toContainText('Email is invalid');
    await expect(add.form.error).toContainText('Phone number is invalid');
    await expect(add.page).toHaveURL(/\/addContact$/);

    // 2. Click #cancel
    const list = await add.cancel();
    await expect(list.contactRows).toHaveCount(0);
  });
});
