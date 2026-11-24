// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Adding a contact while logged out tells the user to log in', async ({ addContactPage, loginPage }) => {
    // Known bug (seen 2026-11-24): #error shows "undefined" (the 401 answer
    // has no message) and the page stays on /addContact. Remove test.fail() once fixed.
    test.fail(true, 'Known bug: adding a contact while logged out shows the error "undefined"');

    // 1. In a fresh browser (no account), open `/addContact`, fill names "No Auth", click #submit
    await addContactPage.goto();
    await addContactPage.submit({ firstName: 'No', lastName: 'Auth' });
    await expect(addContactPage.form.error.or(loginPage.heading)).toBeVisible();
    await expect(addContactPage.form.error).not.toHaveText('undefined', { timeout: 3_000 });
  });
});
