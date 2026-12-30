import {
  expect,
  type Locator,
  type Page,
  type Route,
  test,
} from "@playwright/test";

import { MOCK_ACCOUNT, mockAuthApi } from "../account/mockAuthApi";
import { REVIEWED_QUIZ } from "../admin/mockAdminQuizApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  DRAFT_ID,
  DRAFT_TITLE,
  draftWithItems,
  READY_DRAFT_ID,
  readyDraft,
} from "./draft.fixture";
import {
  expectWaitingForReview,
  savedOnAccount,
  sendForReview,
  titleField,
} from "./editorPath";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedAccountCopy } from "./seedAccountCopy";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// Fictional quizzes of the signed-in author's account, as the API lists them.
const OWNED_QUIZZES = [
  {
    id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a01",
    createdAt: "2026-12-04T09:00:00.000Z",
    algorithm: "default",
    version: 1,
    defaultLanguage: "pl",
    title: "Samorząd od podszewki",
    type: "COMMUNITY",
    isPublic: true,
    status: "PUBLISHED",
    reviewNote: null,
    slugs: ["samorzad-od-podszewki", "samorzad"],
  },
  {
    id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a02",
    createdAt: "2026-12-03T09:00:00.000Z",
    algorithm: "default",
    version: 1,
    defaultLanguage: "pl",
    title: "Miasto, w którym chcę żyć",
    type: "COMMUNITY",
    isPublic: false,
    status: "BACK_FOR_FIXES",
    reviewNote: "Pytanie 4 podpowiada odpowiedź.",
  },
  {
    id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a03",
    createdAt: "2026-12-02T09:00:00.000Z",
    algorithm: "default",
    version: 1,
    defaultLanguage: "pl",
    title: "Moi sąsiedzi",
    type: "COMMUNITY",
    isPublic: false,
    status: "REJECTED",
    reviewNote: "Quiz nie może oceniać prawdziwych osób.",
  },
  // The first version of a quiz whose newer version was published.
  {
    id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a04",
    createdAt: "2026-11-02T09:00:00.000Z",
    algorithm: "default",
    version: 1,
    defaultLanguage: "pl",
    title: "Samorząd od podszewki (pierwsza wersja)",
    type: "COMMUNITY",
    isPublic: true,
    status: "NEWER_VERSION_PUBLISHED",
    reviewNote: null,
  },
];

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
    },
    contentType: "application/json",
    body: body === undefined ? undefined : JSON.stringify(body),
  });

// The account's list, and nothing more about its quizzes: their cards keep
// the plain picture.
const mockOwnedQuizzes = async (page: Page) => {
  await page.route("**/v1/account/me/surveys**", (route) =>
    route.request().method() === "OPTIONS"
      ? answer(route, 204)
      : answer(route, 200, OWNED_QUIZZES),
  );
  await page.route("**/v1/survey/**", (route) =>
    route.request().method() === "OPTIONS"
      ? answer(route, 204)
      : answer(route, 404, { statusCode: 404, message: "Not Found" }),
  );
};

// The account's list with quizzes that can be deleted: a deleted one is no
// longer listed. Gives the ids the API was asked to delete.
const mockDeletableQuizzes = async (
  page: Page,
  quizzes: readonly { id: string }[],
  refusedDeletes = 0, // the first ones, with a server error
) => {
  const deleted: string[] = [];
  let refusalsLeft = refusedDeletes;

  await page.route("**/v1/account/me/surveys**", (route) =>
    route.request().method() === "OPTIONS"
      ? answer(route, 204)
      : answer(
          route,
          200,
          quizzes.filter(({ id }) => !deleted.includes(id)),
        ),
  );
  await page.route("**/v1/survey/**", (route) => {
    const request = route.request();

    if (request.method() === "OPTIONS") return answer(route, 204);
    if (request.method() === "DELETE") {
      if (refusalsLeft > 0) {
        refusalsLeft -= 1;

        return answer(route, 500, { statusCode: 500, message: "Error" });
      }
      deleted.push(new URL(request.url()).pathname.split("/").at(-1) ?? "");

      return answer(route, 204);
    }

    return answer(route, 404, { statusCode: 404, message: "Not Found" });
  });

  return deleted;
};

// Drafts live in the browser: the scenario puts them there, then opens the
// list.
const openListWithDrafts = async (page: Page) => {
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, "/editor");
};

const cards = (page: Page) => page.getByRole("main").getByRole("article");

// The dialog moves focus to its close button once it has opened. A key sent
// to the slider before that lands on the close button, and the dialog stays
// open, so wait for the focus to settle first.
const slideToConfirm = async (dialog: Locator) => {
  await expect(
    dialog.getByRole("button", { name: "Zamknij okno" }),
  ).toBeFocused();
  await dialog
    .getByRole("slider", { name: "Przesuń, aby usunąć" })
    .press("End");
};

test.describe("Feature: The author's quizzes", () => {
  test("Scenario: A signed-out author finds the drafts of this browser and opens one", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("Given two drafts saved in this browser", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openListWithDrafts(page);
    });

    await test.step("Then both are listed as drafts of this device, with the way to sign in", async () => {
      await expect(page.getByText("2 quizy")).toBeVisible();
      await expect(cards(page)).toHaveCount(2);
      await expect(
        cards(page).first().getByText("Na tym urządzeniu"),
      ).toBeVisible();
      await expect(
        page.getByRole("main").getByRole("link", { name: "Zaloguj się" }),
      ).toHaveAttribute("href", "/sign-in?next=%2Feditor");
    });

    await test.step("When the author opens one of them", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: DRAFT_TITLE })
        .first()
        .click();
    });

    await test.step("Then the editor opens it", async () => {
      await expect(page).toHaveURL(/\/editor\/[0-9a-f-]+$/);
      await expect(
        page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
      ).toHaveValue(DRAFT_TITLE);
    });
  });

  test("Scenario: An author signs in from the list and sends a draft they made before", async ({
    page,
  }) => {
    // Routes registered later are asked first: the session is the one of
    // mockAuthApi, signed out at first, and the rest of the account is the
    // publishing mock's.
    const api = await mockPublishApi(page);
    await mockAuthApi(page);

    await test.step("Given a signed-out author with two drafts saved in this browser", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openListWithDrafts(page);
      await expect(cards(page)).toHaveCount(2);
    });

    await test.step("When they follow the sign-in link of the list and continue with Google", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: "Zaloguj się" })
        .click();
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then they are back on the list, signed in, with both drafts", async () => {
      await expect(page).toHaveURL(/\/editor$/);
      await expect(
        page
          .getByRole("banner")
          .getByRole("button", { name: MOCK_ACCOUNT.name }),
      ).toBeVisible();
      await expect(cards(page)).toHaveCount(2);
      await expect(
        page.getByRole("main").getByRole("link", { name: "Zaloguj się" }),
      ).toBeHidden();
    });

    await test.step("When they open the draft that is ready", async () => {
      await page
        .getByRole("main")
        .locator(`a[href="/editor/${READY_DRAFT_ID}"]`)
        .click();
      await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
    });

    await test.step("Then it is saved on their account without a change of theirs", async () => {
      await savedOnAccount(page, "Gotowe do wysłania");
    });

    await test.step("When they send it for review", async () => {
      await sendForReview(page);
    });

    await test.step("Then it waits for review, as the one quiz the account got", async () => {
      await expectWaitingForReview(page);
      expect(
        api.writes.filter(
          ({ method, path }) => method === "POST" && path === "/survey",
        ),
      ).toHaveLength(1);
      expect(
        api.writes
          .filter(({ path }) => path === `/survey/${SURVEY_ID}/status`)
          .map(({ body }) => body),
      ).toEqual([{ status: "READY_FOR_REVIEW" }]);
    });
  });

  test("Scenario: An author on a phone sends several quizzes for review at once", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);
    const returned = { ...OWNED_QUIZZES[1] };
    const sentIds: string[] = [];

    // Next to the quiz the publishing mock makes, the account has one sent
    // back for fixes. Everything else is the publishing mock's.
    await page.route("**/v1/account/me/surveys**", (route) =>
      route.request().method() === "OPTIONS"
        ? answer(route, 204)
        : answer(route, 200, [
            returned,
            ...(api.writes.some(({ path }) => path === "/survey")
              ? [
                  {
                    ...returned,
                    id: SURVEY_ID,
                    title: DRAFT_TITLE,
                    status: sentIds.includes(SURVEY_ID)
                      ? "READY_FOR_REVIEW"
                      : "DRAFT",
                    reviewNote: null,
                  },
                ]
              : []),
          ]),
    );
    await page.route("**/v1/survey/*/status", (route) => {
      if (route.request().method() !== "PUT") return route.fallback();

      const id = route.request().url().split("/").at(-2) ?? "";

      sentIds.push(id);
      if (id !== returned.id) return route.fallback();

      returned.status = "READY_FOR_REVIEW";

      return answer(route, 200, {
        surveyId: id,
        status: returned.status,
        reviewNote: null,
      });
    });

    const returnedRow = page.getByRole("article", { name: returned.title });

    await test.step("Given a returned quiz, a draft that is ready and one that is not", async () => {
      await page.setViewportSize({ width: 360, height: 800 });
      await openListWithDrafts(page);
      await expect(cards(page)).toHaveCount(3);
    });

    await test.step('When the author chooses "Wyślij kilka"', async () => {
      await page.getByRole("button", { name: "Wyślij kilka" }).click();
    });

    await test.step("Then the quizzes can be ticked, except the one that lacks something", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Wyślij do sprawdzenia" }),
      ).toBeFocused();
      await expect(cards(page)).toHaveCount(3);
      await expect(cards(page).getByRole("checkbox")).toHaveCount(2);
      await expect(page.getByText(/^Uzupełnij \d+ rzecz/)).toBeVisible();
    });

    await test.step("When they tick all, then the returned quiz by pressing its title", async () => {
      await page.getByRole("checkbox", { name: "Wszystkie" }).click();
      await expect(returnedRow.getByRole("checkbox")).not.toBeChecked();
      await returnedRow.click({ position: { x: 120, y: 20 } });
      await expect(returnedRow.getByRole("checkbox")).toBeChecked();
    });

    await test.step("And send them after one question", async () => {
      await page.getByRole("button", { name: "Wyślij 2" }).click();
      await page
        .getByRole("dialog", { name: "Wysłać 2 quizy do sprawdzenia?" })
        .getByRole("button", { name: "Wyślij do sprawdzenia" })
        .click();
    });

    await test.step("Then the list is back with both waiting for review, each sent once", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Moje quizy" }),
      ).toBeVisible();
      await expect(
        cards(page).filter({ hasText: "Czeka na sprawdzenie" }),
      ).toHaveCount(2);
      expect(sentIds).toEqual([returned.id, SURVEY_ID]);
      expect(
        api.writes.filter(
          ({ method, path }) => method === "POST" && path === "/survey",
        ),
      ).toHaveLength(1);
    });
  });

  test("Scenario: An author imports a quiz from a file into the list", async ({
    page,
  }, testInfo) => {
    await mockAuthApi(page);
    const quizFile = testInfo.outputPath("quiz.json");
    const secondQuizFile = testInfo.outputPath("quiz-2.json");

    const importFile = async (
      file:
        | string
        | string[]
        | { name: string; mimeType: string; buffer: Buffer },
    ) => {
      const chooser = page.waitForEvent("filechooser");
      await page.getByRole("button", { name: "Importuj z pliku" }).click();
      await (await chooser).setFiles(file);
    };

    await test.step("Given two drafts in the list and a file one of them was exported to", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openListWithDrafts(page);
      await expect(cards(page)).toHaveCount(2);
      await cards(page)
        .first()
        .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
        .click();
      const download = page.waitForEvent("download");
      await page.getByRole("menuitem", { name: "Eksportuj do pliku" }).click();
      await (await download).saveAs(quizFile);
      await (await download).saveAs(secondQuizFile);
    });

    await test.step("When the author picks a file that is not a quiz", async () => {
      await importFile({
        name: "notes.json",
        mimeType: "application/json",
        buffer: Buffer.from('{"notes":[]}'),
      });
    });

    await test.step("Then the page says so and the list stays as it was", async () => {
      await expect(page.getByRole("main").getByRole("alert")).toHaveText(
        "Ten plik nie jest quizem z edytora.",
      );
      await expect(cards(page)).toHaveCount(2);
    });

    await test.step("When they pick the file of the quiz", async () => {
      await importFile(quizFile);
    });

    await test.step("Then the quiz joins the list and the message is gone", async () => {
      await expect(cards(page)).toHaveCount(3);
      await expect(page.getByText("3 quizy")).toBeVisible();
      await expect(
        page.getByRole("article", { name: DRAFT_TITLE, exact: true }),
      ).toHaveCount(3);
      await expect(page.getByRole("main").getByRole("alert")).toBeHidden();
    });

    await test.step("When they pick several files at once", async () => {
      await importFile([quizFile, secondQuizFile]);
    });

    await test.step("Then every one of them joins the list", async () => {
      await expect(cards(page)).toHaveCount(5);
      await expect(page.getByRole("main").getByRole("alert")).toBeHidden();
    });
  });

  test("Scenario: A signed-in author sees the returned quiz first and filters the list", async ({
    page,
  }) => {
    await mockAuthApi(page, { signedIn: true });
    await mockOwnedQuizzes(page);

    await test.step("Given two drafts in this browser and four quizzes on the account, one replaced by its newer version", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openListWithDrafts(page);
    });

    await test.step("Then the replaced version is listed last, greyed out, as an older version", async () => {
      await expect(cards(page)).toHaveCount(6);
      await expect(cards(page).last()).toContainText("pierwsza wersja");
      await expect(cards(page).last()).toContainText("Starsza wersja");
      await expect(cards(page).last()).toHaveClass(/opacity-60/);
    });

    await test.step("And the returned quiz comes first with the reviewer's note, the rejected one before the older version, with the reason", async () => {
      await expect(cards(page).first()).toContainText(
        "Miasto, w którym chcę żyć",
      );
      await expect(
        page.getByText("Pytanie 4 podpowiada odpowiedź."),
      ).toBeVisible();
      await expect(cards(page).nth(4)).toContainText("Moi sąsiedzi");
      await expect(cards(page).nth(4)).toContainText("Odrzucony");
      await expect(
        page.getByText("Quiz nie może oceniać prawdziwych osób."),
      ).toBeVisible();
    });

    await test.step('When the author chooses the filter "Do poprawy"', async () => {
      await page
        .getByRole("group", { name: "Pokaż quizy" })
        .getByRole("button", { name: /^Do poprawy/ })
        .click();
    });

    await test.step("Then only the returned quiz is listed", async () => {
      await expect(cards(page)).toHaveCount(1);
      await expect(cards(page)).toContainText("Miasto, w którym chcę żyć");
    });
  });

  test("Scenario: A signed-in author opens the earlier version of a quiz from its newest one", async ({
    page,
  }) => {
    const [live, returned] = OWNED_QUIZZES;
    const newer = {
      ...returned,
      createdAt: "2026-12-09T09:00:00.000Z",
      title: "Samorząd od nowa",
      previousVersionId: live.id,
    };
    const entry = cards(page).filter({ hasText: newer.title });
    const versions = page.getByRole("list", { name: newer.title });

    await mockAuthApi(page, { signedIn: true });
    await mockDeletableQuizzes(page, [live, newer]);

    await test.step("Given a published quiz with a newer version sent back for fixes", async () => {
      await page.setViewportSize({ width: 360, height: 800 });
      await openPage(page, "/editor");
    });

    await test.step("Then the list has one entry, the newer version, and says which one people take", async () => {
      await expect(entry).toBeVisible();
      await expect(cards(page)).toHaveCount(1);
      await expect(page.getByText("1 quiz", { exact: true })).toBeVisible();
      await expect(page.getByText("Wersja 1", { exact: true })).toBeVisible();
      await expect(versions).toBeHidden();
    });

    await test.step("When the author opens the versions with the keyboard", async () => {
      await page.getByRole("button", { name: "Wersje: 2" }).press("Enter");
    });

    await test.step("Then the published one is under it, marked as the current one, and its menu leads to its own page", async () => {
      await expect(versions.getByText("Aktualna")).toBeVisible();
      await versions
        .getByRole("button", { name: `Więcej: ${newer.title}, wersja 1` })
        .click();
      await expect(
        page.getByRole("menuitem", { name: "Otwórz stronę quizu" }),
      ).toHaveAttribute("href", "/quizzes/samorzad-od-podszewki");
    });
  });

  test("Scenario: An author whose session ended signs in again from the list", async ({
    page,
  }) => {
    const header = page.getByRole("banner");

    await test.step("Given an author on the home page, whose session ended after it opened", async () => {
      await mockAuthApi(page, { signedIn: true });
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/");
      await expect(
        header.getByRole("button", { name: MOCK_ACCOUNT.name }),
      ).toBeVisible();
      await mockAuthApi(page);
      await page.route("**/v1/account/me/surveys**", (route) =>
        route.request().method() === "OPTIONS"
          ? answer(route, 204)
          : answer(route, 401, { statusCode: 401, message: "Unauthorized" }),
      );
    });

    await test.step('When they choose "Moje quizy" in the account menu', async () => {
      await header.getByRole("button", { name: MOCK_ACCOUNT.name }).click();
      await header.getByRole("link", { name: "Moje quizy" }).click();
    });

    await test.step("Then the header no longer shows them signed in", async () => {
      await expect(page).toHaveURL(/\/editor$/);
      await expect(
        header.getByRole("link", { name: "Zaloguj się" }),
      ).toBeVisible();
    });

    await test.step("When they press the sign-in link of the list", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: "Zaloguj się" })
        .click();
    });

    await test.step("Then the sign-in page asks them to sign in", async () => {
      await expect(page).toHaveURL(/\/sign-in\?next=%2Feditor$/);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: "Zaloguj się",
          exact: true,
        }),
      ).toBeVisible();
    });
  });

  test("Scenario: An author on a phone sees the drafts as rows", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("Given two drafts on a phone", async () => {
      await page.setViewportSize({ width: 390, height: 844 });
      await openListWithDrafts(page);
    });

    await test.step("Then each is a row with the device as an icon and its menu", async () => {
      await expect(cards(page)).toHaveCount(2);
      await expect(
        cards(page).first().getByRole("img", { name: "Na tym urządzeniu" }),
      ).toBeVisible();
      await cards(page)
        .first()
        .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
        .click();
      await expect(
        page.getByRole("menuitem", { name: "Wypróbuj" }),
      ).toHaveAttribute("href", new RegExp(`/editor/.+/try$`));
    });
  });

  test("Scenario: An author duplicates a draft and deletes the copy with the slider", async ({
    page,
  }) => {
    await mockAuthApi(page);
    const copyTitle = `${DRAFT_TITLE} (kopia)`;

    await test.step("Given two drafts saved in this browser", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openListWithDrafts(page);
      await expect(cards(page)).toHaveCount(2);
    });

    await test.step('When the author chooses "Duplikuj" in the menu of one of them', async () => {
      await cards(page)
        .first()
        .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
        .click();
      await page.getByRole("menuitem", { name: "Duplikuj" }).click();
    });

    await test.step("Then the copy joins the list, marked as a copy", async () => {
      await expect(cards(page)).toHaveCount(3);
      await expect(page.getByText("3 quizy")).toBeVisible();
      await expect(
        page.getByRole("article", { name: copyTitle }),
      ).toBeVisible();
    });

    await test.step('When the author chooses "Usuń" on the copy and slides to the end', async () => {
      await page
        .getByRole("article", { name: copyTitle })
        .getByRole("button", { name: `Więcej: ${copyTitle}` })
        .click();
      await page.getByRole("menuitem", { name: "Usuń" }).click();
      await expect(
        page.getByRole("dialog", { name: `Usunąć quiz „${copyTitle}”?` }),
      ).toBeVisible();
      await slideToConfirm(
        page.getByRole("dialog", { name: `Usunąć quiz „${copyTitle}”?` }),
      );
    });

    await test.step("Then the copy is gone and the two drafts stay", async () => {
      await expect(cards(page)).toHaveCount(2);
      await expect(page.getByRole("article", { name: copyTitle })).toHaveCount(
        0,
      );
    });
  });

  test("Scenario: A signed-in author edits a published quiz as a new version", async ({
    page,
  }) => {
    const [published] = OWNED_QUIZZES;
    const versionId = "7c1d2e3f-4a5b-4c6d-8e7f-0000000000b1";
    const started: string[] = [];

    await mockAuthApi(page, { signedIn: true });
    await mockOwnedQuizzes(page);
    await page.route(
      (url) => url.pathname.endsWith(`/v1/survey/${published.id}/edit`),
      (route) => {
        if (route.request().method() === "OPTIONS") return answer(route, 204);

        started.push(route.request().postData() ?? "");

        return answer(route, 201, {
          id: versionId,
          ...REVIEWED_QUIZ,
          title: published.title,
        });
      },
    );
    await page.route(
      (url) => url.pathname.endsWith(`/v1/survey/${versionId}`),
      (route) =>
        route.request().method() === "OPTIONS"
          ? answer(route, 204)
          : answer(route, 200, {
              id: versionId,
              ...REVIEWED_QUIZ,
              title: published.title,
            }),
    );
    await page.route(
      (url) => url.pathname.endsWith(`/v1/survey/${versionId}/result-sections`),
      (route) =>
        route.request().method() === "OPTIONS"
          ? answer(route, 204)
          : answer(route, 200, []),
    );

    await test.step("Given the author's published quiz in the list", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/editor");
      await expect(
        page.getByRole("article", { name: published.title, exact: true }),
      ).toBeVisible();
    });

    await test.step('When the author chooses "Edytuj jako nową wersję" in its menu', async () => {
      await page
        .getByRole("article", { name: published.title, exact: true })
        .getByRole("button", {
          name: `Więcej: ${published.title}`,
          exact: true,
        })
        .click();
      await page
        .getByRole("menuitem", { name: "Edytuj jako nową wersję" })
        .click();
    });

    await test.step("Then the API starts the version and the editor opens it as a draft", async () => {
      await expect(page).toHaveURL(new RegExp(`/editor/${versionId}$`));
      await expect(
        page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
      ).toHaveValue(published.title);
      expect(started).toEqual(["{}"]);
    });
  });

  test("Scenario: A signed-in author finds the page of a published quiz", async ({
    page,
  }) => {
    const [published] = OWNED_QUIZZES;

    await mockAuthApi(page, { signedIn: true });
    await mockOwnedQuizzes(page);

    await test.step("Given the author's published quiz in the list", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/editor");
      await expect(
        page.getByRole("article", { name: published.title, exact: true }),
      ).toBeVisible();
    });

    await test.step("When the author opens its menu", async () => {
      await page
        .getByRole("article", { name: published.title, exact: true })
        .getByRole("button", {
          name: `Więcej: ${published.title}`,
          exact: true,
        })
        .click();
    });

    await test.step("Then its first item leads to the page of the quiz at its main slug", async () => {
      const open = page.getByRole("menuitem").first();

      await expect(open).toHaveText("Otwórz stronę quizu");
      await expect(open).toHaveAttribute(
        "href",
        "/quizzes/samorzad-od-podszewki",
      );
    });
  });

  test("Scenario: A signed-in author deletes a quiz sent back for fixes from the account", async ({
    page,
  }) => {
    const returned = OWNED_QUIZZES[1];

    await mockAuthApi(page, { signedIn: true });
    const deleted = await mockDeletableQuizzes(page, OWNED_QUIZZES);

    await test.step("Given the author's quizzes with one sent back for fixes", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/editor");
      await expect(
        page.getByRole("article", { name: returned.title }),
      ).toBeVisible();
    });

    await test.step('When the author chooses "Usuń" in its menu and slides to the end', async () => {
      await page
        .getByRole("article", { name: returned.title })
        .getByRole("button", { name: `Więcej: ${returned.title}` })
        .click();
      await page.getByRole("menuitem", { name: "Usuń" }).click();

      const dialog = page.getByRole("dialog", {
        name: `Usunąć quiz „${returned.title}”?`,
      });

      await expect(
        dialog.getByText(
          "Quiz zostanie usunięty z Twojego konta. Tego nie da się cofnąć.",
        ),
      ).toBeVisible();
      await slideToConfirm(dialog);
    });

    await test.step("Then the API deletes it and it is no longer listed", async () => {
      await expect(
        page.getByRole("article", { name: returned.title }),
      ).toHaveCount(0);
      expect(deleted).toEqual([returned.id]);
    });
  });

  test("Scenario: A signed-in author deletes a draft their account keeps a copy of", async ({
    page,
  }) => {
    const accountCopy = {
      ...OWNED_QUIZZES[1],
      id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a05",
      title: DRAFT_TITLE,
      status: "DRAFT",
      reviewNote: null,
    };
    const draft = page.getByRole("article", { name: DRAFT_TITLE });

    await mockAuthApi(page, { signedIn: true });
    const deleted = await mockDeletableQuizzes(page, [
      OWNED_QUIZZES[0],
      accountCopy,
    ]);

    await test.step("Given a draft of this browser with its copy on the account, listed once", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await seedDrafts(page, [draftWithItems]);
      await seedAccountCopy(page, {
        draftId: DRAFT_ID,
        surveyId: accountCopy.id,
      });
      await openPage(page, "/editor");
      await expect(
        page.getByRole("article", { name: OWNED_QUIZZES[0].title }),
      ).toBeVisible();
      await expect(draft).toHaveCount(1);
    });

    await test.step('When the author chooses "Usuń" in its menu and slides to the end', async () => {
      await draft
        .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
        .click();
      await page.getByRole("menuitem", { name: "Usuń" }).click();
      await slideToConfirm(
        page.getByRole("dialog", { name: `Usunąć quiz „${DRAFT_TITLE}”?` }),
      );
    });

    await test.step("Then the copy is deleted too, and only the other quiz is listed", async () => {
      await expect(page.getByText("1 quiz", { exact: true })).toBeVisible();
      await expect(
        page.getByRole("article", { name: OWNED_QUIZZES[0].title }),
      ).toBeVisible();
      await expect(draft).toHaveCount(0);
      expect(deleted).toEqual([accountCopy.id]);
    });
  });

  test("Scenario: A draft is deleted while its copy stays on the account, then the copy is deleted too", async ({
    page,
  }) => {
    const accountCopy = {
      ...OWNED_QUIZZES[1],
      id: "7c1d2e3f-4a5b-4c6d-8e7f-000000000a06",
      title: DRAFT_TITLE,
      status: "DRAFT",
      reviewNote: null,
    };
    const quiz = page.getByRole("article", { name: DRAFT_TITLE });
    const notice = page.getByText(
      `Szkic „${DRAFT_TITLE}” usunięto, ale quiz na koncie został`,
    );
    const written: string[] = [];
    const deleteQuiz = async () => {
      await quiz
        .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
        .click();
      await page.getByRole("menuitem", { name: "Usuń" }).click();
      await slideToConfirm(
        page.getByRole("dialog", { name: `Usunąć quiz „${DRAFT_TITLE}”?` }),
      );
    };

    await mockAuthApi(page, { signedIn: true });
    const deleted = await mockDeletableQuizzes(page, [accountCopy], 1);

    await test.step("Given a draft of this browser with its copy on the account, listed once", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await seedDrafts(page, [draftWithItems]);
      await seedAccountCopy(page, {
        draftId: DRAFT_ID,
        surveyId: accountCopy.id,
      });
      await openPage(page, "/editor");
      await expect(
        quiz.getByText("Na tym urządzeniu", { exact: true }),
      ).toBeVisible();
    });

    await test.step("When the author deletes it and the API refuses to delete the copy", async () => {
      page.on("request", (request) => {
        if (["POST", "PUT", "PATCH"].includes(request.method()))
          written.push(request.url());
      });
      await deleteQuiz();
    });

    await test.step("Then the list says the copy stayed, and shows it as a quiz of the account", async () => {
      await expect(notice).toBeVisible();
      await expect(quiz).toHaveCount(1);
      await expect(
        quiz.getByText("Na tym urządzeniu", { exact: true }),
      ).toHaveCount(0);
      expect(deleted).toEqual([]);
    });

    await test.step("When the author deletes that quiz", deleteQuiz);

    await test.step("Then the API deletes it, and nothing of the draft was sent again", async () => {
      await expect(quiz).toHaveCount(0);
      expect(deleted).toEqual([accountCopy.id]);
      expect(written.filter((url) => url.includes("/v1/survey"))).toEqual([]);
    });
  });
});
