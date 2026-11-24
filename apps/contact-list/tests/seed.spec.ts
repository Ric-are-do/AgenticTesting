import { test } from '@apps/contact-list/fixtures';

test.describe('Contact List seed', () => {
  test('seed', async ({ addUserPage }) => {
    await addUserPage.goto();
  });
});
