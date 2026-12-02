import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly addBackpackBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.addBackpackBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async addBackpackToCart() {
    await this.addBackpackBtn.click();
    await expect(this.cartBadge).toHaveText('1');
  }
}
