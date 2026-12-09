import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, DRAFT_TITLE, draftWithItems } from "./draft.fixture";
import { openTab, PATH_VIEWPORTS, titleField } from "./editorPath";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const DRAFT_ADDRESS = /\/editor\/[\da-f-]{36}(\?|$)/;

// The drafts live in the browser: the scenario puts one there from a page of
// the app, then opens the author's list.
const openList = async (page: Page) => {
  await openPage(page, "/editor");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, "/editor");
  await expect(page.getByRole("article", { name: DRAFT_TITLE })).toBeVisible();
};

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: A quiz exported to a file and imported back (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author exports a draft and starts a new quiz from the file", async ({
      page,
    }, testInfo) => {
      test.slow();
      const file = testInfo.outputPath("quiz.json");

      await test.step("Given a draft in Moje quizy", async () => {
        await openList(page);
      });

      await test.step("When the author exports it to a file", async () => {
        await page
          .getByRole("article", { name: DRAFT_TITLE })
          .getByRole("button", { name: `Więcej: ${DRAFT_TITLE}` })
          .click();
        const download = page.waitForEvent("download");
        await page
          .getByRole("menuitem", { name: "Eksportuj do pliku" })
          .click();
        await (await download).saveAs(file);
      });

      await test.step("And chooses the file on the start page of a new quiz", async () => {
        await openPage(page, "/editor/new");
        await page.getByText("Z pliku szkicu", { exact: true }).click();
        const chooser = page.waitForEvent("filechooser");
        await page.getByRole("button", { name: "Wybierz plik" }).click();
        await (await chooser).setFiles(file);
      });

      await test.step("Then the summary counts what the file holds", async () => {
        const summary = page.getByRole("region", {
          name: "Nowy quiz dostanie",
        });
        await expect(summary.getByRole("definition")).toHaveText([
          "3",
          "0",
          "2",
          "1",
          "1",
          "polski",
        ]);
      });

      await test.step("When the author creates the draft", async () => {
        await page.getByRole("button", { name: "Utwórz szkic" }).click();
      });

      await test.step("Then a new draft opens with the title, the orientations and the axis of the file", async () => {
        await expect(page).toHaveURL(DRAFT_ADDRESS);
        expect(page.url()).not.toContain(DRAFT_ID);
        await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
        const pool = page.getByRole("region", { name: "Orientacje" });
        await expect(pool.getByText("Miasto pieszych")).toBeVisible();
        await expect(pool.getByText("Miasto kierowców")).toBeVisible();
        await expect(
          page
            .getByRole("region", { name: "Osie" })
            .getByRole("group", { name: "Oś: Transport" }),
        ).toBeVisible();
      });

      await test.step("And its questions, with the one still left without text", async () => {
        await openTab(page, /^Pytania/);
        await expect(
          page.getByRole("group", { name: /^Pytanie \d$/ }),
        ).toHaveCount(3);
        await expect(
          page
            .getByRole("group", { name: "Pytanie 1" })
            .getByRole("textbox", { name: "Treść pytania" }),
        ).toHaveValue(
          "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
        );
        await expect(
          page.getByRole("button", { name: /^Do uzupełnienia 1/ }),
        ).toBeVisible();
      });

      await test.step("And Moje quizy lists the original and the imported draft", async () => {
        await openPage(page, "/editor");
        await expect(
          page.getByRole("article", { name: DRAFT_TITLE }),
        ).toHaveCount(2);
      });
    });
  });
}
