// spec: apps/contact-list/specs/contacts.md
// seed: apps/contact-list/tests/seed.spec.ts

import { test, expect } from '@apps/contact-list/fixtures';

test.describe('Contacts', () => {
  test('Edit a contact', async ({ loggedIn, savedContact }) => {
    // 1. With the saved test contact, open its details and click "Edit Contact" (#edit-contact)
    const details = await loggedIn.openContact('Ann Lee');
    const edit = await details.edit();
    await expect(edit.page).toHaveURL(/\/editContact$/);
    await expect(edit.heading).toBeVisible();
    await expect(edit.form.fields.firstName).toHaveValue('Ann');
    await expect(edit.form.fields.city).toHaveValue('Austin');

    // 2. Change #firstName to "Anna", #city to "Dallas", clear #phone; click #submit
    const updated = await edit.save({ firstName: 'Anna', city: 'Dallas', phone: '' });
    await expect(updated.page).toHaveURL(/\/contactDetails$/);
    await expect(updated.fields.firstName).toHaveText('Anna');
    await expect(updated.fields.city).toHaveText('Dallas');
    await expect(updated.fields.phone).toBeEmpty();
    await expect(updated.fields.lastName).toHaveText(savedContact.lastName);
    await expect(updated.fields.email).toHaveText(savedContact.email!);
    await expect(updated.fields.postalCode).toHaveText(savedContact.postalCode!);

    // 3. Click #return
    const list = await updated.returnToList();
    await expect(list.row('Anna Lee')).toBeVisible();
    await expect(list.row('Anna Lee')).toContainText('Dallas TX 78701');
    await expect(list.row('Ann Lee')).toHaveCount(0);
  });
});
