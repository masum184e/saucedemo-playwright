const { test, expect } = require("../fixtures/test-fixtures");
const { products } = require("../test-data/products");
const { InventoryPage } = require("../pages/inventory.page");
const { CartPage } = require("../pages/cart.page");

const { Page } = require('@playwright/test');

type Page = typeof Page;
type InventoryPageType = typeof InventoryPage;
type CartPageType = typeof CartPage;
type Products = typeof products;
type Product = Products[keyof Products];

test.describe("SauceDemo inventory", () => {
  test("@smoke logged in user can see the inventory page", async ({
    page,
    inventoryPage,
  }: { page: Page, inventoryPage: InventoryPageType }) => {
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toBeVisible();
  });

  for (const product of Object.values(products) as Product[]) {
    test(`user can add ${product.name} to cart`, async ({ inventoryPage }: { inventoryPage: InventoryPageType }) => {
      await inventoryPage.addProductToCart(product.testId);

      await expect(inventoryPage.cartBadge).toHaveText("1");
    });
  }

  test("added backpack appears in the cart", async ({
    inventoryPage,
    cartPage,
  }: { inventoryPage: InventoryPageType, cartPage: CartPageType }) => {
    await inventoryPage.addProductToCart(products.backpack.testId);
    await inventoryPage.openCart();

    await expect(cartPage.getCartItem(products.backpack.name)).toBeVisible();
  });

  test("user can remove backpack from the cart", async ({
    inventoryPage,
    cartPage,
  }: { inventoryPage: InventoryPageType, cartPage: CartPageType }) => {
    await inventoryPage.addProductToCart(products.backpack.testId);
    await inventoryPage.openCart();

    await expect(cartPage.getCartItem(products.backpack.name)).toBeVisible();

    await cartPage.removeProduct(products.backpack.testId);

    await expect(
      cartPage.getCartItem(products.backpack.name),
    ).not.toBeVisible();
  });

  test("user can proceed to checkout with a product in the cart", async ({
    page,
    inventoryPage,
    cartPage,
  }: { page: Page, inventoryPage: InventoryPageType, cartPage: CartPageType }) => {
    await inventoryPage.addProductToCart(products.backpack.testId);
    await inventoryPage.openCart();

    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
