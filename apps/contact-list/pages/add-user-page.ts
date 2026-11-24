import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@core/pages/base-page';
import type { NewUser } from '../data/users';
import { ContactListPage } from './contact-list-page';
import { LoginPage } from './login-page';

/** /addUser: the sign-up form. */
export class AddUserPage extends BasePage {
  protected readonly path = '/addUser';
  readonly heading: Locator;
  readonly intro: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly cancelButton: Locator;
  /** Server validation text. A bare <span id="error"> with no role. */
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Add User' });
    this.intro = page.getByText('Sign up to begin adding your contacts!');
    // Inputs have only placeholders, which give them their accessible names.
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.error = page.locator('#error');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    // The submit handler is attached by a script at the end of <body>; before
    // the load event a click does a native form submit instead.
    await this.page.waitForLoadState('load');
  }

  /** Fills the given fields and submits; stays here when sign-up is refused. */
  async submit(user: Partial<NewUser>): Promise<void> {
    if (user.firstName !== undefined) await this.firstName.fill(user.firstName);
    if (user.lastName !== undefined) await this.lastName.fill(user.lastName);
    if (user.email !== undefined) await this.email.fill(user.email);
    if (user.password !== undefined) await this.password.fill(user.password);
    await this.submitButton.click();
  }

  /** Signs up; the new account lands logged in on the contact list. */
  async signUp(user: NewUser): Promise<ContactListPage> {
    await this.submit(user);
    const list = new ContactListPage(this.page);
    await list.waitUntilLoaded();
    return list;
  }

  async cancel(): Promise<LoginPage> {
    await this.cancelButton.click();
    const login = new LoginPage(this.page);
    await login.waitUntilLoaded();
    return login;
  }
}
