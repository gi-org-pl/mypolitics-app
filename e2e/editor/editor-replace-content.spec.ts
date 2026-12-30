import { expect, type Page, test } from "@playwright/test";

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
  openTab,
  PATH_VIEWPORTS,
  saved,
  savedOnAccount,
  titleField,
} from "./editorPath";
import {
  LIVE_SURVEY_ID,
  mockNewVersionApi,
  VERSION_SURVEY_ID,
} from "./mockNewVersionApi";
import { mockPublishApi, SURVEY_ID } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const FILE_NAME = "druga-wersja.json";
const FILE_TITLE = "Miasto dla ludzi";
const ADDED_QUESTION = "Miasto powinno budować nowe parkingi.";
const OTHER_SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

const fromApi = (ref: string) => ({
  source: { kind: "api", ref, importedAt: "2026-12-13T10:00:00.000Z" },
});

// The quiz in the file: ready to send, with a title of its own.
const fileDraft = {
  ...readyDraft,
  id: "00000000-0000-4000-8000-00000000e0ff",
  copies: [{ key: "title", lang: "pl", value: FILE_TITLE }],
};

const pickFile = async (page: Page, content: object) => {
  const chooser = page.waitForEvent("filechooser");

  await page
    .getByRole("region", { name: "Zastąp treść quizu" })
    .getByRole("button", { name: "Wybierz plik" })
    .click();
  await (await chooser).setFiles({
    name: FILE_NAME,
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(content)),
  });
};

const replaceDialog = (page: Page) =>
  page.getByRole("dialog", { name: "Zastąpić treść quizu?" });

// The dialog moves focus to its close button once it has opened, so the key
// goes to the slider only after that.
const slideToReplace = async (page: Page) => {
  const dialog = replaceDialog(page);

  await expect(
    dialog.getByRole("button", { name: "Zamknij okno" }),
  ).toBeFocused();
  await dialog.getByRole("slider").press("End");
  await expect(dialog).toHaveCount(0);
};

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: The content of a draft replaced from a file (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author replaces the content of the draft they edit and takes it back", async ({
      page,
    }) => {
      await test.step("Given a draft with an empty question open in the editor", async () => {
        await seedDrafts(page, [draftWithItems]);
        await openPage(page, `/editor/${DRAFT_ID}`);
        await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
      });

      await test.step("When the author picks a file that is not a quiz", async () => {
        await pickFile(page, {});
      });

      await test.step("Then it is refused and the draft stays as it was", async () => {
        await expect(page.getByRole("alert")).toBeVisible();
        await expect(replaceDialog(page)).toHaveCount(0);
        await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
      });

      await test.step("When the author picks a quiz file and confirms what it replaces", async () => {
        await pickFile(page, fileDraft);
        await expect(replaceDialog(page).getByText(DRAFT_TITLE)).toBeVisible();
        await expect(replaceDialog(page).getByText(FILE_TITLE)).toBeVisible();
        await slideToReplace(page);
      });

      await test.step("Then the same draft has the content of the file, and keeps it across the tabs", async () => {
        await expect(titleField(page)).toHaveValue(FILE_TITLE);
        await saved(page, "Gotowe do wysłania");
        await openTab(page, /^Pytania/);
        await expect(page.getByText(ADDED_QUESTION)).toBeVisible();
        await openTab(page, /^Podstawy/);
        await expect(
          page.getByText(`Quiz ma teraz treść z pliku ${FILE_NAME}.`),
        ).toBeVisible();
      });

      await test.step("When the author takes the replacement back", async () => {
        await page.getByRole("button", { name: "Cofnij" }).click();
      });

      await test.step("Then the draft has its own content again, also after a reload", async () => {
        await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
        await saved(page);
        await page.reload();
        await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
      });
    });
  });
}

test.describe("Feature: A replaced content stays with the draft's own quiz", () => {
  test("Scenario: A draft kept on the account takes a file without a second quiz", async ({
    page,
  }) => {
    const api = await mockPublishApi(page);
    const bodies = (method: string, path: string) =>
      api.writes
        .filter((write) => write.method === method && write.path === path)
        .map(({ body }) => body);

    await test.step("Given a signed-in creator's draft kept on the account", async () => {
      await seedDrafts(page, [readyDraft]);
      await openPage(page, `/editor/${READY_DRAFT_ID}`);
      await savedOnAccount(page, "Gotowe do wysłania");
    });

    await test.step("When the creator replaces its content from a file", async () => {
      await pickFile(page, fileDraft);
      await slideToReplace(page);
    });

    await test.step("Then the account's draft gets the new content, in place", async () => {
      await expect
        .poll(() => bodies("PATCH", `/survey/${SURVEY_ID}`).length, {
          timeout: 15_000,
        })
        .toBe(1);
      expect(bodies("PATCH", `/survey/${SURVEY_ID}`)[0]).toMatchObject({
        title: { pl: FILE_TITLE },
      });
      expect(bodies("POST", "/survey")).toHaveLength(1);
    });
  });

  test("Scenario: An admin publishes a file of another quiz as the new version of the quiz they edit", async ({
    page,
  }) => {
    const api = await mockNewVersionApi(page);

    await test.step("Given an admin with a draft read from a published quiz", async () => {
      await seedDrafts(page, [{ ...readyDraft, ...fromApi(LIVE_SURVEY_ID) }]);
      await openPage(page, `/editor/${READY_DRAFT_ID}`);
      await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
    });

    await test.step("When they replace its content from a file of another quiz", async () => {
      await pickFile(page, { ...fileDraft, ...fromApi(OTHER_SURVEY_ID) });
      await expect(
        replaceDialog(page).getByText(
          "Zmieni się tylko ten szkic, nie quiz, z którego pochodzi plik.",
        ),
      ).toBeVisible();
      await slideToReplace(page);
      await expect(titleField(page)).toHaveValue(FILE_TITLE);
    });

    await test.step("And publish it as the new version", async () => {
      await page.getByRole("button", { name: "Opublikuj nową wersję" }).click();

      const dialog = page.getByRole("dialog", {
        name: "Opublikować nową wersję?",
      });

      await dialog
        .getByRole("textbox", { name: "Uzasadnienie" })
        .fill("Druga wersja z pliku.");
      await dialog.getByRole("button", { name: "Opublikuj" }).click();
      await expect(page.getByText("Quiz opublikowany")).toBeVisible();
    });

    await test.step("Then the new version is of the quiz they edited, and the other quiz is untouched", async () => {
      const paths = api.writes.map(({ path }) => path);

      expect(paths).toContain(`/survey/${LIVE_SURVEY_ID}/edit`);
      expect(paths.filter((path) => path.includes(OTHER_SURVEY_ID))).toEqual(
        [],
      );
      expect(
        api.writes
          .filter(({ path }) => path === `/survey/${VERSION_SURVEY_ID}`)
          .map(({ body }) => body),
      ).toEqual([expect.objectContaining({ title: { pl: FILE_TITLE } })]);
    });
  });
});
