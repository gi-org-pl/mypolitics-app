import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import {
  ADMIN_ACCOUNT,
  ADMIN_SURVEYS,
  mockAdminApi,
  REVIEWER_ACCOUNT,
} from "./mockAdminApi";
import { mockAdminQuizApi } from "./mockAdminQuizApi";

startWithDecidedConsent();

// More quizzes than a page of the review queue (100) or of the list (20)
// holds; the last one is the newest.
const MANY_SURVEYS = Array.from({ length: 101 }, (_, index) => ({
  id: `1d4c6b8a-${String(index).padStart(4, "0")}-4e2f-9a3b-5c7d9e1f2a3b`,
  title: `Quiz numer ${index + 1}`,
  status: "READY_FOR_REVIEW",
}));

const getSearch = (page: Page) =>
  page.getByRole("searchbox", { name: "Tytuł lub adres" });

const getStatus = (page: Page, name: string) =>
  page
    .getByRole("group", { name: "Status" })
    .getByRole("button", { name, exact: true });

const getListedQuizzes = (page: Page) =>
  page.getByRole("tabpanel").getByRole("listitem").getByRole("link");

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
      await expect(getStatus(page, "Do sprawdzenia 2")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await expect(
        page.getByRole("link", { name: /Jak oszczędzać wodę w mieście\?/ }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Kompas wartości 2026/ }),
      ).toHaveCount(0);
    });

    await test.step("When they choose the published ones and search", async () => {
      await getStatus(page, "Opublikowane 1").click();
      await getSearch(page).fill("kompas");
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
    await test.step("Given more quizzes in review than one page of the list holds", async () => {
      await mockAdminApi(page, ADMIN_ACCOUNT, MANY_SURVEYS);
      await page.goto("/admin/quizzes");
      await expect(getListedQuizzes(page)).toHaveCount(20);
    });

    await test.step("When they search for a title that is on a later page", async () => {
      await getSearch(page).fill("NUMER 17");
    });

    await test.step("Then the address keeps the search and the quiz is listed, alone and without pages", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?q=NUMER\+17$/);
      await expect(getListedQuizzes(page)).toHaveCount(1);
      await expect(getListedQuizzes(page)).toHaveAccessibleName(
        "Quiz numer 17",
      );
      await expect(
        page.getByRole("navigation", { name: "Strony listy quizów" }),
      ).toHaveCount(0);
      await expect(getStatus(page, "Do sprawdzenia 1")).toBeVisible();
    });

    await test.step("When they search for a title nothing has", async () => {
      await getSearch(page).fill("wybory");
    });

    await test.step("Then the list says nothing matches", async () => {
      await expect(
        page.getByText("Nie znaleźliśmy quizu „wybory”"),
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
      await page.getByRole("button", { name: "Temat", exact: true }).click();
      await page
        .getByRole("group", { name: "Temat" })
        .getByRole("button", { name: /^Polityka/ })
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
      await expect(getStatus(page, "Do sprawdzenia 1")).toBeVisible();
    });
  });

  test("Scenario: An admin goes through the pages and orders the list", async ({
    page,
  }) => {
    await test.step("Given more quizzes in review than one page of the review queue holds", async () => {
      await mockAdminApi(page, ADMIN_ACCOUNT, MANY_SURVEYS);
    });

    await test.step("When they open the list", async () => {
      await page.goto("/admin/quizzes");
    });

    await test.step("Then every waiting quiz is counted and the newest ones show first", async () => {
      await expect(getStatus(page, "Do sprawdzenia 101")).toBeVisible();
      await expect(getListedQuizzes(page)).toHaveCount(20);
      await expect(getListedQuizzes(page).first()).toHaveAccessibleName(
        "Quiz numer 101",
      );
    });

    await test.step("When they choose the second page", async () => {
      await page
        .getByRole("navigation", { name: "Strony listy quizów" })
        .getByRole("button", { name: "2" })
        .click();
    });

    await test.step("Then the address keeps the page and the next quizzes are listed", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?page=2$/);
      await expect(getListedQuizzes(page).first()).toHaveAccessibleName(
        "Quiz numer 81",
      );
    });

    await test.step("When they press the head of the dates", async () => {
      await page.getByRole("button", { name: "Dodano: Najnowsze" }).click();
    });

    await test.step("Then the address keeps the order and the oldest quizzes show from the first page", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?sort=oldest$/);
      await expect(getListedQuizzes(page).first()).toHaveAccessibleName(
        "Quiz numer 1",
      );
    });
  });

  test("Scenario: An admin opens a version of a quiz from its row", async ({
    page,
  }) => {
    const live = { ...ADMIN_SURVEYS[2], slugs: ["kompas-wartosci"] };
    const next = {
      id: "1d4c6b8a-0006-4e2f-9a3b-5c7d9e1f2a3b",
      title: "Kompas wartości 2027",
      status: "READY_FOR_REVIEW",
      previousVersionId: live.id,
    };

    await test.step("Given a published quiz whose new version waits for a review", async () => {
      await mockAdminApi(page, ADMIN_ACCOUNT, [live, next]);
      await mockAdminQuizApi(page, live.id);
    });

    await test.step("When they open every quiz", async () => {
      await page.goto("/admin/quizzes?status=all");
    });

    await test.step("Then the versions take one row, marked with the new one, with the address it takes over", async () => {
      await expect(getListedQuizzes(page)).toHaveCount(1);
      await expect(page.getByText("Nowa wersja")).toBeVisible();
      await expect(
        page.getByText("kompas-wartosci", { exact: true }),
      ).toBeVisible();
      await expect(page.getByText("Brak adresu")).toHaveCount(0);
    });

    await test.step("When they open the versions and choose the one people take", async () => {
      const versions = page.getByRole("button", { name: "Wersje: 2" });

      await versions.click();
      await expect(versions).toHaveAttribute("aria-expanded", "true");
      await expect(page.getByText("Aktualna", { exact: true })).toBeVisible();
      await page.getByRole("link", { name: "Wersja 1" }).click();
    });

    await test.step("Then its review opens", async () => {
      await expect(page).toHaveURL(new RegExp(`/admin/quizzes/${live.id}$`));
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
      await expect(getStatus(page, "Do sprawdzenia 2")).toBeVisible();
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
