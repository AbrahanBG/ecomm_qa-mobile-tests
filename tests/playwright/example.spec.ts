import { test, expect } from "@playwright/test";

test.describe("Homepage - Mobile", () => {
  test("should display the homepage correctly", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/ecomm/i);
  });

  test("should open the mobile navigation menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /menu/i }).click();
    await expect(page.getByRole("navigation")).toBeVisible();
  });
});
