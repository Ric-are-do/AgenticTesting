import { expect, type Locator, type Page } from '@playwright/test';
import { LoggedInPage } from './logged-in-page';
import { contactFields, type Contact } from '../data/contacts';
import { ContactListPage } from './contact-list-page';
import { EditContactPage } from './edit-contact-page';

/**
 * /contactDetails. Knows the contact from localStorage (set by clicking a
 * list row) and fills its spans after GET /contacts/:id.
 */
export class ContactDetailsPage extends LoggedInPage {
  protected readonly path = '/contactDetails';
  /** One <span id=field> per field. Spans have no role or label target, so by id. */
  readonly fields: Record<keyof Contact, Locator>;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly returnButton: Locator;

  constructor(page: Page) {
    super(page, 'Contact Details');
    this.fields = Object.fromEntries(
      contactFields.map((f) => [f, page.locator(`#contactDetails span#${f}`)]),
    ) as Record<keyof Contact, Locator>;
    this.editButton = page.getByRole('button', { name: 'Edit Contact' });
    this.deleteButton = page.getByRole('button', { name: 'Delete Contact' });
    this.returnButton = page.getByRole('button', { name: 'Return to Contact List' });
  }

  /** Loaded once the contact has been fetched (first name is always set). */
  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.fields.firstName).not.toBeEmpty();
    // The Delete handler is attached by the same script; wait for "load" too.
    await this.page.waitForLoadState('load');
  }

  /**
   * Clicks Delete Contact and answers the confirm dialog; returns its
   * message. Accepting deletes the contact and goes back to the list.
   */
  async delete(accept: boolean): Promise<string> {
    // confirm() blocks the page, so click() only returns once the dialog is
    // answered: answer it from a listener set up before the click.
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await (accept ? dialog.accept() : dialog.dismiss());
    });
    await this.deleteButton.click();
    if (accept) await this.page.waitForURL('**/contactList');
    return message;
  }

  async edit(): Promise<EditContactPage> {
    await this.editButton.click();
    const edit = new EditContactPage(this.page);
    await edit.waitUntilLoaded();
    return edit;
  }

  async returnToList(): Promise<ContactListPage> {
    await this.returnButton.click();
    const list = new ContactListPage(this.page);
    await list.waitUntilLoaded();
    return list;
  }
}
