import { expect, type Page } from '@playwright/test';
import { LoggedInPage } from './logged-in-page';
import { ContactForm } from '../components/contact-form';
import type { Contact } from '../data/contacts';
import { ContactDetailsPage } from './contact-details-page';

/**
 * /editContact. The inputs are filled by JS after GET /contacts/:id; typing
 * before that is overwritten, so waitUntilLoaded() waits for the values.
 */
export class EditContactPage extends LoggedInPage {
  protected readonly path = '/editContact';
  readonly form: ContactForm;

  constructor(page: Page) {
    super(page, 'Edit Contact');
    this.form = new ContactForm(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.form.fields.firstName).not.toHaveValue('');
    // Values come from the page's script, so it has run; wait for "load" anyway
    // so the submit handler is certainly attached.
    await this.page.waitForLoadState('load');
  }

  /** Fills ('' clears a field) and submits; stays here when refused. */
  async submit(values: Partial<Contact>): Promise<void> {
    await this.form.fill(values);
    await this.form.submitButton.click();
  }

  async save(values: Partial<Contact>): Promise<ContactDetailsPage> {
    await this.submit(values);
    await this.page.waitForURL('**/contactDetails');
    const details = new ContactDetailsPage(this.page);
    await details.waitUntilLoaded();
    return details;
  }

  async cancel(): Promise<ContactDetailsPage> {
    await this.form.cancelButton.click();
    await this.page.waitForURL('**/contactDetails');
    const details = new ContactDetailsPage(this.page);
    await details.waitUntilLoaded();
    return details;
  }
}
