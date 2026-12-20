const { Page, Locator } = require('@playwright/test');

type Page = typeof Page;
type Locator = typeof Locator;

class CartPage {
  page: Page;
  checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async removeProduct(productTestId: string) {
    await this.page.locator(`[data-test="remove-${productTestId}"]`).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  getCartItem(productName: string) {
    return this.page.getByText(productName);
  }
}

module.exports = { CartPage };
