import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_TITLE, READY_DRAFT_ID, readyDraft } from "./draft.fixture";
import {
  leftToDo,
  savedOnAccount,
  sendForReview,
  titleField,
} from "./editorPath";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const NEW_TITLE = "Miasto dla ludzi";

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it.
const openReadyDraft = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [readyDraft]);
  await openPage(page, `/editor/${READY_DRAFT_ID}`);
  await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
};

const writesTo = (
  writes: { method: string; path: string; body: unknown }[],
  method: string,
  path: string,
) => writes.filter((write) => write.method === method && write.path === path);

test.describe("Feature: A creator's draft is kept on the account as it is edited", () => {
  test("Scenario: A new draft goes to the account when it opens, and every change follows it", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);

    await test.step("Given a signed-in creator with a draft made in this browser", async () => {
      await openReadyDraft(page);
    });

    await test.step("Then the account gets the draft, still a draft", async () => {
      await savedOnAccount(page, "Gotowe do wysłania");
      expect(writesTo(api.writes, "POST", "/survey")).toHaveLength(1);
      expect(writesTo(api.writes, "POST", "/survey")[0]?.body).toMatchObject({
        title: { pl: DRAFT_TITLE },
      });
      expect(
        writesTo(api.writes, "PUT", `/survey/${SURVEY_ID}/status`),
      ).toHaveLength(0);
      await expect(
        page.getByText(/Szkic jest zapisany tylko w tej przeglądarce/),
      ).toBeHidden();
    });

    await test.step("When the creator renames the quiz", async () => {
      await titleField(page).fill(NEW_TITLE);
      await titleField(page).press("Enter");
    });

    await test.step("Then the account's draft gets the new title, in place", async () => {
      await expect
        .poll(
          () => writesTo(api.writes, "PATCH", `/survey/${SURVEY_ID}`).length,
          { timeout: 15_000 },
        )
        .toBe(1);
      expect(
        writesTo(api.writes, "PATCH", `/survey/${SURVEY_ID}`)[0]?.body,
      ).toMatchObject({ title: { pl: NEW_TITLE } });
      expect(writesTo(api.writes, "POST", "/survey")).toHaveLength(1);
      await savedOnAccount(page, "Gotowe do wysłania");
    });
  });

  test("Scenario: The API finds the sent quiz incomplete and the editor lists what it lacks", async ({
    page,
  }) => {
    await mockPublishApi(page, {
      notReady: [{ code: "missing_translation", path: "title.en" }],
    });

    await test.step("Given a signed-in creator's ready draft on the account", async () => {
      await openReadyDraft(page);
      await savedOnAccount(page, "Gotowe do wysłania");
    });

    await test.step("When the creator sends it and the API finds it incomplete", async () => {
      await sendForReview(page);
    });

    await test.step("Then the draft stays a draft, the line says it was not sent, and the list holds the problem", async () => {
      await expect(page.getByRole("status").first()).toHaveText(
        "Nie wysłano: quiz ma braki",
      );
      await expect(titleField(page)).not.toHaveAttribute("readonly", "");
      await leftToDo(page).click();
      await expect(
        page
          .getByRole("dialog", { name: /^Do uzupełnienia 1/ })
          .getByRole("button", { name: /Brakuje tłumaczenia/ }),
      ).toBeVisible();
    });
  });
});
