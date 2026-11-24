import type { Browser } from '@playwright/test';
import { test as base, expect } from '@core/fixtures';
import { makeUser, type NewUser } from './data/users';
import { annLee, type Contact } from './data/contacts';
import { LoginPage } from './pages/login-page';
import { AddUserPage } from './pages/add-user-page';
import { ContactListPage } from './pages/contact-list-page';
import { AddContactPage } from './pages/add-contact-page';
import { NotFoundPage } from './pages/not-found-page';

type ContactListFixtures = {
  /** Data for a new account (not created). Cleaned up after the test if it exists. */
  newUser: NewUser;
  /** An account signed up through the UI in a separate browser, then logged out. */
  account: NewUser;
  /** The test's page logged in as `account`, on the contact list. */
  loggedIn: ContactListPage;
  /** The plan's test contact (Ann Lee), added through the UI; the page is back on the list. */
  savedContact: Contact;
  loginPage: LoginPage;
  addUserPage: AddUserPage;
  contactListPage: ContactListPage;
  addContactPage: AddContactPage;
  notFoundPage: NotFoundPage;
};

/**
 * UI-only cleanup in its own browser context, so it works whatever state the
 * test left its page in. Logs in (skips when the account was never created),
 * deletes every contact and logs out.
 *
 * The account itself is NOT deleted: the site has no UI for that (only the
 * API's DELETE /users/me) and this app is UI only. See the app's memory.
 */
async function cleanUpAccount(browser: Browser, baseURL: string | undefined, user: NewUser): Promise<void> {
  const context = await browser.newContext({ baseURL });
  try {
    const page = await context.newPage();
    const login = await new LoginPage(page).goto();
    const list = await login.tryLogin(user.email, user.password);
    if (!list) return;
    await list.deleteAllContacts();
    await list.logout();
  } finally {
    await context.close();
  }
}

/** Page objects are created lazily; tests call goto() themselves. */
export const test = base.extend<ContactListFixtures>({
  // Setup and cleanup are whole UI journeys on a slow Heroku demo: they get
  // their own time budget instead of eating the test's 30 s.
  newUser: [
    async ({ browser, baseURL }, use) => {
      const user = makeUser();
      await use(user);
      await cleanUpAccount(browser, baseURL, user);
    },
    { timeout: 60_000 },
  ],
  account: [
    async ({ newUser, browser, baseURL }, use) => {
      const context = await browser.newContext({ baseURL });
      try {
        const page = await context.newPage();
        const list = await (await new AddUserPage(page).goto()).signUp(newUser);
        await list.logout();
      } finally {
        await context.close();
      }
      await use(newUser);
    },
    { timeout: 30_000 },
  ],
  loggedIn: async ({ account, page }, use) => {
    const login = await new LoginPage(page).goto();
    await use(await login.login(account.email, account.password));
  },
  savedContact: async ({ loggedIn }, use) => {
    const add = await loggedIn.openAddContact();
    await add.add(annLee);
    await use(annLee);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  addUserPage: async ({ page }, use) => use(new AddUserPage(page)),
  contactListPage: async ({ page }, use) => use(new ContactListPage(page)),
  addContactPage: async ({ page }, use) => use(new AddContactPage(page)),
  notFoundPage: async ({ page }, use) => use(new NotFoundPage(page)),
});

export { expect };
