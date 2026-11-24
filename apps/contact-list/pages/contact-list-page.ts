import { expect, type Locator, type Page } from '@playwright/test';
import { LoggedInPage } from './logged-in-page';
import { AddContactPage } from './add-contact-page';
import { ContactDetailsPage } from './contact-details-page';

/**
 * /contactList. The table is built in JS after GET /contacts answers; with no
 * session (401) no table is drawn at all, and the page does not redirect.
 */
export class ContactListPage extends LoggedInPage {
  protected readonly path = '/contactList';
  readonly addContactButton: Locator;
  readonly table: Locator;
  /** Contact rows only: the header row has column headers, not cells. */
  readonly contactRows: Locator;

  constructor(page: Page) {
    super(page, 'Contact List');
    this.addContactButton = page.getByRole('button', { name: 'Add a New Contact' });
    this.table = page.getByRole('table');
    this.contactRows = this.table.getByRole('row').filter({ has: page.getByRole('cell') });
  }

  /** Logged in: the heading and the (possibly empty) table are showing. */
  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.table).toBeVisible();
  }

  /**
   * Opens the page whether or not there is a session: waits until the page's
   * own contacts request has answered, so a missing table means "no session".
   */
  async open(): Promise<this> {
    await Promise.all([
      this.page.waitForResponse((r) => new URL(r.url()).pathname === '/contacts'),
      this.page.goto(this.path),
    ]);
    await expect(this.heading).toBeVisible();
    return this;
  }

  /** The row whose Name cell is exactly "<first> <last>". */
  row(fullName: string): Locator {
    return this.contactRows.filter({
      has: this.page.getByRole('cell', { name: fullName, exact: true }),
    });
  }

  /** The visible cells of a row: Name, Birthdate, Email, Phone, Address, City/State/Postal, Country. */
  async rowCells(fullName: string): Promise<string[]> {
    const texts = await this.row(fullName).getByRole('cell').allInnerTexts();
    return texts.map((t) => t.trim());
  }

  async openAddContact(): Promise<AddContactPage> {
    await this.addContactButton.click();
    const add = new AddContactPage(this.page);
    await add.waitUntilLoaded();
    return add;
  }

  async openContact(fullName: string): Promise<ContactDetailsPage> {
    await this.row(fullName).click();
    const details = new ContactDetailsPage(this.page);
    await details.waitUntilLoaded();
    return details;
  }

  /** Cleanup: deletes every contact through its details page, one by one. */
  async deleteAllContacts(): Promise<void> {
    while ((await this.contactRows.count()) > 0) {
      await this.contactRows.first().click();
      const details = new ContactDetailsPage(this.page);
      await details.waitUntilLoaded();
      await details.delete(true);
      await this.waitUntilLoaded();
    }
  }
}
