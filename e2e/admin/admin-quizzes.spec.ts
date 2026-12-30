import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import {
  ADMIN_ACCOUNT,
  ADMIN_SURVEYS,
  mockAdminApi,
  REVIEWER_ACCOUNT,
} from "./mockAdminApi";
import { mockAdminQuizApi } from "./mockAdminQuizApi";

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

    await test.step("Then the quizzes in review are listed from the review queue, with their count", async () => {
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

  test("Scenario: An admin searches the titles of every quiz, not only of the page shown", async ({
    page,
  }) => {
    await test.step("Given more quizzes in review than one page of the queue holds", async () => {
      await mockAdminApi(
        page,
        ADMIN_ACCOUNT,
        Array.from({ length: 101 }, (_, index) => ({
          id: `1d4c6b8a-${String(index).padStart(4, "0")}-4e2f-9a3b-5c7d9e1f2a3b`,
          title: `Quiz numer ${index + 1}`,
          status: "READY_FOR_REVIEW",
        })),
      );
      await page.goto("/admin/quizzes");
      await expect(
        page.getByRole("link", { name: /^Quiz numer 1(?![0-9])/ }),
      ).toBeVisible();
    });

    await test.step("When they search for a title that is on the second page", async () => {
      await page
        .getByRole("searchbox", { name: "Szukaj quizu" })
        .fill("NUMER 101");
    });

    await test.step("Then the address keeps the search and the quiz is listed, alone and without pages", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?q=NUMER\+101$/);
      await expect(page.getByRole("tabpanel").getByRole("link")).toHaveCount(1);
      await expect(
        page.getByRole("link", { name: /Quiz numer 101/ }),
      ).toBeVisible();
      await expect(
        page.getByRole("navigation", { name: "Strony listy quizów" }),
      ).toHaveCount(0);
      await expect(
        page.getByRole("tab", { name: "Do sprawdzenia (101)" }),
      ).toBeVisible();
    });

    await test.step("When they search for a title nothing has", async () => {
      await page
        .getByRole("searchbox", { name: "Szukaj quizu" })
        .fill("wybory");
    });

    await test.step("Then the list says nothing matches", async () => {
      await expect(
        page.getByText("Nic nie pasuje do wyszukiwania"),
      ).toBeVisible();
    });
  });

  test("Scenario: A reviewer narrows the quizzes to a topic", async ({
    page,
  }) => {
    await test.step("Given a reviewer signed in with Google and two quizzes in review, one about local government", async () => {
      await mockAdminApi(page, REVIEWER_ACCOUNT);
      await page.goto("/admin/quizzes");
      await expect(
        page.getByRole("link", { name: /Jak oszczędzać wodę w mieście\?/ }),
      ).toBeVisible();
    });

    await test.step("When they choose the topic", async () => {
      await page
        .getByRole("group", { name: "Temat" })
        .getByRole("button", { name: "Polityka" })
        .click();
    });

    await test.step("Then the address keeps it and only the quiz of the topic is listed", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?topic=politics$/);
      await expect(
        page.getByRole("link", { name: /Budżet obywatelski mojej gminy/ }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Jak oszczędzać wodę w mieście\?/ }),
      ).toHaveCount(0);
      await expect(
        page.getByRole("tab", { name: "Do sprawdzenia (2)" }),
      ).toBeVisible();
    });
  });

  test("Scenario: An admin goes through the pages of what waits", async ({
    page,
  }) => {
    await test.step("Given more quizzes in review than one page of the queue holds", async () => {
      await mockAdminApi(
        page,
        ADMIN_ACCOUNT,
        Array.from({ length: 101 }, (_, index) => ({
          id: `1d4c6b8a-${String(index).padStart(4, "0")}-4e2f-9a3b-5c7d9e1f2a3b`,
          title: `Quiz numer ${index + 1}`,
          status: "READY_FOR_REVIEW",
        })),
      );
    });

    await test.step("When they open the list", async () => {
      await page.goto("/admin/quizzes");
    });

    await test.step("Then the first page and the count of every waiting quiz show", async () => {
      await expect(
        page.getByRole("tab", { name: "Do sprawdzenia (101)" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /^Quiz numer 1(?![0-9])/ }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Quiz numer 101/ }),
      ).toHaveCount(0);
    });

    await test.step("When they choose the second page", async () => {
      await page
        .getByRole("navigation", { name: "Strony listy quizów" })
        .getByRole("button", { name: "2" })
        .click();
    });

    await test.step("Then the address keeps the page and the last quiz is listed", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?page=2$/);
      await expect(
        page.getByRole("link", { name: /Quiz numer 101/ }),
      ).toBeVisible();
    });
  });

  test("Scenario: A reviewer who is not an admin reviews quizzes", async ({
    page,
  }) => {
    const [waiting] = ADMIN_SURVEYS;

    await test.step("Given a reviewer signed in with Google", async () => {
      await mockAdminApi(page, REVIEWER_ACCOUNT);
      await mockAdminQuizApi(page, waiting.id);
    });

    await test.step("When they open /admin", async () => {
      await page.goto("/admin");
    });

    await test.step("Then they see the quizzes in review, without the accounts", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes$/);
      await expect(
        page.getByRole("tab", { name: "Do sprawdzenia (2)" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: new RegExp(waiting.title) }),
      ).toBeVisible();
      await expect(page.getByRole("tab", { name: "Konta" })).toHaveCount(0);
    });

    await test.step("When they open an address of the accounts", async () => {
      await page.goto("/admin/accounts");
    });

    await test.step("Then they are taken to the quizzes", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes$/);
    });

    await test.step("When they open a quiz from the list", async () => {
      await page.getByRole("link", { name: new RegExp(waiting.title) }).click();
    });

    await test.step("Then they get its moves, without changing the account", async () => {
      await expect(page).toHaveURL(new RegExp(`/admin/quizzes/${waiting.id}$`));
      await expect(
        page.getByRole("heading", { level: 2, name: waiting.title }),
      ).toBeVisible();
      await expect(
        page.getByText("Czeka na sprawdzenie", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Opublikuj" }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: /Zmień konto|Przypisz konto/ }),
      ).toHaveCount(0);
    });
  });

  test("Scenario: A person who is neither an admin nor a reviewer is refused", async ({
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
