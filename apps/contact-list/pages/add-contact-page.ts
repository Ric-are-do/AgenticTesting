import { expect, type Page } from '@playwright/test';
import { LoggedInPage } from './logged-in-page';
import { ContactForm } from '../components/contact-form';
import type { Contact } from '../data/contacts';
import { ContactListPage } from './contact-list-page';

/** /addContact. */
export class AddContactPage extends LoggedInPage {
  protected readonly path = '/addContact';
  readonly form: ContactForm;

  constructor(page: Page) {
    super(page, 'Add Contact');
    this.form = new ContactForm(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    // The page's script (end of <body>) attaches the submit handler; before
    // the load event a click does a native form submit to /addContact? instead.
    await this.page.waitForLoadState('load');
  }

  /** Fills and submits; stays here when the server refuses. */
  async submit(contact: Partial<Contact>): Promise<void> {
    await this.form.fill(contact);
    await this.form.submitButton.click();
  }

  async add(contact: Contact): Promise<ContactListPage> {
    await this.submit(contact);
    const list = new ContactListPage(this.page);
    await list.waitUntilLoaded();
    await expect(list.row(`${contact.firstName} ${contact.lastName}`).first()).toBeVisible();
    return list;
  }

  async cancel(): Promise<ContactListPage> {
    await this.form.cancelButton.click();
    const list = new ContactListPage(this.page);
    await list.waitUntilLoaded();
    return list;
  }
}
