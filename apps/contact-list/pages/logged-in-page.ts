import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/pages/base-page';
import { LoginPage } from './login-page';

/** A page behind the login: an h1 header with the Logout button. */
export abstract class LoggedInPage extends BasePage {
  readonly heading: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page, headingText: string) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: headingText, exact: true });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  /** Tab title (some pages have an empty <title>). */
  async title(): Promise<string> {
    return this.page.title();
  }

  /** /logout ends the session server-side and redirects to the login page. */
  async logout(): Promise<LoginPage> {
    await this.logoutButton.click();
    const login = new LoginPage(this.page);
    await login.waitUntilLoaded();
    return login;
  }
}
