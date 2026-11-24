import type { Locator, Page } from '@playwright/test';
import { contactFields, type Contact } from '../data/contacts';

/** The 11-field form shared by Add Contact and Edit Contact. */
export class ContactForm {
  readonly fields: Record<keyof Contact, Locator>;
  readonly submitButton: Locator;
  readonly cancelButton: Locator;
  /** Server validation text. A bare <span id="error"> with no role or label. */
  readonly error: Locator;

  constructor(readonly page: Page) {
    // No test ids. Labels differ between the two forms ("* First Name:" vs
    // "First Name:"), so inputs are found by their id, the field name the
    // site itself uses (see data/contacts.ts).
    this.fields = Object.fromEntries(
      contactFields.map((f) => [f, page.locator(`form input#${f}`)]),
    ) as Record<keyof Contact, Locator>;
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.error = page.locator('#error');
  }

  /** Fills the given fields ('' clears one); others are left as they are. */
  async fill(values: Partial<Contact>): Promise<void> {
    for (const f of contactFields) {
      const value = values[f];
      if (value !== undefined) await this.fields[f].fill(value);
    }
  }
}
