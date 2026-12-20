const { Page, Locator } = require('@playwright/test');

type Page = typeof Page;
type Locator = typeof Locator;

class CheckoutCompletePage {
  page: Page;
  confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.confirmationMessage = page.getByText("Thank you for your order!");
  }
}

module.exports = { CheckoutCompletePage };
