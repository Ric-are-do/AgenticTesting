import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@core/pages/base-page';

/** Any unknown path: "Page Not Found" (tab title "404"). */
export class NotFoundPage extends BasePage {
  protected path = '/no-such-page';
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Page Not Found' });
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  /** Opens an unknown path (default /no-such-page). */
  async open(path = this.path): Promise<this> {
    this.path = path;
    return this.goto();
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}
