const { Page, Locator } = require('@playwright/test');

type Page = typeof Page;
type Locator = typeof Locator;

class InventoryPage {
  page: Page;

  title: Locator;
  backpackAddToCartButton: Locator;
  cartBadge: Locator;
  cartLink: Locator;
  bikeLightAddToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.getByText("Products");
    this.backpackAddToCartButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.bikeLightAddToCartButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    );
  }

  async addBackpackToCart() {
    await this.backpackAddToCartButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async addBikeLightToCart() {
    await this.bikeLightAddToCartButton.click();
  }

  async addProductToCart(productTestId: string) {
    await this.page
      .locator(`[data-test="add-to-cart-${productTestId}"]`)
      .click();
  }
}

module.exports = { InventoryPage };
