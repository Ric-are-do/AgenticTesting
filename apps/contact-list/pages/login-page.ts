import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@core/pages/base-page';
import { AddUserPage } from './add-user-page';
import { ContactListPage } from './contact-list-page';

/** / (also /login): the Log In form and the Sign up button. */
export class LoginPage extends BasePage {
  protected readonly path = '/';
  readonly heading: Locator;
  readonly loginLabel: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly signupButton: Locator;
  /** "Incorrect username or password". A bare <span id="error"> with no role. */
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Contact List App' });
    this.loginLabel = page.getByText('Log In:');
    // Inputs have only placeholders, which give them their accessible names.
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.signupButton = page.getByRole('button', { name: 'Sign up' });
    this.error = page.locator('#error');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    // The submit handler is attached by a script at the end of <body>; before
    // the load event a click does a native form submit instead.
    await this.page.waitForLoadState('load');
  }

  /** Fills and submits the form; stays here when the login is refused. */
  async submitLogin(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }

  async login(email: string, password: string): Promise<ContactListPage> {
    await this.submitLogin(email, password);
    const list = new ContactListPage(this.page);
    await list.waitUntilLoaded();
    return list;
  }

  /** For cleanup: logs in if the account exists. Returns the list, or null when refused. */
  async tryLogin(email: string, password: string): Promise<ContactListPage | null> {
    await this.submitLogin(email, password);
    const list = new ContactListPage(this.page);
    await expect(list.heading.or(this.error.filter({ hasText: /\S/ }))).toBeVisible();
    if (!(await list.heading.isVisible())) return null;
    await list.waitUntilLoaded();
    return list;
  }

  async openSignup(): Promise<AddUserPage> {
    await this.signupButton.click();
    const addUser = new AddUserPage(this.page);
    await addUser.waitUntilLoaded();
    return addUser;
  }
}
