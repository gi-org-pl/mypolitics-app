import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import {
  europeanElectionSectionsFixture,
  europeanElectionSurveyFixture,
} from "../survey/survey-european-election.fixture";
import { ADMIN_SURVEYS, mockAdminApi } from "./mockAdminApi";
import {
  mockAdminQuizApi,
  mockAdminQuizEditApi,
  mockAdminQuizSlugsApi,
  mockAdminQuizTagsApi,
} from "./mockAdminQuizApi";

startWithDecidedConsent();

const [WAITING] = ADMIN_SURVEYS;

test.describe("Feature: The review of a quiz", () => {
  test("Scenario: A reviewer publishes a quiz that waits for a review", async ({
    page,
  }) => {
    let moves: unknown[] = [];

    await test.step("Given an admin with the reviewer role signed in with Google and a quiz in review", async () => {
      await mockAdminApi(page);
      moves = await mockAdminQuizApi(page, WAITING.id);
      await mockAdminQuizSlugsApi(page, WAITING.id);
    });

    await test.step("When they open the quiz from the list", async () => {
      await page.goto("/admin/quizzes");
      await page.getByRole("link", { name: new RegExp(WAITING.title) }).click();
    });

    await test.step("Then they read it before deciding", async () => {
      await expect(page).toHaveURL(new RegExp(`/admin/quizzes/${WAITING.id}$`));
      await expect(
        page.getByRole("heading", { level: 2, name: WAITING.title }),
      ).toBeVisible();
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();

      await page.getByRole("link", { name: "Otwórz w edytorze" }).click();
      await expect(page.getByText("Orientacje", { exact: true })).toBeVisible();
      await expect(page.getByText("Dodaj język")).toBeHidden();
      await page.getByRole("tab", { name: "Pytania" }).click();
      await expect(
        page.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveValue(
        "Miasto powinno zbierać deszczówkę z dachów budynków publicznych.",
      );
      await page.getByRole("link", { name: "Moderacja" }).click();
      await expect(page).toHaveURL(new RegExp(`/admin/quizzes/${WAITING.id}$`));
    });

    await test.step("When they give it the address it needs to be published", async () => {
      await expect(
        page.getByRole("button", { name: "Opublikuj" }),
      ).toBeDisabled();
      await page.getByRole("button", { name: "Ustaw adres" }).click();

      const field = page.getByRole("textbox", { name: "Nowy adres" });

      await expect(field).toBeFocused();
      await field.fill("woda-w-miescie");
      await field.press("Enter");
    });

    await test.step("When they publish it with the usual reason", async () => {
      await page.getByRole("button", { name: "Opublikuj" }).click();

      const dialog = page.getByRole("dialog");

      await expect(
        dialog.getByRole("textbox", { name: "Uzasadnienie" }),
      ).toHaveValue("Zgodny z zasadami myPolitics.");
      await dialog.getByRole("button", { name: "Opublikuj" }).click();
    });

    await test.step("Then the API gets the move and the quiz is published", async () => {
      await expect(page.getByRole("status")).toHaveText(
        "Quiz opublikowany. Przyjmuje już odpowiedzi.",
      );
      await expect(
        page.getByText("Opublikowany", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Usuń z publikacji" }),
      ).toBeVisible();
      expect(moves).toEqual([
        { status: "PUBLISHED", reason: "Zgodny z zasadami myPolitics." },
      ]);
    });
  });

  test("Scenario: A reviewer opens a quiz that does not exist", async ({
    page,
  }) => {
    await test.step("Given a reviewer signed in with Google", async () => {
      await mockAdminApi(page);
    });

    await test.step("When they open the address of a quiz the API does not have", async () => {
      await page.goto("/admin/quizzes/1d4c6b8a-9999-4e2f-9a3b-5c7d9e1f2a3b");
    });

    await test.step("Then the panel says there is no such quiz", async () => {
      await expect(
        page.getByRole("heading", { name: "Nie ma takiego quizu" }),
      ).toBeVisible();
    });
  });

  test("Scenario: A reviewer draws example results of a quiz", async ({
    page,
  }) => {
    const sent: string[] = [];
    const panel = page.getByRole("tabpanel", { name: "Wyniki" });
    const readResult = () => panel.innerText();

    await test.step("Given a quiz with results open in the panel", async () => {
      await mockAdminApi(page);
      await mockAdminQuizApi(page, WAITING.id, {
        quiz: europeanElectionSurveyFixture,
        sections: europeanElectionSectionsFixture,
      });
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(
        page.getByRole("tabpanel", { name: "Ustawienia" }),
      ).toBeVisible();
      page.on("request", (request) => {
        if (/\/v1\/(result|survey)/.test(request.url()))
          sent.push(request.url());
      });
    });

    await test.step("When they open its results", async () => {
      await page.getByRole("tab", { name: "Wyniki" }).click();
    });

    await test.step("Then they see a whole result, at an address of its own", async () => {
      await expect(panel.getByRole("heading").first()).toBeVisible();
      await expect(page).toHaveURL(/\?view=results$/);
    });

    await test.step("When they draw until the result is another one", async () => {
      const first = await readResult();

      await expect(async () => {
        await panel.getByRole("button", { name: "Losuj wynik" }).click();
        expect(await readResult()).not.toBe(first);
      }).toPass();
    });

    await test.step("Then nothing was asked of the API", () => {
      expect(sent).toEqual([]);
    });
  });

  test("Scenario: A reviewer sets the topics of a quiz", async ({ page }) => {
    let saves: unknown[] = [];

    await test.step("Given a quiz in review without topics open in the panel", async () => {
      await mockAdminApi(page);
      await mockAdminQuizApi(page, WAITING.id);
      saves = await mockAdminQuizTagsApi(page, WAITING.id);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    const topics = page.getByRole("group", { name: "Tematy" });

    await test.step("When they press two topics", async () => {
      await topics.getByRole("button", { name: "Świat" }).click();
      await expect(
        topics.getByRole("button", { name: "Świat" }),
      ).toHaveAttribute("aria-pressed", "true");
      await topics.getByRole("button", { name: "Polityka" }).click();
    });

    await test.step("Then both are pressed and the API keeps both", async () => {
      await expect(
        topics.getByRole("button", { name: "Polityka" }),
      ).toHaveAttribute("aria-pressed", "true");
      await expect
        .poll(() => saves.at(-1))
        .toEqual({ tags: ["world", "politics"] });
    });
  });

  test("Scenario: A reviewer makes a quiz the main quiz while another one is", async ({
    page,
  }) => {
    let saves: unknown[] = [];
    const hero = ADMIN_SURVEYS.find(({ status }) => status === "PUBLISHED");
    const surveys = ADMIN_SURVEYS.map((survey) =>
      survey === hero ? { ...survey, tags: ["politics", "hero"] } : survey,
    );

    await test.step("Given a quiz in review open in the panel, and a published quiz that is the main quiz", async () => {
      await mockAdminApi(page, undefined, surveys);
      await mockAdminQuizApi(page, WAITING.id);
      saves = await mockAdminQuizTagsApi(page, WAITING.id);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    const special = page.getByRole("region", { name: "Tagi specjalne" });
    const toggle = special.getByRole("switch", { name: "Główny quiz" });

    await test.step("Then the special tags are switches apart from the topics, and the main quiz is named", async () => {
      await expect(
        page
          .getByRole("group", { name: "Tematy" })
          .getByRole("button", { name: "Główny quiz" }),
      ).toHaveCount(0);
      await expect(toggle).toHaveAccessibleDescription(
        `Głównym quizem jest teraz ${hero?.title}.`,
      );
    });

    await test.step("When they switch the main quiz on", async () => {
      await toggle.click();
    });

    await test.step("Then the API keeps the tag and the panel says the home page shows one", async () => {
      await expect(toggle).toBeChecked();
      await expect.poll(() => saves.at(-1)).toEqual({ tags: ["hero"] });
      await expect(toggle).toHaveAccessibleDescription(
        `Głównym quizem jest też ${hero?.title}. Strona główna pokaże tylko jeden.`,
      );
    });
  });

  test("Scenario: An admin makes a quiz official before it is published", async ({
    page,
  }) => {
    let moves: unknown[] = [];
    let edits: unknown[] = [];

    await test.step("Given a quiz of the community in review open in the panel", async () => {
      await mockAdminApi(page);
      moves = await mockAdminQuizApi(page, WAITING.id);
      edits = await mockAdminQuizEditApi(page, WAITING.id);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    const type = page.getByRole("region", { name: "Rodzaj quizu" });

    await test.step("When they choose that it is official", async () => {
      await expect(
        type.getByRole("radio", { name: "Społecznościowy" }),
      ).toBeChecked();
      await type.getByText("Oficjalny").click();
    });

    await test.step("Then the API keeps the type and the quiz still waits for its review", async () => {
      await expect(
        type.getByRole("radio", { name: "Oficjalny" }),
      ).toBeEnabled();
      await expect(
        type.getByRole("radio", { name: "Oficjalny" }),
      ).toBeChecked();
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Opublikuj" }),
      ).toBeVisible();
      expect(edits).toEqual([{ type: "OFFICIAL" }]);
      expect(moves).toEqual([
        { status: "DRAFT" },
        { status: "READY_FOR_REVIEW" },
      ]);
    });
  });

  test("Scenario: A reviewer gives a quiz its address", async ({ page }) => {
    let saves: unknown[] = [];

    await test.step("Given a quiz in review without an address open in the panel", async () => {
      await mockAdminApi(page);
      await mockAdminQuizApi(page, WAITING.id);
      saves = await mockAdminQuizSlugsApi(page, WAITING.id, ["woda"]);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    const addresses = page.getByRole("region", { name: "Adresy" });
    const field = addresses.getByRole("textbox", { name: "Nowy adres" });

    await test.step("When they add the address proposed from the title with one press", async () => {
      await expect(field).toHaveValue("");
      await addresses
        .getByRole("button", {
          name: "Dodaj adres: /quizzes/jak-oszczedzac-wode-w-miescie",
        })
        .click();
    });

    await test.step("Then the API keeps it and it is the main address", async () => {
      await expect(addresses.getByRole("listitem")).toHaveText(
        /\/quizzes\/jak-oszczedzac-wode-w-miescie\s*główny/,
      );
      await expect(field).toHaveValue("");
      expect(saves).toEqual([{ slugs: ["jak-oszczedzac-wode-w-miescie"] }]);
    });

    await test.step("When they add an address another quiz has", async () => {
      await field.fill("woda");
      await addresses.getByRole("button", { name: "Dodaj adres" }).click();
    });

    await test.step("Then they are told so, and the address stays to be changed", async () => {
      await expect(addresses.getByRole("alert")).toHaveText(
        "Inny quiz ma już ten adres: /quizzes/woda. Wybierz inny.",
      );
      await expect(field).toHaveValue("woda");
      await expect(addresses.getByRole("listitem")).toHaveCount(1);
    });
  });

  test("Scenario: A reviewer rejects a quiz that waits for a review", async ({
    page,
  }) => {
    let moves: unknown[] = [];

    await test.step("Given a quiz in review open in the panel", async () => {
      await mockAdminApi(page);
      moves = await mockAdminQuizApi(page, WAITING.id);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
      await expect(page.getByText("Czeka na sprawdzenie")).toBeVisible();
    });

    await test.step("When they reject it with a reason and slide to confirm", async () => {
      await page.getByRole("button", { name: "Odrzuć" }).click();

      const dialog = page.getByRole("dialog");

      await expect(dialog.getByText(/Tego nie da się cofnąć/)).toBeVisible();
      await dialog
        .getByRole("textbox", { name: "Powód dla autora" })
        .fill("Quiz ocenia prawdziwe osoby.");
      await dialog
        .getByRole("slider", { name: "Przesuń, aby odrzucić" })
        .press("End");
    });

    await test.step("Then the API gets the move and the quiz is rejected, with no move left", async () => {
      await expect(page.getByRole("status")).toHaveText(
        "Quiz odrzucony. Autor zobaczy powód.",
      );
      await expect(page.getByText("Odrzucony", { exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Opublikuj" })).toHaveCount(
        0,
      );
      expect(moves).toEqual([
        { status: "REJECTED", reason: "Quiz ocenia prawdziwe osoby." },
      ]);
    });
  });
});
