const { test: setup, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/login.page");
const { users } = require("../../test-data/users");

const authFile = "playwright/.auth/user.json";
const { Page } = require('@playwright/test');

type Page = typeof Page;


setup("authenticate standard user", async ({ page }: { page: Page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(users.valid.username, users.valid.password);

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({
    path: authFile,
  });
});
