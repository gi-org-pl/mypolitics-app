import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_ACCOUNT, mockAdminApi } from "./mockAdminApi";

startWithDecidedConsent();

test.describe("Feature: The quizzes of the moderation panel", () => {
  test("Scenario: An admin finds the quizzes that wait for a review", async ({
    page,
  }) => {
    await test.step("Given an admin signed in with Google", async () => {
      await mockAdminApi(page);
    });

    await test.step("When they open /admin", async () => {
      await page.goto("/admin");
    });

    await test.step("Then the quizzes in review are listed, with their count", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeVisible();
      await expect(
        page.getByRole("tab", { name: "Do sprawdzenia (2)" }),
      ).toHaveAttribute("aria-selected", "true");
      await expect(
        page.getByRole("link", { name: /Jak oszczędzać wodę w mieście\?/ }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Kompas wartości 2026/ }),
      ).toHaveCount(0);
    });

    await test.step("When they choose the published ones and search", async () => {
      await page.getByRole("tab", { name: "Opublikowane" }).click();
      await page
        .getByRole("searchbox", { name: "Szukaj quizu" })
        .fill("kompas");
    });

    await test.step("Then the address keeps both and the quiz is listed", async () => {
      await expect(page).toHaveURL(/status=approved&q=kompas/);
      await expect(
        page.getByRole("link", { name: /Kompas wartości 2026/ }),
      ).toBeVisible();
    });
  });

  test("Scenario: A person without the admin role is refused", async ({
    page,
  }) => {
    await test.step("Given a signed-in creator", async () => {
      await mockAdminApi(page, { ...ADMIN_ACCOUNT, roles: ["CREATOR"] });
    });

    await test.step("When they open /admin", async () => {
      await page.goto("/admin/quizzes");
    });

    await test.step("Then the panel says it is not for them", async () => {
      await expect(
        page.getByRole("heading", { name: "Brak dostępu" }),
      ).toBeVisible();
      await expect(page.getByRole("tab", { name: /Quizy/ })).toHaveCount(0);
    });
  });
});
