import { expect, type Page, test } from "@playwright/test";

import { MOCK_ACCOUNT } from "../account/mockAuthApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  DRAFT_TITLE,
  draftWithItems,
  READY_DRAFT_ID,
  readyDraft,
} from "./draft.fixture";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const REVIEW_NOTE = "Pytanie 2 podpowiada odpowiedź.";

const titleField = (page: Page) =>
  page.getByRole("textbox", { name: "Tytuł quizu", exact: true });

// Drafts live in the browser: the scenario puts them there, then opens the
// ready draft.
const openReadyDraft = async (page: Page) => {
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, `/editor/${READY_DRAFT_ID}`);
  await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
};

const sendForReview = async (page: Page) => {
  await page.getByRole("button", { name: "Wyślij do sprawdzenia" }).click();
  await page
    .getByRole("dialog", { name: "Wysłać quiz do sprawdzenia?" })
    .getByRole("button", { name: "Wyślij do sprawdzenia" })
    .click();
};

const writesTo = (
  writes: { method: string; path: string }[],
  method: string,
  path: string,
) => writes.filter((write) => write.method === method && write.path === path);

test.describe("Feature: Sending a draft to the API for review", () => {
  test("Scenario: A creator sends a draft to the API and withdraws it", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);

    await test.step("Given a signed-in creator with a ready draft", async () => {
      await openReadyDraft(page);
    });

    await test.step("When the creator sends it for review", async () => {
      await sendForReview(page);
    });

    await test.step("Then the API holds the quiz in review, each orientation in fields of its own, and the draft waits", async () => {
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      const [created] = writesTo(api.writes, "POST", "/survey");
      expect(created?.body).toMatchObject({
        title: { pl: DRAFT_TITLE },
        type: "COMMUNITY",
        isPublic: false,
        orientations: expect.arrayContaining([
          expect.objectContaining({
            generalName: expect.objectContaining({ pl: "Miasto pieszych" }),
            isHidden: false,
            isOfficial: false,
          }),
        ]),
      });
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/status`).map(
          ({ body }) => body,
        ),
      ).toEqual([{ status: "READY_FOR_REVIEW" }]);
    });

    await test.step("When the creator withdraws it", async () => {
      await page.getByRole("button", { name: "Wycofaj, aby edytować" }).click();
      await page
        .getByRole("dialog", { name: "Wycofać quiz ze sprawdzania?" })
        .getByRole("button", { name: "Wycofaj", exact: true })
        .click();
    });

    await test.step("Then the API copy and the draft are drafts again", async () => {
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/status`).map(
          ({ body }) => body,
        ),
      ).toEqual([{ status: "READY_FOR_REVIEW" }, { status: "DRAFT" }]);
    });
  });

  test("Scenario: A creator renames an orientation of a withdrawn quiz and sends it again", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);
    const pool = page.getByRole("region", { name: "Orientacje" });

    await test.step("Given a quiz the creator sent for review and withdrew", async () => {
      await openReadyDraft(page);
      await sendForReview(page);
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      await page.getByRole("button", { name: "Wycofaj, aby edytować" }).click();
      await page
        .getByRole("dialog", { name: "Wycofać quiz ze sprawdzania?" })
        .getByRole("button", { name: "Wycofaj", exact: true })
        .click();
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
    });

    await test.step("When the creator renames an orientation and sends the quiz again", async () => {
      await pool.getByText("Miasto pieszych").click();
      const edit = page.getByRole("dialog", { name: "Edytuj orientację" });
      await edit.getByRole("textbox", { name: "Nazwa" }).fill("Miasto rowerów");
      await edit.getByRole("button", { name: "Zapisz" }).click();
      await expect(pool.getByText("Miasto rowerów")).toBeVisible();
      await expect(page.getByRole("status").first()).toContainText(
        "zapisano na koncie",
        { timeout: 15_000 },
      );
      await sendForReview(page);
    });

    await test.step("Then the API changes that orientation in the same survey", async () => {
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      expect(writesTo(api.writes, "POST", "/survey")).toHaveLength(1);
      const changed = api.writes.filter(
        ({ method, path }) =>
          method === "PUT" &&
          path.startsWith(`/survey/${SURVEY_ID}/orientations/`),
      );
      expect(changed).toHaveLength(1);
      expect(JSON.stringify(changed[0]?.body)).toContain("Miasto rowerów");
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/status`).map(
          ({ body }) => body,
        ),
      ).toEqual([
        { status: "READY_FOR_REVIEW" },
        { status: "DRAFT" },
        { status: "READY_FOR_REVIEW" },
      ]);
    });
  });

  test("Scenario: A creator draws an orientation with an icon and the API gets it in the avatar", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);
    const pool = page.getByRole("region", { name: "Orientacje" });

    await test.step("Given a signed-in creator with a ready draft", async () => {
      await openReadyDraft(page);
    });

    await test.step("When the creator picks the bicycle as the icon of an orientation and sends the quiz", async () => {
      await pool.getByText("Miasto pieszych").click();
      const edit = page.getByRole("dialog", { name: "Edytuj orientację" });
      await edit
        .getByRole("radiogroup", { name: "Awatar" })
        .getByText("Ikona", { exact: true })
        .click();
      await edit.getByRole("searchbox", { name: "Szukaj ikony" }).fill("rower");
      await edit
        .getByRole("group", { name: "Ikony" })
        .getByRole("button", { name: "rower" })
        .click();
      await edit.getByRole("button", { name: "Zapisz" }).click();
      await expect(page.getByRole("status").first()).toContainText(
        "zapisano na koncie",
        { timeout: 15_000 },
      );
      await sendForReview(page);
    });

    await test.step("Then the API gets the icon as the avatar string's icon kind, and no icon in place of an image", async () => {
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      const sent = JSON.stringify(api.writes.map(({ body }) => body));
      expect(sent).toMatch(/"avatar":"1;4;1:\d+"/);
      expect(sent).not.toContain("fa-bicycle");
      expect(sent).not.toContain('"logoUrl":{');
    });
  });

  test("Scenario: A reviewer returns the quiz with a note", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);

    await test.step("Given a draft the creator sent for review", async () => {
      await openReadyDraft(page);
      await sendForReview(page);
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
    });

    await test.step("When a reviewer sends it back for fixes and the creator opens the list", async () => {
      api.setStatus("BACK_FOR_FIXES", REVIEW_NOTE);
      await openPage(page, "/editor");
    });

    await test.step("Then the draft is listed once, with the note", async () => {
      await expect(page.getByRole("main").getByRole("article")).toHaveCount(2);
      await expect(page.getByText(REVIEW_NOTE)).toBeVisible();
    });

    await test.step("When the creator opens the draft", async () => {
      await openPage(page, `/editor/${READY_DRAFT_ID}`);
    });

    await test.step("Then it can be edited again", async () => {
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
      await expect(
        page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeVisible();
    });
  });

  test("Scenario: An admin sends a draft as its owner and finds it in the moderation panel", async ({
    page,
  }) => {
    const api = await mockPublishApi(page, { roles: ["CREATOR", "ADMIN"] });

    await test.step("Given an admin signed in with Google with a ready draft", async () => {
      await openReadyDraft(page);
    });

    await test.step("When the admin sends it for review", async () => {
      await sendForReview(page);
    });

    await test.step("Then the API holds the quiz in review and the banner links to it in the moderation panel", async () => {
      await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
      expect(writesTo(api.writes, "POST", "/survey")).toHaveLength(1);
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/status`).map(
          ({ body }) => body,
        ),
      ).toEqual([{ status: "READY_FOR_REVIEW" }]);
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/owner`).map(
          ({ body }) => body,
        ),
      ).toEqual([
        { accountId: MOCK_ACCOUNT.id, reason: "Quiz utworzony w edytorze" },
      ]);
      await expect(
        page.getByRole("link", { name: "Otwórz w panelu moderacji" }),
      ).toHaveAttribute("href", `/admin/quizzes/${SURVEY_ID}`);
    });

    await test.step("When the page opens again after a reviewer sent the quiz back", async () => {
      api.setStatus("BACK_FOR_FIXES", REVIEW_NOTE);
      await page.reload();
    });

    await test.step("Then the draft shows the reviewer's note and can be edited", async () => {
      await expect(page.getByText(REVIEW_NOTE)).toBeVisible();
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
    });
  });

  test("Scenario: The API fails while the draft is sent", async ({ page }) => {
    await mockPublishApi(page, { failSurvey: true });

    await test.step("Given a signed-in creator with a ready draft", async () => {
      await openReadyDraft(page);
    });

    await test.step("When the creator sends it and the API fails", async () => {
      await sendForReview(page);
    });

    await test.step("Then the draft stays a draft and the line says it was not sent", async () => {
      await expect(
        page.getByText("Nie wysłano do sprawdzenia - spróbuj za chwilę"),
      ).toBeVisible();
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
    });
  });
});
