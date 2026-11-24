// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Contact Details page has a page title', async ({ loggedIn, savedContact }) => {
    // Known bug (seen 2026-11-24): /contactDetails has an empty <title> (other
    // pages have one, e.g. "My Contacts"). Remove test.fail() once fixed.
    test.fail(true, 'Known bug: /contactDetails has an empty page title');

    // 1. With the saved test contact, open its details
    const details = await loggedIn.openContact(`${savedContact.firstName} ${savedContact.lastName}`);
    expect(await details.title()).not.toBe('');
  });
});
