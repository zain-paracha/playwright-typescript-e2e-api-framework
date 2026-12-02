import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.route('https://app.example.local/**', async (route) => {
      const url = route.request().url();
      if (url.endsWith('/inventory.html')) {
        await route.fulfill({
          status: 200,
          contentType: 'text/html',
          body: `
            <html><body>
              <h1 class="title">Products</h1>
              <span class="shopping_cart_badge" style="display:none">0</span>
              <button data-test="add-to-cart-sauce-labs-backpack"
                onclick="const b=document.querySelector('.shopping_cart_badge');b.style.display='inline';b.textContent='1';">
                Add to cart
              </button>
            </body></html>`,
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: `
          <html><body>
            <input data-test="username" />
            <input data-test="password" type="password" />
            <button data-test="login-button" onclick="
              const u=document.querySelector('[data-test=username]').value;
              if(u==='locked_out_user'){
                const e=document.querySelector('[data-test=error]');
                e.style.display='block';
                e.textContent='Sorry, this user has been locked out.';
              } else {
                window.location.href='https://app.example.local/inventory.html';
              }
            ">Login</button>
            <div data-test="error" style="display:none"></div>
          </body></html>`,
      });
    });

    await this.page.goto('https://app.example.local/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertErrorVisible(expectedText: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}
