import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, DRAFT_TITLE, draftWithItems } from "./draft.fixture";
import {
  expectWaitingForReview,
  leftToDo,
  PATH_VIEWPORTS,
  savedOnAccount,
  sendForReview,
  titleField,
} from "./editorPath";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it.
const openDraft = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}`);
  await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
};

const statusWrites = (writes: { path: string; body: unknown }[]) =>
  writes
    .filter(({ path }) => path === `/survey/${SURVEY_ID}/status`)
    .map(({ body }) => body);

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: Sending a quiz for review and withdrawing it (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author fixes what is missing, sends the quiz and withdraws it to edit", async ({
      page,
    }) => {
      test.slow();
      const api = await mockPublishApi(page);

      await test.step("Given a signed-in creator's draft with a question without text", async () => {
        await openDraft(page);
        await expect(
          page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
        ).toBeDisabled();
      });

      await test.step("When the author opens what is missing and chooses the question", async () => {
        await leftToDo(page).click();
        await page
          .getByRole("dialog", { name: /^Do uzupełnienia 1/ })
          .getByRole("button", { name: /Pytanie 2.*Wpisz treść pytania/ })
          .click();
      });

      await test.step("Then the question is open with the focus in its text", async () => {
        await expect(page).toHaveURL(/\?tab=questions$/);
        await expect(
          page
            .getByRole("group", { name: "Pytanie 2" })
            .getByRole("textbox", { name: "Treść pytania" }),
        ).toBeFocused();
      });

      await test.step("When the author writes the question", async () => {
        await page
          .getByRole("group", { name: "Pytanie 2" })
          .getByRole("textbox", { name: "Treść pytania" })
          .fill("Miasto powinno budować nowe parkingi.");
      });

      await test.step("Then nothing is left and the quiz can be sent", async () => {
        await savedOnAccount(page, "Gotowe do wysłania");
        await expect(leftToDo(page)).toBeHidden();
      });

      await test.step("When the author sends it and confirms", async () => {
        await sendForReview(page);
      });

      await test.step("Then it waits for review in the API and takes no edits", async () => {
        await expectWaitingForReview(page);
        expect(statusWrites(api.writes)).toEqual([
          { status: "READY_FOR_REVIEW" },
        ]);
      });

      await test.step("When the author wants to change something and withdraws it", async () => {
        await page
          .getByRole("button", { name: "Wycofaj, aby edytować" })
          .click();
        await page
          .getByRole("dialog", { name: "Wycofać quiz ze sprawdzania?" })
          .getByRole("button", { name: "Wycofaj", exact: true })
          .click();
      });

      await test.step("Then the quiz is a draft again, here and in the API", async () => {
        await expect(titleField(page)).not.toHaveAttribute("readonly", "");
        await expect(
          page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
        ).toBeEnabled();
        expect(statusWrites(api.writes)).toEqual([
          { status: "READY_FOR_REVIEW" },
          { status: "DRAFT" },
        ]);
      });

      await test.step("And Moje quizy lists it once, as a draft", async () => {
        await openPage(page, "/editor");
        const card = page.getByRole("article", { name: DRAFT_TITLE });
        await expect(card).toHaveCount(1);
        await expect(card).toContainText("Szkic");
        await expect(card).not.toContainText("Czeka na sprawdzenie");
      });
    });
  });
}
