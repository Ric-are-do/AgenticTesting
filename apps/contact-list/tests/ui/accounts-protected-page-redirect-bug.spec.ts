// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Logged-out visitor opening the contact list is sent to login', async ({ contactListPage, loginPage }) => {
    // Known bug (seen 2026-11-24): the empty Contact List page (with a Logout
    // button) is shown instead of the login page. Remove test.fail() once fixed.
    test.fail(true, 'Known bug: /contactList does not redirect a logged-out visitor to login');

    // 1. In a fresh browser, open `/contactList`
    await contactListPage.open();
    await expect(loginPage.heading).toBeVisible({ timeout: 5_000 });
    await expect(contactListPage.heading).toBeHidden();
  });
});
