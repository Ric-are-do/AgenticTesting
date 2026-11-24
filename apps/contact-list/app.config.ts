import type { AppConfig } from '@core/app';

/**
 * Contact List App (Thinking Tester), https://thinking-tester-contact-list.herokuapp.com.
 * No stored credentials: every test signs up its own throwaway account
 * through the UI (see fixtures.ts). No data-testid: page objects use ids,
 * labels and roles.
 */
export const contactList: AppConfig = {
  name: 'contact-list',
  baseUrlVar: 'CONTACT_LIST_URL',
  defaultBaseUrl: 'https://thinking-tester-contact-list.herokuapp.com',
  // A shared Heroku demo: keep the load small.
  workers: 3,
  // Every form is a server round trip; a cold dyno takes several seconds.
  expectTimeout: 10_000,
};
