import { expect, type Page, test } from "@playwright/test";

import { ADMIN_ACCOUNT } from "../admin/mockAdminApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_TITLE, readyDraft } from "./draft.fixture";
import {
  LIVE_SURVEY_ID,
  LIVE_TITLE,
  mockNewVersionApi,
  VERSION_SURVEY_ID,
} from "./mockNewVersionApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const REASON = "Nowe pytania o wodę.";

const titleField = (page: Page) =>
  page.getByRole("textbox", { name: "Tytuł quizu", exact: true });

// The ready draft as if the admin had opened the published quiz in the
// editor and changed it: it remembers the quiz it was read from.
const fromPublishedQuiz = {
  ...readyDraft,
  source: {
    kind: "api",
    ref: LIVE_SURVEY_ID,
    importedAt: "2026-12-13T10:00:00.000Z",
  },
};

test.describe("Feature: An admin updates a published quiz from the editor", () => {
  test("Scenario: An admin opens a published quiz from the moderation panel in the editor", async ({
    page,
  }) => {
    await test.step("Given an admin signed in with Google on a published quiz with no owner", async () => {
      await mockNewVersionApi(page);
      await page.goto(`/admin/quizzes/${LIVE_SURVEY_ID}`);
      await expect(
        page.getByRole("heading", { level: 2, name: LIVE_TITLE }),
      ).toBeVisible();
    });

    await test.step("When they read its content and go on to edit it", async () => {
      await page.getByRole("link", { name: "Otwórz w edytorze" }).click();
      await expect(
        page.getByRole("heading", { level: 1, name: LIVE_TITLE }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Edytuj" }).click();
    });

    await test.step("Then the editor has the quiz as a draft, with its two ways out", async () => {
      await expect(page).toHaveURL(new RegExp(`/editor/${LIVE_SURVEY_ID}$`));
      await expect(titleField(page)).toHaveValue(LIVE_TITLE);
      await expect(
        page.getByRole("button", { name: "Zapisz jako nowy quiz" }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Opublikuj nową wersję" }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toHaveCount(0);
    });
  });

  test("Scenario: An admin publishes the draft as the quiz's new version", async ({
    page,
  }) => {
    const api = await mockNewVersionApi(page);

    await test.step("Given an admin with a ready draft read from a published quiz with no owner", async () => {
      await seedDrafts(page, [fromPublishedQuiz]);
      await openPage(page, `/editor/${readyDraft.id}`);
      await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
    });

    await test.step("When they publish it as the new version with a reason", async () => {
      await page.getByRole("button", { name: "Opublikuj nową wersję" }).click();

      const dialog = page.getByRole("dialog", {
        name: "Opublikować nową wersję?",
      });

      await expect(
        dialog.getByText(
          "Zostaniesz autorem tego quizu. Nowa wersja od razu zastąpi opublikowaną, pod tym samym adresem.",
        ),
      ).toBeVisible();
      await dialog.getByRole("textbox", { name: "Uzasadnienie" }).fill(REASON);
      await dialog.getByRole("button", { name: "Opublikuj" }).click();
    });

    await test.step("Then the admin owns the quiz, its new version is published and the banner links to it", async () => {
      await expect(page.getByText("Quiz opublikowany")).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Otwórz w panelu moderacji" }),
      ).toHaveAttribute("href", `/admin/quizzes/${VERSION_SURVEY_ID}`);
      await expect(titleField(page)).toHaveAttribute("readonly", "");

      const to = (method: string, path: string) =>
        api.writes
          .filter((write) => write.method === method && write.path === path)
          .map(({ body }) => body);

      expect(to("PUT", `/survey/${LIVE_SURVEY_ID}/owner`)).toEqual([
        { accountId: ADMIN_ACCOUNT.id, reason: REASON },
      ]);
      expect(to("POST", `/survey/${LIVE_SURVEY_ID}/edit`)).toHaveLength(1);
      expect(to("POST", "/survey")).toEqual([]);
      expect(to("PATCH", `/survey/${VERSION_SURVEY_ID}`)).toEqual([
        expect.objectContaining({ title: { pl: DRAFT_TITLE } }),
      ]);
      expect(to("PUT", `/survey/${VERSION_SURVEY_ID}/status`)).toEqual([
        { status: "READY_FOR_REVIEW" },
        { status: "PUBLISHED", reason: REASON },
      ]);
    });
  });
});
