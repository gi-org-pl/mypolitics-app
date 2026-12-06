import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_ACCOUNTS, mockAdminAccountsApi } from "./mockAdminAccountsApi";
import { mockAdminApi } from "./mockAdminApi";

startWithDecidedConsent();

const [ACTIVE, SUSPENDED] = ADMIN_ACCOUNTS;

test.describe("Feature: The accounts of the moderation panel", () => {
  test("Scenario: An admin finds the suspended accounts", async ({ page }) => {
    let queries: URLSearchParams[] = [];

    await test.step("Given an admin signed in with Google", async () => {
      await mockAdminApi(page);
      queries = await mockAdminAccountsApi(page);
    });

    await test.step("When they open the accounts tab of /admin", async () => {
      await page.goto("/admin");
      await page.getByRole("tab", { name: "Konta" }).click();
    });

    await test.step("Then every account is listed with its roles and status", async () => {
      await expect(page).toHaveURL(/\/admin\/accounts$/);

      const table = page.getByRole("table");

      await expect(
        table.getByRole("row", { name: new RegExp(ACTIVE.name) }),
      ).toContainText("Administrator, Autor");
      await expect(
        table.getByRole("row", { name: new RegExp(SUSPENDED.name) }),
      ).toContainText("Zawieszone");
    });

    await test.step("When they choose the suspended ones", async () => {
      await page.getByRole("button", { name: "Status: Każdy status" }).click();
      await page.getByRole("menuitemradio", { name: "Zawieszone" }).click();
    });

    await test.step("Then the API is asked for them and only they are listed", async () => {
      await expect(page).toHaveURL(/\/admin\/accounts\?status=suspended$/);
      await expect(
        page.getByRole("table").getByRole("link", { name: /Ala Nowak/ }),
      ).toHaveCount(0);
      await expect(
        page.getByRole("table").getByRole("link", { name: /Piotr Wiśniewski/ }),
      ).toBeVisible();
      expect(queries.at(-1)?.get("status")).toBe("SUSPENDED");
      expect(queries.at(-1)?.get("pageSize")).toBe("20");
    });
  });
});
