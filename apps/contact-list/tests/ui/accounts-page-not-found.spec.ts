// spec: apps/contact-list/specs/accounts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Accounts', () => {
  test('Unknown page shows Page Not Found', async ({ notFoundPage }) => {
    // 1. Open `/no-such-page`
    await notFoundPage.open('/no-such-page');
    expect(await notFoundPage.title()).toBe('404');
    await expect(notFoundPage.heading).toBeVisible();
  });
});
